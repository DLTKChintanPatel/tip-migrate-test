/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 11/04/2025
   versions: 10.19.7
      issue: TFS-2516521
       desc: Remove redundant columns from TCM tables (added in o250924a.sql)
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
    filename := 'o251104a';
    res := update_begin_step(filename, '10.19.6');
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

            -- Drop REASON_FOR_ADJUSTMENT from TCM_INVENTORY_REQUALIFICATION table
            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION DROP COLUMN REASON_FOR_ADJUSTMENT';
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
                    WHEN column_not_exists THEN
                        NULL;
            END;

            -- Drop MECHANICAL_LIFE_MINUTES and related columns from TCM_INVENTORY table
            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY DROP COLUMN MECHANICAL_LIFE_MINUTES';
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
