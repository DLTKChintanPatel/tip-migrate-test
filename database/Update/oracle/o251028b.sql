/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2506384
   desc: Add ROUTING_REVISION column to Manufacturing Plan tables (renamed from MRP_ROUTE_REV)
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251028b';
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

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        EXCEPTION
        WHEN column_not_exists THEN
            NULL;
        WHEN duplicate_column_name THEN
            NULL;
    END;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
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
