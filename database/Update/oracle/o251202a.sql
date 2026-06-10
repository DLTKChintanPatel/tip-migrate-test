/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 12/02/2025
   versions: 10.20.0
      issue: 2334447
       desc: Add Task Plan Completed By and Date Completed fields to FME_RECORD
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o251202a';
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
        --		Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- Add TASK_PLAN_COMPLETED_BY column to FME_RECORD
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_RECORD ADD TASK_PLAN_COMPLETED_BY VARCHAR2(8)';
            dbms_output.put_line('Added TASK_PLAN_COMPLETED_BY column to FME_RECORD');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column TASK_PLAN_COMPLETED_BY already exists in FME_RECORD');
        END;

        -- Add TASK_PLAN_DATE_COMPLETED column to FME_RECORD
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_RECORD ADD TASK_PLAN_DATE_COMPLETED DATE';
            dbms_output.put_line('Added TASK_PLAN_DATE_COMPLETED column to FME_RECORD');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column TASK_PLAN_DATE_COMPLETED already exists in FME_RECORD');
        END;

        -- Add TASK_PLAN_COMPLETED_BY column to FME_RECORD_HIST
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_RECORD_HIST ADD TASK_PLAN_COMPLETED_BY VARCHAR2(8)';
            dbms_output.put_line('Added TASK_PLAN_COMPLETED_BY column to FME_RECORD_HIST');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column TASK_PLAN_COMPLETED_BY already exists in FME_RECORD_HIST');
        END;

        -- Add TASK_PLAN_DATE_COMPLETED column to FME_RECORD_HIST
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_RECORD_HIST ADD TASK_PLAN_DATE_COMPLETED DATE';
            dbms_output.put_line('Added TASK_PLAN_DATE_COMPLETED column to FME_RECORD_HIST');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column TASK_PLAN_DATE_COMPLETED already exists in FME_RECORD_HIST');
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
