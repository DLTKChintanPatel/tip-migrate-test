/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/30/2025
   versions: 10.19.2
      issue: 2125496, 2397545
       desc: Add IS_LOGGED_IN to G_AUDIT table
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
    filename := 'o250530a';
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

    -- Add IS_LOGGED_IN column to G_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_AUDIT ADD IS_LOGGED_IN VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_AUDIT does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column IS_LOGGED_IN already exists on table G_AUDIT.');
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