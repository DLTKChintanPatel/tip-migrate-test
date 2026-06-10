/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Sandesh Jadhav
       date: 02/13/2026
   versions: 10.20.0
      issue: WR-2329766-JMW-0001
       desc: Add Default Segment Label field to Data Segments
*/

set serveroutput on;

DECLARE
    filename varchar(10);
    res NUMBER;
    col_exists NUMBER;
BEGIN
    filename := 'o260213a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --		Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- Add DEFAULT_SEGMENT_LABEL column to G_UI_ELEMENTS
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'G_UI_ELEMENTS' AND column_name = 'DEFAULT_SEGMENT_LABEL';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE G_UI_ELEMENTS ADD DEFAULT_SEGMENT_LABEL VARCHAR2(40)';
            dbms_output.put_line('Added DEFAULT_SEGMENT_LABEL column to G_UI_ELEMENTS');
        ELSE
            dbms_output.put_line('Column DEFAULT_SEGMENT_LABEL already exists in G_UI_ELEMENTS');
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

Exit;