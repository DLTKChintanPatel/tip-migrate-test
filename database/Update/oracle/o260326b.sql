/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Ramesh Kumar S
       date: 03/26/2026
   versions: 10.20
      issue: 2630314
       desc: JMW-0006 — Add INCLUDE_IN_DELA column to DM_TYPE table.
             New checkbox "Include Documents in Dela Search Results" on DM > DM Type > Integration tab.
             Default 'N' (not selected) — DM Type documents are excluded from DELA indexing unless
             an admin explicitly enables this flag per DM Type.
*/

set serveroutput on;

DECLARE
    filename    VARCHAR2(10);
    res         NUMBER;
    colExists   NUMBER;

BEGIN
    filename := 'o260326b';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(CONCAT('skipped ', filename));
        RETURN;
    END IF;

    dbms_output.put_line(CONCAT('execute ', filename));
    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Add INCLUDE_IN_DELA column to DM_TYPE if it does not already exist
    SELECT COUNT(*) INTO colExists
    FROM ALL_TAB_COLUMNS
    WHERE TABLE_NAME = 'DM_TYPE'
      AND COLUMN_NAME = 'INCLUDE_IN_DELA';

    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE DM_TYPE ADD INCLUDE_IN_DELA CHAR(1) DEFAULT ''N'' NOT NULL';
        dbms_output.put_line('Added INCLUDE_IN_DELA CHAR(1) DEFAULT N to DM_TYPE');
    ELSE
        dbms_output.put_line('INCLUDE_IN_DELA already exists on DM_TYPE, skipping');
    END IF;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

END;

/
EXIT;
