/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: TIP Technologies
       date: 02/11/2026
   versions: 10.20.0
      issue: CA Task Planning Escalation Issue
       desc: Add TASK_ESC_NOTIFY and TASK_ESC_OVERDUE columns to CA_TYPE_HIST to fix task planning escalation
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    col_exists NUMBER;
BEGIN
    filename := 'o260211b';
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
        -- Add task escalation fields to CA_TYPE_HIST table
        -- =====================================================================

        -- Add TASK_ESC_NOTIFY column to CA_TYPE_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'CA_TYPE_HIST' AND column_name = 'TASK_ESC_NOTIFY';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE CA_TYPE_HIST ADD TASK_ESC_NOTIFY NUMBER(5,0)';
            dbms_output.put_line('Added TASK_ESC_NOTIFY column to CA_TYPE_HIST');
        ELSE
            dbms_output.put_line('Column TASK_ESC_NOTIFY already exists in CA_TYPE_HIST');
        END IF;

        -- Add TASK_ESC_OVERDUE column to CA_TYPE_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'CA_TYPE_HIST' AND column_name = 'TASK_ESC_OVERDUE';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE CA_TYPE_HIST ADD TASK_ESC_OVERDUE NUMBER(5,0)';
            dbms_output.put_line('Added TASK_ESC_OVERDUE column to CA_TYPE_HIST');
        ELSE
            dbms_output.put_line('Column TASK_ESC_OVERDUE already exists in CA_TYPE_HIST');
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
