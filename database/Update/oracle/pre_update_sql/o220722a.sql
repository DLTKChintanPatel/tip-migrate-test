/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 07/22/2022
   versions: 10.0.0.17
      issue: TWJ-7999
       desc: Add AGENT_SERVER to G_BUSINESS_UNIT_EXT
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o220722a';
	res := update_begin_step(filename, '10.0.0.17');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD AGENT_SERVER VARCHAR2(64 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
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
EXIT;
