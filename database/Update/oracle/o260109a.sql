/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Asik Gazi
       date: 01/09/2026
   versions: 10.20
      issue: 2538845
       desc: Add FORCE_CA_DATE_REQ column to CA_TYPE and CA_TYPE_HIST tables to support required validation for Date Response Due field
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
    column_already_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_already_exists, -1430);
BEGIN
    filename := 'o260109a';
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

        -- Add FORCE_CA_DATE_REQ column to CA_TYPE table
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE CA_TYPE ADD FORCE_CA_DATE_REQ VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_already_exists THEN
                NULL;
        END;

        -- Add comment to CA_TYPE.FORCE_CA_DATE_REQ column
        BEGIN
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN CA_TYPE.FORCE_CA_DATE_REQ IS ''Force Date Response Due. When checked (T) True, the user is required to enter a date into the Date Response Due field.''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
        END;

        -- Add FORCE_CA_DATE_REQ column to CA_TYPE_HIST table
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE CA_TYPE_HIST ADD FORCE_CA_DATE_REQ VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_already_exists THEN
                NULL;
        END;

        -- Add comment to CA_TYPE_HIST.FORCE_CA_DATE_REQ column
        BEGIN
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN CA_TYPE_HIST.FORCE_CA_DATE_REQ IS ''Force Date Response Due. When checked (T) True, the user is required to enter a date into the Date Response Due field.''';
            EXCEPTION
            WHEN table_not_exists THEN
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
