/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Asik Gazi
   date: 01/13/2026
   versions: 10.20
   issue: 2570689
   desc: Add NOTIFI_TEMPLT_ASSIGNED column to APQ_TYPE and APQ_TYPE_HIST tables.
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o260113a';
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

        -- APQ_TYPE --
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
            dbms_output.put_line('Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE');
        END;

        -- APQ_TYPE_HIST --
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
            dbms_output.put_line('Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE_HIST');
            EXCEPTION
            WHEN column_exists THEN
                dbms_output.put_line('Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE_HIST');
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
Exit;
