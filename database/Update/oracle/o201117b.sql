/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Selva
       date: 11/17/2020
   versions: 10.0.0.15
      issue: TWJ-1686
       desc: New column VIEW_ONLY_SECURITY_GROUP in Table AC_SECURITY_GROUP_EXT
*/

set serveroutput on;

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o201117b';
    res := update_begin_step(filename, '10.0.0.15');
    if res = 1 then
        Begin
            dbms_output.put_line(concat('skipped ', filename));
            RETURN;
        End;
    Else
        Begin
            dbms_output.put_line(concat('execute ', filename));
            -- ----------------------------------------------------------------------
            --			Put all SQL statements here
            -- ----------------------------------------------------------------------

            BEGIN
                Execute Immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT ADD VIEW_ONLY_SECURITY_GROUP VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
            END;

            -- ----------------------------------------------------------------------
            -- This EXECUTE MUST be here to prevent this batch from running again
            -- ----------------------------------------------------------------------
            update_end_step(filename);
            commit;

        end;
    End If;
END;
/
Exit;