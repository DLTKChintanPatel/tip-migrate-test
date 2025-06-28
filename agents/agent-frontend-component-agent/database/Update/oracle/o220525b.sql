/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/25/2022
   versions: 10.0.0.17
      issue: TWJ-8030
       desc: Add TRANSACTION_SN to IM_MATERIAL_ALLOCATION table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o220525b';
	res := update_BEGIN_step(filename, '10.0.0.17');
	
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
			EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_SN NUMBER(10,0)';
			EXCEPTION
				WHEN column_exists THEN NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_END_step(filename);
		COMMIT;

	END;
	
	END IF;
END;
/
EXIT;
