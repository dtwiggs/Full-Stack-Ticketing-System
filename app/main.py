from fastapi import FastAPI, HTTPException
from psycopg2.errors import UniqueViolation

from app.database import (
    postgres_connection,
    mongo_client,
    event_content,
    redis_client
)

from app.models import (
    UserCreate,
    OrderCreate,
    ReviewCreate
)

from app.services import (
    get_event_details,
    invalidate_event_cache
)


app = FastAPI(
    title="Full-Stack Ticketing System",
    description="Event ticketing API using PostgreSQL, MongoDB and Redis",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to the Full-Stack Ticketing System",
        "documentation": "/docs"
    }
    
    
    
@app.get("/health")
def health_check():

    try:
        with postgres_connection() as conn:
            with conn.cursor() as cursor:
                cursor.execute("SELECT 1")

        mongo_client.admin.command("ping")

        redis_client.ping()

        return {
            "status": "healthy",
            "postgresql": "connected",
            "mongodb": "connected",
            "redis": "connected"
        }

    except Exception as error:

        print(error)

        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )
        
        
        
@app.get("/events")
def get_events():

    with postgres_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                SELECT
                    e.event_id,
                    e.title,
                    e.category,
                    e.event_date,
                    e.status,
                    v.name AS venue_name,
                    v.city
                FROM events e
                JOIN venues v
                    ON e.venue_id = v.venue_id
                ORDER BY e.event_date
            """)

            events = cursor.fetchall()

    return events



@app.get("/events/{event_id}")
def get_event(event_id: int, use_cache: bool = True):

    return get_event_details(
        event_id,
        use_cache=use_cache
    )
    
    
    
@app.post("/users", status_code=201)
def create_user(user: UserCreate):

    try:

        with postgres_connection() as conn:
            with conn.cursor() as cursor:

                cursor.execute("""
                    INSERT INTO users (
                        first_name,
                        last_name,
                        email,
                        password,
                        phone,
                        role
                    )
                    VALUES (%s, %s, %s, %s, %s, 'customer')
                    RETURNING
                        user_id,
                        first_name,
                        last_name,
                        email,
                        password,
                        phone,
                        role,
                        created_at
                """, (
                    user.first_name,
                    user.last_name,
                    user.email,
                    user.password,
                    user.phone
                ))

                new_user = cursor.fetchone()

        return new_user

    except UniqueViolation:

        raise HTTPException(
            status_code=409,
            detail="Email already exists"
        )
        
        
@app.post("/orders", status_code=201)
def create_order(order: OrderCreate):

    with postgres_connection() as conn:
        with conn.cursor() as cursor:

            # Step 1: Verify that the user exists

            cursor.execute("""
                SELECT user_id
                FROM users
                WHERE user_id = %s
            """, (order.user_id,))

            if cursor.fetchone() is None:
                raise HTTPException(
                    status_code=404,
                    detail="User not found"
                )

            # Step 2: Retrieve and lock ticket inventory

            cursor.execute("""
                SELECT
                    tt.ticket_type_id,
                    tt.event_id,
                    tt.price,
                    tt.available_quantity,
                    e.status AS event_status
                FROM ticket_types tt
                JOIN events e
                    ON tt.event_id = e.event_id
                WHERE tt.ticket_type_id = %s
                FOR UPDATE OF tt
            """, (order.ticket_type_id,))

            ticket = cursor.fetchone()

            if ticket is None:
                raise HTTPException(
                    status_code=404,
                    detail="Ticket type not found"
                )

            if ticket["event_status"] != "scheduled":
                raise HTTPException(
                    status_code=409,
                    detail="Event is not available for purchase"
                )

            # Step 3: Check available inventory

            if ticket["available_quantity"] < order.quantity:
                raise HTTPException(
                    status_code=409,
                    detail="Not enough tickets available"
                )

            total_amount = ticket["price"] * order.quantity

            # Step 4: Create order

            cursor.execute("""
                INSERT INTO orders (
                    user_id,
                    status
                )
                VALUES (%s, 'pending')
                RETURNING order_id
            """, (order.user_id,))

            order_id = cursor.fetchone()["order_id"]

            # Step 5: Create order item

            cursor.execute("""
                INSERT INTO order_items (
                    order_id,
                    ticket_type_id,
                    quantity,
                    unit_price
                )
                VALUES (%s, %s, %s, %s)
            """, (
                order_id,
                order.ticket_type_id,
                order.quantity,
                ticket["price"]
            ))

            # Step 6: Update ticket inventory

            cursor.execute("""
                UPDATE ticket_types
                SET available_quantity =
                    available_quantity - %s
                WHERE ticket_type_id = %s
            """, (
                order.quantity,
                order.ticket_type_id
            ))

            # Step 7: Create simulated payment

            cursor.execute("""
                INSERT INTO payments (
                    order_id,
                    amount,
                    payment_method,
                    status
                )
                VALUES (%s, %s, %s, 'completed')
            """, (
                order_id,
                total_amount,
                order.payment_method
            ))

            # Step 8: Complete order

            cursor.execute("""
                UPDATE orders
                SET status = 'completed'
                WHERE order_id = %s
            """, (order_id,))

            event_id = ticket["event_id"]

    # PostgreSQL transaction has committed here.
    # Remove outdated cached event information.

    try:
        invalidate_event_cache(event_id)
    except Exception as error:
        print(f"Cache invalidation failed: {error}")

    return {
        "message": "Ticket purchase successful",
        "order_id": order_id,
        "event_id": event_id,
        "quantity": order.quantity,
        "total_amount": total_amount,
        "status": "completed"
    }
    
    
@app.get("/users/{user_id}/orders")
def get_user_orders(user_id: int):

    with postgres_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                SELECT
                    o.order_id,
                    o.order_date,
                    o.status,
                    e.title AS event_name,
                    tt.type_name,
                    oi.quantity,
                    oi.unit_price,
                    oi.quantity * oi.unit_price AS total_price
                FROM orders o
                JOIN order_items oi
                    ON o.order_id = oi.order_id
                JOIN ticket_types tt
                    ON oi.ticket_type_id = tt.ticket_type_id
                JOIN events e
                    ON tt.event_id = e.event_id
                WHERE o.user_id = %s
                ORDER BY o.order_date DESC
            """, (user_id,))

            orders = cursor.fetchall()

    return orders


