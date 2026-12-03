/*
 Inserting sample data into SQL tables
 */

INSERT INTO users
    (first_name, last_name, email, password, phone, role)
VALUES
    ('Dalton', 'Wiggins', 'dalton@example.com', 'password1', '1111111111', 'customer'),
    ('Maxim', 'Petroff', 'maxim@example.com', 'password2', '2222222222', 'customer'),
    ('Alex', 'Modaressi', 'alex@example.com', 'password3', '3333333333', 'customer'),
    ('Ross', 'Geller', 'ross@example.com', 'password4', '4444444444', 'customer'),
    ('Monica', 'Geller', 'monica@example.com', 'password5', '5555555555', 'customer'),
    ('Rachel', 'Green', 'rachel@example.com', 'password6', '6666666666', 'customer'),
    ('Joey', 'Tribbiani', 'joey@example.com', 'password7', '7777777777', 'customer'),
    ('Chandler', 'Bing', 'chandler@example.com', 'password8', '8888888888', 'customer'),
    ('Phoebe', 'Buffay', 'phoebe@example.com', 'password9', '9999999999', 'customer'),
    ('Ted', 'Mosby', 'ted@example.com', 'password10', '1010101010', 'customer'),
    ('Marshall', 'Erikson', 'marshall@example.com', 'password11', '1111111110', 'customer'),
    ('Robin', 'Scherbatsky', 'robin@example.com', 'password12', '1212121212', 'customer'),
    ('Lily', 'Aldrin', 'lily@example.com', 'password13', '1313131313', 'customer'),
    ('Barney', 'Stinson', 'barney@example.com', 'password14', '1414141414', 'admin'),
    ('Lebron', 'James', 'lebron@example.com', 'password15', '1515151515', 'admin');



INSERT INTO venues
    (name, address, city, state, zip_code, capacity)
VALUES
    ('CSUN', '100 Nordhoff Street', 'Northridge', 'CA', '90001', 1000),
    ('Soraya', '200 Nordhoff Street', 'Northridge', 'CA', '90002', 2000),
    ('The Forum', '300 Forum Drive', 'Inglewood', 'CA', '90003', 3000),
    ('SoFi Stadium', '400 SoFi Boulevard', 'Inglewood', 'CA', '90004', 4000),
    ('Intuit Dome', '500 Intuit Avenue', 'Inglewood', 'CA', '90005', 5000);

INSERT INTO events
    (venue_id, title, category, event_date, status)
VALUES
    (1, 'Olivia Rodrigo Unraveled Tour', 'Concert',
        '2027-01-15 19:00:00-08', 'scheduled'),

    (2, 'NASA JPL ARCS Event', 'Conference',
        '2027-02-10 09:00:00-08', 'scheduled'),

    (1, 'LA Lakers vs LA Clippers', 'Sporting Event',
        '2027-02-20 18:30:00-08', 'scheduled'),

    (3, 'CSUN Job Fair', 'University Event',
        '2027-02-25 10:00:00-08', 'scheduled'),

    (4, 'Noah Kahan End of August Tour', 'Concert',
        '2027-03-05 20:00:00-08', 'scheduled'),

    (5, 'Save the World', 'Workshop',
        '2027-03-10 10:00:00-08', 'scheduled'),

    (2, 'Cybersecurity Summit', 'Conference',
        '2027-03-15 09:00:00-07', 'scheduled'),

    (5, 'Spring Community Festival', 'Community Event',
        '2027-03-20 11:00:00-07', 'scheduled'),

    (3, 'University Research Symposium', 'University Event',
        '2027-04-05 09:00:00-07', 'scheduled'),

    (4, 'Electronic Dance Music Night', 'Concert',
        '2027-04-15 21:00:00-07', 'scheduled');

INSERT INTO ticket_types
    (event_id, type_name, price, total_quantity, available_quantity)
VALUES
    (1, 'General Admission', 75.00, 1000, 1000),
    (1, 'VIP', 150.00, 200, 200),
    (1, 'Backstage Pass', 300.00, 50, 50),

    (2, 'Standard', 100.00, 500, 500),
    (2, 'Student', 50.00, 200, 200),
    (2, 'Premium', 250.00, 100, 100),

    (3, 'Upper Level', 40.00, 2000, 2000),
    (3, 'Lower Level', 100.00, 1000, 1000),
    (3, 'Courtside', 350.00, 100, 100),

    (4, 'Student', 0.00, 500, 500),
    (4, 'General Admission', 10.00, 200, 200),
    (4, 'Employer', 75.00, 50, 50),

    (5, 'General Admission', 45.00, 500, 500),
    (5, 'VIP', 90.00, 100, 100),
    (5, 'Premium', 125.00, 50, 50),

    (6, 'Standard', 60.00, 100, 100),
    (6, 'Student', 30.00, 50, 50),

    (7, 'Standard', 120.00, 500, 500),
    (7, 'Premium', 250.00, 100, 100),

    (8, 'General Admission', 15.00, 300, 300),
    (8, 'Family Pass', 40.00, 50, 50),

    (9, 'Student', 10.00, 300, 300),
    (9, 'Professional', 50.00, 200, 200),

    (10, 'General Admission', 65.00, 800, 800),
    (10, 'VIP', 140.00, 150, 150);

