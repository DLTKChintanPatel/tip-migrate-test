/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: TIP Technologies
   date: 10/17/2025
   versions: 10.20
   issue: TFS-2434522 JMW-0003.06
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in Work Order and Staging tables
*/

set serveroutput on;

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251017b';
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

    -- G_WORK_ORDERS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS.ROUTING_REVISION IS ''Routing Revision: The revision of the routing associated with this work order. Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('G_WORK_ORDERS.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('G_WORK_ORDERS.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('G_WORK_ORDERS.ROUTING_REVISION already exists - skipping');
    END;

    -- G_WORK_ORDERS_AUDIT table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS_AUDIT.ROUTING_REVISION IS ''Routing Revision: The revision of the routing associated with this work order (audit). Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('G_WORK_ORDERS_AUDIT.ROUTING_REVISION already exists - skipping');
    END;

    -- STG_WORK_ORDER table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_WORK_ORDER.ROUTING_REVISION IS ''Routing Revision: The revision of the routing associated with this work order (staging). Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('STG_WORK_ORDER.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('STG_WORK_ORDER.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('STG_WORK_ORDER.ROUTING_REVISION already exists - skipping');
    END;

    -- STG_WORK_ORDER_ROUTE_HEADER table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_WORK_ORDER_ROUTE_HEADER.ROUTING_REVISION IS ''Routing Revision: The revision of the routing associated with this work order route header (staging). Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('STG_WORK_ORDER_ROUTE_HEADER.ROUTING_REVISION already exists - skipping');
    END;

    -- STG_ROUTE_CODE table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_ROUTE_CODE.ROUTING_REVISION IS ''Routing Revision: The revision of the routing. Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('STG_ROUTE_CODE.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('STG_ROUTE_CODE.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('STG_ROUTE_CODE.ROUTING_REVISION already exists - skipping');
    END;

    -- SN_SPEC_INSTRUCTIONS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SN_SPEC_INSTRUCTIONS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN SN_SPEC_INSTRUCTIONS.ROUTING_REVISION IS ''Routing Revision: The revision of the routing for specific instructions. Property renamed from mrpRouteRev to routingRevision. Previously named MRP_ROUTE_REV.''';
        dbms_output.put_line('SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV renamed to ROUTING_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV does not exist - skipping');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('SN_SPEC_INSTRUCTIONS.ROUTING_REVISION already exists - skipping');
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
