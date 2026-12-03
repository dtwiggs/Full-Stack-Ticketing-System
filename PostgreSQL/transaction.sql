-- Ticket Purchase Transaction

BEGIN;

DO $$
DECLARE
    v_user_id INTEGER := 1;
    v_ticket_type_id INTEGER := 1;
    v_quantity INTEGER := 3;

    v_order_id INTEGER;
    v_price NUMERIC(10, 2);
    v_available INTEGER;
    v_total NUMERIC(10, 2);

BEGIN

    -- Step 1: Validate ticket quantity
    IF v_quantity <= 0 THEN
        RAISE EXCEPTION 'Invalid ticket quantity';
    END IF;


    -- Step 2: Retrieve ticket price and inventory
    SELECT price, available_quantity
    INTO v_price, v_available
    FROM ticket_types
    WHERE ticket_type_id = v_ticket_type_id
    FOR UPDATE;


    -- Verify that the ticket type exists
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Ticket type does not exist';
    END IF;


    -- Verify sufficient inventory
    IF v_available < v_quantity THEN
        RAISE EXCEPTION 'Not enough tickets available';
    END IF;


    -- Calculate total payment
    v_total := v_price * v_quantity;


    -- Step 3: Create the order
    INSERT INTO orders (user_id, status)
    VALUES (v_user_id, 'pending')
    RETURNING order_id INTO v_order_id;


    -- Step 4: Create the order item
    INSERT INTO order_items (
        order_id,
        ticket_type_id,
        quantity,
        unit_price
    )
    VALUES (
        v_order_id,
        v_ticket_type_id,
        v_quantity,
        v_price
    );


    -- Step 5: Update ticket inventory
    UPDATE ticket_types
    SET available_quantity =
        available_quantity - v_quantity
    WHERE ticket_type_id = v_ticket_type_id;


    -- Step 6: Create the payment
    INSERT INTO payments (
        order_id,
        amount,
        payment_method,
        status
    )
    VALUES (
        v_order_id,
        v_total,
        'credit_card',
        'completed'
    );


    -- Step 7: Complete the order
    UPDATE orders
    SET status = 'completed'
    WHERE order_id = v_order_id;


    -- Display confirmation
    RAISE NOTICE 'Order ID: %', v_order_id;
    RAISE NOTICE 'Tickets purchased: %', v_quantity;
    RAISE NOTICE 'Total payment: $%', v_total;
    RAISE NOTICE 'Purchase successful';

END $$;

COMMIT;