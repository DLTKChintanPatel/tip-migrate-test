/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 05/31/2024
   versions: 10.19
   issue: 2059368
   desc: add SYSTEM_ADMINISTRATOR and AUTHENTIFICATION_METHOD to AC_IDS table
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
    filename := 'o240531a';
    res := update_begin_step(filename, '10.19);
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

            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS MODIFY SYSTEM_ADMINISTRATOR DEFAULT 'F'';               
                EXECUTE IMMEDIATE 'UPDATE AC_IDS SET SYSTEM_ADMINISTRATOR = 'T' WHERE AC_IDS_PK = 1';
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
                    WHEN column_not_exists THEN
                        NULL;
            END;

            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS MODIFY AUTHENTIFICATION_METHOD';
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
                    WHEN column_not_exists THEN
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