/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 10/14/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in Work Order tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251014a';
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

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_WORK_ORDERS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_WORK_ORDERS_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_WORK_ORDER table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_WORK_ORDER_ROUTE_HEADER table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in SN_SPEC_INSTRUCTIONS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SN_SPEC_INSTRUCTIONS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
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
