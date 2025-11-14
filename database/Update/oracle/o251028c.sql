/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Krishna M.
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2434522 / TFS-2506384
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    duplicate_column_name EXCEPTION;
    PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
    filename := 'o251028c';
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

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        dbms_output.put_line('Renamed column MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column MRP_ROUTE_REV does not exist in STG_ROUTE_CODE table');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column ROUTING_REVISION already exists in STG_ROUTE_CODE table');
    END;

    dbms_output.put_line('Successfully renamed MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table');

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
