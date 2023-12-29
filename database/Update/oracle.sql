/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/16/2019
   versions: 10.18
      issue: 2060855
       desc: Updating CONDITIONAL_FIELD table to add a new row, and update 2 existing rows
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'ongoing';
	res := update_begin_step(filename, '10.18');
	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			BEGIN
				UPDATE CONDITIONAL_FIELD
				SET DISPLAY_KEY='STAGING_LIFE_EXPIRATION_DATE'
				WHERE ID = 'matHandlingExpLifeDate' AND MODULE_TYPE = 'SN';
			END;
		
			BEGIN
				UPDATE CONDITIONAL_FIELD
				SET DISPLAY_KEY='MECHANICAL_LIFE_EXPIRATION_DATE'
				WHERE ID = 'roomTemperatureExpirationDate' AND MODULE_TYPE = 'SN';
			END;
			
			BEGIN
				INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
				VALUES ('handlingLifeExpirationDate', 'SN', 'HANDLING_LIFE_EXPIRATION_DATE', 18, 'tcmDate');
				EXCEPTION
					WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			--update_end_step(filename);
			--commit;
		END;
	END If;
END;
--/

--Exit;