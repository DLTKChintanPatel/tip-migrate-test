/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/22/2025
   versions: 10.19.2
      issue: 2294711, 2375853
       desc: Add value to RI_QUALITY_ACTIVITY column of SR_VENDOR_RATE_ACTIVITY table if RI_ACTIVITY column holds RI Quality Activity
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
    filename := 'o250522a';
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

    -- SR_VENDOR_RATE_ACTIVITY table
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_ACTIVITY
            SET RI_QUALITY_ACTIVITY = ''Q'', 
                RI_ACTIVITY = ''N''
            WHERE RI_ACTIVITY = ''Q''';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table SR_VENDOR_RATE_ACTIVITY does not exist.');
            NULL;
        WHEN column_not_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY does not exist on table SR_VENDOR_RATE_ACTIVITY.');
            NULL;
    END;

    -- G_VENDOR table
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_VENDOR
            SET RI_QUALITY_ACTIVITY = ''Q'', 
                RI_ACTIVITY = ''N''
            WHERE RI_ACTIVITY = ''Q''';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR does not exist.');
            NULL;
        WHEN column_not_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY does not exist on table G_VENDOR.');
            NULL;
    END;

    -- G_VENDOR_HIST table
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_VENDOR_HIST
            SET RI_QUALITY_ACTIVITY = ''Q'', 
                RI_ACTIVITY = ''N''
            WHERE RI_ACTIVITY = ''Q''';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_HIST does not exist.');
            NULL;
        WHEN column_not_exists THEN
            dbms_output.put_line('Column RI_QUALITY_ACTIVITY does not exist on table G_VENDOR_HIST.');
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