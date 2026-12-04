import json

from fastapi import HTTPException
from fastapi.encoders import jsonable_encoder

from app.database import (
    postgres_connection,
    event_content,
    redis_client,
    CACHE_TTL
)


# ==========================================
# Retrieve Event From Databases
# ==========================================

def get_event_from_databases(event_id):

    # Retrieve structured event information
    # from PostgreSQL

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
                    v.address,
                    v.city,
                    v.state
                FROM events e
                JOIN venues v
                    ON e.venue_id = v.venue_id
                WHERE e.event_id = %s
            """, (event_id,))

            event = cursor.fetchone()

            if event is None:
                raise HTTPException(
                    status_code=404,
                    detail="Event not found"
                )

            # Retrieve ticket information

            cursor.execute("""
                SELECT
                    ticket_type_id,
                    type_name,
                    price,
                    total_quantity,
                    available_quantity
                FROM ticket_types
                WHERE event_id = %s
                ORDER BY price
            """, (event_id,))

            tickets = cursor.fetchall()

    # Retrieve flexible event content
    # from MongoDB

    content = event_content.find_one(
        {"eventId": event_id},
        {"_id": 0}
    )

    # Combine both database results

    result = {
        "event": dict(event),
        "ticket_types": tickets,
        "content": content
    }

    return jsonable_encoder(result)


# ==========================================
# Retrieve Event Using Redis Cache
# ==========================================

def get_event_details(event_id, use_cache=True):

    cache_key = f"ticketing:event:{event_id}"

    cached_event = None

    if use_cache:
        cached_event = redis_client.get(cache_key)

    if cached_event is not None:

        # Cache hit

        print(f"CACHE HIT: {cache_key}")

        result = json.loads(cached_event)
        cache_status = "HIT"

    else:

        # Cache miss or caching disabled

        cache_status = "MISS" if use_cache else "BYPASS"

        print(f"CACHE {cache_status}: {cache_key}")

        # Query PostgreSQL and MongoDB

        result = get_event_from_databases(event_id)

        print("Retrieved event from PostgreSQL and MongoDB")

        # Populate Redis cache

        if use_cache:

            redis_client.setex(
                cache_key,
                CACHE_TTL,
                json.dumps(result)
            )

            print(f"Cached event for {CACHE_TTL} seconds")

    # Increment event popularity on every view

    popularity = redis_client.zincrby(
        "ticketing:trending",
        1,
        f"event:{event_id}"
    )

    return {
        "cache_status": cache_status,
        "popularity_score": int(popularity),
        **result
    }


# ==========================================
# Invalidate Event Cache
# ==========================================

def invalidate_event_cache(event_id):

    redis_client.delete(
        f"ticketing:event:{event_id}"
    )