/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 02/16/2024
   versions: 10.18
      issue: 2085370
       desc: Change DATE_MODIFIED column's data type to TIMESTAMP in the IM_MATERIAL_ALLOCATION table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o240216a';
	res := update_begin_step(filename, '10.18');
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
			EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION MODIFY DATE_MODIFIED TIMESTAMP';
			EXCEPTION
				WHEN column_not_exists THEN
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
