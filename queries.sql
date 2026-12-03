-- Query 1 Find all events at a particular venue.
SELECT
    e.event_id,
    e.title,
    e.category,
    e.event_date,
    e.status,
    v.name AS venue_name
FROM events e
JOIN venues v
    ON e.venue_id = v.venue_id
WHERE v.venue_id = 1
ORDER BY e.event_date;
-- Query 2 Find all tickets purchased by a particular user.
SELECT
    u.user_id,
    u.first_name,
    u.last_name,
    o.order_id,
    o.order_date,
    e.title AS event_name,
    tt.type_name,
    oi.quantity,
    oi.unit_price,
    oi.quantity * oi.unit_price AS total_price
FROM users u
JOIN orders o
    ON u.user_id = o.user_id
JOIN order_items oi
    ON o.order_id = oi.order_id
JOIN ticket_types tt
    ON oi.ticket_type_id = tt.ticket_type_id
JOIN events e
    ON tt.event_id = e.event_id
WHERE u.user_id = 1
    AND o.status = 'completed'
ORDER BY o.order_date;
-- Query 3 Calculate total tickets sold for each event.
SELECT
    e.event_id,
    e.title,
    COALESCE(
        SUM(
            CASE
                WHEN o.status = 'completed'
                THEN oi.quantity
                ELSE 0
            END
        ), 0
    ) AS total_tickets_sold
FROM events e
LEFT JOIN ticket_types tt
    ON e.event_id = tt.event_id
LEFT JOIN order_items oi
    ON tt.ticket_type_id = oi.ticket_type_id
LEFT JOIN orders o
    ON oi.order_id = o.order_id
GROUP BY
    e.event_id,
    e.title
ORDER BY total_tickets_sold DESC;
-- Query 4 Determine remaining ticket inventory for an event.
SELECT
    e.event_id,
    e.title,
    SUM(tt.total_quantity) AS total_tickets,
    SUM(tt.total_quantity - tt.available_quantity) AS tickets_sold,
    SUM(tt.available_quantity) AS remaining_tickets
FROM events e
JOIN ticket_types tt
    ON e.event_id = tt.event_id
WHERE e.event_id = 1
GROUP BY
    e.event_id,
    e.title;
-- Query 5 Calculate total revenue for each event.
SELECT
    e.event_id,
    e.title,
    COALESCE(
        SUM(
            CASE
                WHEN o.status = 'completed'
                    AND p.status = 'completed'
                THEN oi.quantity * oi.unit_price
                ELSE 0
            END
        ), 0
    ) AS total_revenue
FROM events e
LEFT JOIN ticket_types tt
    ON e.event_id = tt.event_id
LEFT JOIN order_items oi
    ON tt.ticket_type_id = oi.ticket_type_id
LEFT JOIN orders o
    ON oi.order_id = o.order_id
LEFT JOIN payments p
    ON o.order_id = p.order_id
GROUP BY
    e.event_id,
    e.title
ORDER BY total_revenue DESC;
-- Query 6 Identify the customers who have purchased the most tickets.
SELECT
    u.user_id,
    u.first_name,
    u.last_name,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(oi.quantity) AS total_tickets_purchased
FROM users u
JOIN orders o
    ON u.user_id = o.user_id
JOIN order_items oi
    ON o.order_id = oi.order_id
WHERE o.status = 'completed'
GROUP BY
    u.user_id,
    u.first_name,
    u.last_name
ORDER BY total_tickets_purchased DESC
LIMIT 5;
-- Query 7 Find events whose sales exceed a specified threshold.
SELECT
    e.event_id,
    e.title,
    SUM(oi.quantity) AS total_tickets_sold
FROM events e
JOIN ticket_types tt
    ON e.event_id = tt.event_id
JOIN order_items oi
    ON tt.ticket_type_id = oi.ticket_type_id
JOIN orders o
    ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY
    e.event_id,
    e.title
HAVING SUM(oi.quantity) > 15
ORDER BY total_tickets_sold DESC;
-- Query 8 Calculate monthly ticket revenue.
SELECT
    TO_CHAR(
        DATE_TRUNC('month', p.payment_date AT TIME ZONE 'America/Los_Angeles'),
        'YYYY-MM'
    ) AS revenue_month,
    COUNT(p.payment_id) AS total_payments,
    SUM(p.amount) AS monthly_revenue
FROM payments p
JOIN orders o
    ON p.order_id = o.order_id
WHERE p.status = 'completed'
    AND o.status = 'completed'
GROUP BY
    DATE_TRUNC('month', p.payment_date AT TIME ZONE 'America/Los_Angeles')
ORDER BY
    DATE_TRUNC('month', p.payment_date AT TIME ZONE 'America/Los_Angeles');