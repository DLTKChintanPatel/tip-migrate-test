/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: TIP Technologies
       date: 02/11/2026
   versions: 10.20.0
      issue: 2288695
       desc: Add STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST to fix duplicate task plan email issue
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    col_exists NUMBER;
BEGIN
    filename := 'o260211a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --		Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- =====================================================================
        -- Add STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST table
        -- =====================================================================

        -- Add or modify STATUS_FOR_TASK_EMAIL column in APQ_TYPE_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'APQ_TYPE_HIST' AND column_name = 'STATUS_FOR_TASK_EMAIL';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD STATUS_FOR_TASK_EMAIL CHAR(1) DEFAULT ''P'' NULL';
            dbms_output.put_line('Added STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST with default value P');
        ELSE
            -- If column exists, ensure it allows NULL
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST MODIFY STATUS_FOR_TASK_EMAIL CHAR(1) NULL';
            dbms_output.put_line('Modified STATUS_FOR_TASK_EMAIL column in APQ_TYPE_HIST to allow NULL values');
        END IF;

        -- Commit DDL changes
        commit;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;
    END IF;
END;
/
