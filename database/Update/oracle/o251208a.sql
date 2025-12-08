/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 12/08/2025
   versions: 10.20
      issue: 2429381
       desc: Update STEP_ORDER column to NOT NULL with default value 0 in STG_WORK_ORDER_OPERATION_STEPS
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    column_already_not_null EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_already_not_null, -1442);
BEGIN
    filename := 'o251208a';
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

        -- Update any NULL values to 0 before making column NOT NULL
        BEGIN
            EXECUTE IMMEDIATE 'UPDATE STG_WORK_ORDER_OPERATION_STEPS SET STEP_ORDER = 0 WHERE STEP_ORDER IS NULL';
            EXCEPTION
            WHEN table_not_exists THEN
                RETURN;
            WHEN column_not_exists THEN
                RETURN;
        END;

        -- Modify column to NOT NULL with default value 0
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY STEP_ORDER NUMBER(10,0) DEFAULT 0 NOT NULL';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_already_not_null THEN
                NULL;
        END;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;

    END;
    END IF;
END;
/

Exit;
