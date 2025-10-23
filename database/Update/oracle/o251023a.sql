/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 10/23/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename ROUTE_REV to AUDIT_TRAIL_REVISION in Work Order tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251023a';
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

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDERS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION';
        dbms_output.put_line('Renamed G_WORK_ORDERS.ROUTE_REV to AUDIT_TRAIL_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column ROUTE_REV does not exist in G_WORK_ORDERS, skipping...');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDERS, skipping...');
    END;

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDER_OPERATION_STEPS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION';
        dbms_output.put_line('Renamed G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV to AUDIT_TRAIL_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column ROUTE_REV does not exist in G_WORK_ORDER_OPERATION_STEPS, skipping...');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDER_OPERATION_STEPS, skipping...');
    END;

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDERS_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION';
        dbms_output.put_line('Renamed G_WORK_ORDERS_AUDIT.ROUTE_REV to AUDIT_TRAIL_REVISION');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column ROUTE_REV does not exist in G_WORK_ORDERS_AUDIT, skipping...');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDERS_AUDIT, skipping...');
    END;

    -- Drop and recreate indexes that reference ROUTE_REV in G_WORK_ORDER_OPERATION_STEPS
    BEGIN
        EXECUTE IMMEDIATE 'DROP INDEX "G_WORK_ORDER_OPERATION_STEPS2"';
        dbms_output.put_line('Dropped index G_WORK_ORDER_OPERATION_STEPS2');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Index G_WORK_ORDER_OPERATION_STEPS2 does not exist or could not be dropped');
    END;

    BEGIN
        EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX "G_WORK_ORDER_OPERATION_STEPS2" ON "G_WORK_ORDER_OPERATION_STEPS" ("WORK_ORDER", "STEP_ORDER", "STEP_ORDER_SUB", "AUDIT_TRAIL_REVISION", "BUSINESS_UNIT")';
        dbms_output.put_line('Recreated index G_WORK_ORDER_OPERATION_STEPS2 with AUDIT_TRAIL_REVISION');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Could not recreate index G_WORK_ORDER_OPERATION_STEPS2');
    END;

    BEGIN
        EXECUTE IMMEDIATE 'DROP INDEX "G_WORK_ORDER_OPERATION_STEPS6"';
        dbms_output.put_line('Dropped index G_WORK_ORDER_OPERATION_STEPS6');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Index G_WORK_ORDER_OPERATION_STEPS6 does not exist or could not be dropped');
    END;

    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX "G_WORK_ORDER_OPERATION_STEPS6" ON "G_WORK_ORDER_OPERATION_STEPS" ("BUSINESS_UNIT", "WORK_ORDER", "STEP_ORDER", "STEP_ORDER_SUB", "STEP_ORDER_DESC", "AUDIT_TRAIL_REVISION")';
        dbms_output.put_line('Recreated index G_WORK_ORDER_OPERATION_STEPS6 with AUDIT_TRAIL_REVISION');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Could not recreate index G_WORK_ORDER_OPERATION_STEPS6');
    END;

    -- Update column comments for the renamed columns
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS.AUDIT_TRAIL_REVISION IS ''Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.''';
        dbms_output.put_line('Updated comment for G_WORK_ORDERS.AUDIT_TRAIL_REVISION');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Could not update comment for G_WORK_ORDERS.AUDIT_TRAIL_REVISION');
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION IS ''Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.''';
        dbms_output.put_line('Updated comment for G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Could not update comment for G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION');
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_WORK_ORDERS_AUDIT.AUDIT_TRAIL_REVISION IS ''Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.''';
        dbms_output.put_line('Updated comment for G_WORK_ORDERS_AUDIT.AUDIT_TRAIL_REVISION');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Could not update comment for G_WORK_ORDERS_AUDIT.AUDIT_TRAIL_REVISION');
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
