/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 04/07/2025
   versions: 10.19
   issue: 2293066
   desc: Increase the size of MANUFACTURER_SN table of the GT_MASTER, GT_MASTER_HIST, STG_GAGE_MASTER tables.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
	filename := 'o250407a';
	res := update_begin_step(filename, '10.19.1');
	IF res = 1 then
	BEGIN
		DBMS_OUTPUT.PUT_LINE(concat('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(concat('EXECUTE ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY MANUFACTURER_SN VARCHAR2(40)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER_HIST MODIFY MANUFACTURER_SN VARCHAR2(40)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE STG_GAGE_MASTER MODIFY MANUFACTURER_SN VARCHAR2(40)';
		EXCEPTION
			WHEN column_not_exists THEN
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