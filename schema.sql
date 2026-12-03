/*
 Required tables:
    users
    events
    venues
    ticket_types
    orders
    order_items
    payments
*/

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(30) NOT NULL,
    last_name VARCHAR(30) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    password_hash VARCHAR(200) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    role VARCHAR(8) NOT NULL DEFAULT 'customer',
    created_timestamp TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    CHECK (role IN ('customer', 'admin'))
);

CREATE TABLE venues (
    venue_id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(15) NOT NULL,
    capacity INTEGER NOT NULL,

    CHECK (capacity > 0)
);

CREATE TABLE events (
    event_id SERIAL PRIMARY KEY,
    venue_id INTEGER NOT NULL,
    title VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    event_date TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled',
    created_timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (venue_id) REFERENCES venues(venue_id),

    CHECK(status IN ('scheduled', 'cancelled', 'completed'))
);

CREATE TABLE ticket_types (
    ticket_type_id SERIAL PRIMARY KEY,
    event_id INTEGER NOT NULL,
    type_name VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    total_quantity INTEGER NOT NULL,
    available_quantity INTEGER NOT NULL,

    FOREIGN KEY (event_id) REFERENCES events(event_id),

    UNIQUE (event_id, type_name),

    CHECK (price >= 0),
    CHECK (total_quantity > 0),
    CHECK (available_quantity >= 0),
    CHECK (available_quantity <= total_quantity)
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    order_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',

    FOREIGN KEY (user_id) REFERENCES users(user_id),

    CHECK (status IN (
        'pending',
        'completed',
        'cancelled'
    ))
);

CREATE TABLE order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL,
    ticket_type_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,

    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (ticket_type_id)
        REFERENCES ticket_types(ticket_type_id),

    UNIQUE (order_id, ticket_type_id),

    CHECK (quantity > 0),
    CHECK (unit_price >= 0)
);

CREATE TABLE payments (
    payment_id SERIAL PRIMARY KEY,
    order_id INTEGER UNIQUE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    payment_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',

    FOREIGN KEY (order_id) REFERENCES orders(order_id),

    CHECK (amount >= 0),

    CHECK (payment_method IN (
        'credit_card',
        'debit_card',
        'paypal'
    )),

    CHECK (status IN (
        'pending',
        'completed',
        'failed',
        'refunded'
    ))
);

CREATE INDEX idx_events_venue_id
ON events(venue_id);

CREATE INDEX idx_events_event_date
ON events(event_date);

CREATE INDEX idx_orders_user_id
ON orders(user_id);

CREATE INDEX idx_orders_order_date
ON orders(order_date);

CREATE INDEX idx_order_items_ticket_type_id
ON order_items(ticket_type_id);

CREATE INDEX idx_payments_payment_date
ON payments(payment_date);