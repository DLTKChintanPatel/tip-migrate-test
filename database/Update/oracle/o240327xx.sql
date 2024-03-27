/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/27/2024
   versions: 10.18.1
   issue: 2075282
   desc: script to add default value ATTACHMENT_GRP_SIGNATURE column of AC_IDS and AC_IDS_AUDIT tables and update existing null values
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
    filename := 'o240327xx';
    res := update_begin_step(filename, '10.18.1');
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
                EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS MODIFY ATTACHMENT_GRP_SIGNATURE DEFAULT 0';               
                EXECUTE IMMEDIATE 'UPDATE AC_IDS SET ATTACHMENT_GRP_SIGNATURE = 0 WHERE ATTACHMENT_GRP_SIGNATURE IS NULL';
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
                    WHEN column_not_exists THEN
                        NULL;
            END;

            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT MODIFY ATTACHMENT_GRP_SIGNATURE DEFAULT 0';
                EXECUTE IMMEDIATE 'UPDATE AC_IDS_AUDIT SET ATTACHMENT_GRP_SIGNATURE = 0 WHERE ATTACHMENT_GRP_SIGNATURE IS NULL';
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