/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/19/2023
   versions: 10.0.0.17
      issue: TWJ-9534
       desc: Add PRINT_LABEL and LABEL_HEADER columns to G_UI_CUSTOM_RECORDS table
			 Add CAN_PRINT column to G_UI_RECORDS_TO_ELEMENTS table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o230519c';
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
			EXECUTE IMMEDIATE 'ALTER TABLE G_UI_CUSTOM_RECORDS ADD PRINT_LABEL VARCHAR2(1 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_UI_CUSTOM_RECORDS ADD LABEL_HEADER VARCHAR2(100 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD CAN_PRINT VARCHAR2(1 CHAR)';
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
