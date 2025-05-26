/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/20/2025
   versions: 10.19.2
      issue: 2294711, 2375853
       desc: Add RI_QUALITY_ACTIVITY to SR_VENDOR_RATE_ACTIVITY, G_VENDOR and G_VENDOR_HIST table
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o250520b';
    res := update_begin_step(filename, '10.19.2');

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

    -- Add RI_QUALITY_ACTIVITY column to SR_VENDOR_RATE_ACTIVITY table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD RI_QUALITY_ACTIVITY VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table SR_VENDOR_RATE_ACTIVITY does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY already exists on table SR_VENDOR_RATE_ACTIVITY.');
            NULL;
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR ADD RI_QUALITY_ACTIVITY VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY already exists on table G_VENDOR.');
            NULL;
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR_HIST table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR_HIST ADD RI_QUALITY_ACTIVITY VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_HIST does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY already exists on table G_VENDOR_HIST.');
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