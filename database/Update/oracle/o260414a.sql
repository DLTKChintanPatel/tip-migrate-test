/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Sadhana Tripathi
       date: 04/14/2026
   versions: 10.21
      issue: Bug 2540846 - G_INTERFACE_PROFILE field that stores the SCHEMA_PASSWORD is not encrypted.
       desc: Widen G_INTERFACE_PROFILE.SCHEMA_PASSWORD from VARCHAR2(128 CHAR) to VARCHAR2(300 CHAR)
             to accommodate AES-256 encrypted values stored at rest.
*/

set serveroutput on;

DECLARE
    filename VARCHAR2(10);
    res      NUMBER;
BEGIN
    filename := 'o260414a';
    res := update_begin_step(filename, '10.21');

    IF res = 1 THEN
        dbms_output.put_line(CONCAT('skipped ', filename));
        RETURN;
    END IF;

    dbms_output.put_line(CONCAT('execute ', filename));

    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    EXECUTE IMMEDIATE 'ALTER TABLE G_INTERFACE_PROFILE MODIFY SCHEMA_PASSWORD VARCHAR2(300 CHAR)';

    dbms_output.put_line('G_INTERFACE_PROFILE.SCHEMA_PASSWORD widened to VARCHAR2(300 CHAR)');

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

END;
/
EXIT;