INSERT INTO orders
    (user_id, order_date, status)
VALUES
    -- September orders
    (1, '2026-09-02 10:30:00-07', 'completed'),
    (2, '2026-09-04 14:15:00-07', 'completed'),
    (3, '2026-09-06 11:00:00-07', 'completed'),
    (4, '2026-09-09 16:45:00-07', 'completed'),
    (5, '2026-09-12 09:30:00-07', 'completed'),
    (1, '2026-09-15 13:20:00-07', 'completed'),
    (6, '2026-09-18 15:10:00-07', 'completed'),
    (7, '2026-09-21 12:00:00-07', 'completed'),
    (8, '2026-09-24 17:30:00-07', 'completed'),
    (2, '2026-09-28 10:45:00-07', 'cancelled'),

    -- October orders
    (3, '2026-10-02 10:00:00-07', 'completed'),
    (9, '2026-10-04 11:30:00-07', 'completed'),
    (1, '2026-10-07 14:00:00-07', 'completed'),
    (10, '2026-10-10 16:20:00-07', 'completed'),
    (4, '2026-10-13 09:45:00-07', 'completed'),
    (5, '2026-10-16 12:30:00-07', 'completed'),
    (2, '2026-10-19 15:00:00-07', 'completed'),
    (11, '2026-10-22 13:15:00-07', 'completed'),
    (6, '2026-10-25 17:00:00-07', 'completed'),
    (7, '2026-10-28 10:30:00-07', 'cancelled'),

    -- November orders
    (1, '2026-11-02 11:00:00-08', 'completed'),
    (8, '2026-11-04 14:30:00-08', 'completed'),
    (3, '2026-11-07 09:00:00-08', 'completed'),
    (9, '2026-11-10 12:45:00-08', 'completed'),
    (2, '2026-11-13 16:00:00-08', 'completed'),
    (10, '2026-11-16 10:15:00-08', 'completed'),
    (12, '2026-11-19 13:30:00-08', 'completed'),
    (1, '2026-11-22 15:45:00-08', 'completed'),
    (5, '2026-11-25 11:20:00-08', 'pending'),
    (4, '2026-11-28 17:00:00-08', 'pending');

INSERT INTO order_items
    (order_id, ticket_type_id, quantity, unit_price)

SELECT
    v.order_id,
    v.ticket_type_id,
    v.quantity,
    tt.price
FROM (
    VALUES
        -- September order items
        (1, 1, 4),
        (1, 2, 2),
        (2, 4, 2),
        (2, 5, 1),
        (3, 7, 5),
        (3, 8, 2),
        (4, 10, 2),
        (5, 13, 3),
        (5, 14, 2),
        (6, 3, 2),
        (7, 16, 2),
        (7, 17, 1),
        (8, 18, 3),
        (9, 20, 4),
        (9, 21, 1),
        (10, 1, 2),

        -- October order items
        (11, 8, 4),
        (11, 9, 2),
        (12, 22, 3),
        (13, 1, 6),
        (13, 2, 3),
        (14, 24, 4),
        (14, 25, 2),
        (15, 11, 2),
        (15, 12, 1),
        (16, 15, 2),
        (17, 4, 3),
        (17, 6, 1),
        (18, 23, 2),
        (19, 16, 3),
        (20, 19, 2),

        -- November order items
        (21, 1, 8),
        (21, 2, 4),
        (22, 20, 5),
        (22, 21, 2),
        (23, 7, 6),
        (23, 9, 2),
        (24, 22, 4),
        (25, 4, 4),
        (25, 6, 2),
        (26, 24, 3),
        (27, 17, 2),
        (28, 25, 4),
        (29, 13, 2),
        (30, 11, 3)

) AS v(order_id, ticket_type_id, quantity)

JOIN ticket_types tt
    ON v.ticket_type_id = tt.ticket_type_id;

INSERT INTO payments
    (order_id, amount, payment_method, payment_date, status)

SELECT
    o.order_id,
    SUM(oi.quantity * oi.unit_price),

    CASE
        WHEN o.order_id % 3 = 0 THEN 'paypal'
        WHEN o.order_id % 3 = 1 THEN 'credit_card'
        ELSE 'debit_card'
    END,

    o.order_date,

    CASE
        WHEN o.status = 'completed' THEN 'completed'
        WHEN o.status = 'cancelled' THEN 'failed'
        ELSE 'pending'
    END

FROM orders o

JOIN order_items oi
    ON o.order_id = oi.order_id

GROUP BY
    o.order_id,
    o.order_date,
    o.status

ORDER BY o.order_id;

-- Update ticket inventory

UPDATE ticket_types tt
SET available_quantity = total_quantity - COALESCE(
    (
        SELECT SUM(oi.quantity)
        FROM order_items oi
        JOIN orders o
            ON oi.order_id = o.order_id
        WHERE oi.ticket_type_id = tt.ticket_type_id
            AND o.status = 'completed'
    ),
    0
);