@app.get("/events/{event_id}/content")
def get_event_content(event_id: int):

    content = event_content.find_one(
        {"eventId": event_id},
        {"_id": 0}
    )

    if content is None:
        raise HTTPException(
            status_code=404,
            detail="Event content not found"
        )

    return content


@app.post("/events/{event_id}/reviews", status_code=201)
def create_review(event_id: int, review: ReviewCreate):

    # Verify the user exists in PostgreSQL

    with postgres_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                SELECT user_id
                FROM users
                WHERE user_id = %s
            """, (review.user_id,))

            if cursor.fetchone() is None:
                raise HTTPException(
                    status_code=404,
                    detail="User not found"
                )

            cursor.execute("""
                SELECT event_id
                FROM events
                WHERE event_id = %s
            """, (event_id,))

            if cursor.fetchone() is None:
                raise HTTPException(
                    status_code=404,
                    detail="Event not found"
                )

    # Create MongoDB review

    new_review = {
        "userId": review.user_id,
        "rating": review.rating,
        "comment": review.comment
    }

    result = event_content.update_one(
        {"eventId": event_id},
        {
            "$push": {
                "reviews": new_review
            }
        }
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Event content not found"
        )

    # Remove outdated cached content

    try:
        invalidate_event_cache(event_id)
    except Exception as error:
        print(f"Cache invalidation failed: {error}")

    return {
        "message": "Review submitted successfully",
        "event_id": event_id,
        "review": new_review
    }
    
    
@app.get("/trending")
def get_trending_events():

    trending = redis_client.zrevrange(
        "ticketing:trending",
        0,
        9,
        withscores=True
    )

    results = []

    with postgres_connection() as conn:
        with conn.cursor() as cursor:

            for member, score in trending:

                event_id = int(member.split(":")[1])

                cursor.execute("""
                    SELECT
                        event_id,
                        title,
                        category
                    FROM events
                    WHERE event_id = %s
                """, (event_id,))

                event = cursor.fetchone()

                if event is not None:

                    results.append({
                        "rank": len(results) + 1,
                        "event_id": event_id,
                        "title": event["title"],
                        "category": event["category"],
                        "views": int(score)
                    })

    return results


