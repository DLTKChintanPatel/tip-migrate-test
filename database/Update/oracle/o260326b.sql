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
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o260326b';
    res := update_begin_step(filename, '10.20');
    if res = 1 then
        Begin
            dbms_output.put_line(concat('skipped ', filename));
            RETURN;
        End;
    Else
		Begin
			dbms_output.put_line(concat('execute ', filename));
			BEGIN
			  Execute Immediate
			  'ALTER TABLE DM_TYPE ADD INCLUDE_IN_DELA VARCHAR2(1) DEFAULT ''N'' NOT NULL'; 
			EXCEPTION
			WHEN column_exists THEN
			  NULL;
			END;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;
		End;
    End If;
END;
/

EXIT;