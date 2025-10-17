/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: TIP Technologies
   date: 10/17/2025
   versions: 10.20
   issue: TFS-2434522 JMW-0003.07A
   desc: Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in Work Order tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251017a';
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

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in G_WORK_ORDERS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS RENAME COLUMN TEMPLATE_ROUTE_NUMBER_USED TO ROUTING_NUMBER_USED';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS.ROUTING_NUMBER_USED IS ''Routing Number Used: The routing number used for this work order. Property renamed from templateRouteNumberUsed to routingNumber. Column renamed from TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED.''';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in G_WORK_ORDERS_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN TEMPLATE_ROUTE_NUMBER_USED TO ROUTING_NUMBER_USED';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS_AUDIT.ROUTING_NUMBER_USED IS ''Routing Number Used: The routing number used for this work order (audit). Property renamed from templateRouteNumberUsed to routingNumber. Column renamed from TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED.''';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in STG_WORK_ORDER_ROUTE_HEADER table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER RENAME COLUMN TEMPLATE_ROUTE_NUMBER_USED TO ROUTING_NUMBER_USED';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_WORK_ORDER_ROUTE_HEADER.ROUTING_NUMBER_USED IS ''Routing Number Used: The routing number used for this work order route header (staging). Property renamed from templateRouteNumberUsed to routingNumber. Column renamed from TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED.''';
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
