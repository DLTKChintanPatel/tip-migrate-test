/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in Work Order tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251028f';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
    BEGIN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    END;

    ELSE
    BEGIN
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in G_WORK_ORDERS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS RENAME COLUMN WO_ROUTING_TEMPLATE TO WORK_ORDER_TEMPLATE_USED';
        dbms_output.put_line('Renamed G_WORK_ORDERS.WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column WO_ROUTING_TEMPLATE does not exist in G_WORK_ORDERS, skipping...');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column WORK_ORDER_TEMPLATE_USED already exists in G_WORK_ORDERS, skipping...');
    END;

    -- Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in G_WORK_ORDERS_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN WO_ROUTING_TEMPLATE TO WORK_ORDER_TEMPLATE_USED';
        dbms_output.put_line('Renamed G_WORK_ORDERS_AUDIT.WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column WO_ROUTING_TEMPLATE does not exist in G_WORK_ORDERS_AUDIT, skipping...');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column WORK_ORDER_TEMPLATE_USED already exists in G_WORK_ORDERS_AUDIT, skipping...');
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

    END;
    END IF;
END;
/

EXIT;
