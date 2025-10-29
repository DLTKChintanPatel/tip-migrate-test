/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 09/29/2025
   versions: 10.19.6
   issue: TFS-2421205
   desc: Add EVAL_WO_COMP_FAIL_AS_EXCEPT column in SN_SETUP_EXT table
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o250929a';
    res := update_begin_step(filename, '10.19.6');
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
			  'ALTER TABLE SN_SETUP_EXT ADD EVAL_WO_COMP_FAIL_AS_EXCEPT VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL '; 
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

Exit;
