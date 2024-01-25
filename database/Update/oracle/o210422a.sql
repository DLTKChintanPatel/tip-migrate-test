/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 04/22/2021
   versions: 10.0.0.16
   issue: TWJ-4937
   desc: Add INCLUDE_TRAVELER_IN_GENEALOGY column in SN_SETUP_EXT table as a genealogy report parameter
*/
set serveroutput on;

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o210422a';
    res := update_begin_step(filename, '10.0.0.16');
    if res = 1 then
        Begin
            dbms_output.put_line(concat('skipped ', filename));
            RETURN;
        End;
    Else
        BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_SETUP_EXT ADD INCLUDE_TRAVELER_IN_GENEALOGY VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL '; 
		EXCEPTION
		WHEN column_exists THEN
		  NULL;
		END;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;
       
    End If;
END;
/

Exit;
