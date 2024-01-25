/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-9446
       desc: 1. Add LL_HOST_LAST_MODIFIED_DATE column to STG_BOM_LOWER table
             2. Add LAST_MODIFIED_DATE column to SN_BOM_LOWER table
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o230522c';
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
			EXECUTE IMMEDIATE 'ALTER TABLE STG_BOM_LOWER ADD LL_HOST_LAST_MODIFIED_DATE date';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD LAST_MODIFIED_DATE date';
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
