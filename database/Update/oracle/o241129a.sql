/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 11/29/2024
    versions: 10.19
    issue: 2273495
    desc: rename IS_SERIALIZED column of STG_RECEIVER table to IS_SERIAL_CONTROLLED
*/

DECLARE
	filename VARCHAR(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	duplicate_column_name EXCEPTION;
	PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);

BEGIN
	filename := 'o241129a';
	res := update_begin_step(filename, '10.19');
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
			
			SELECT COUNT(*) INTO res FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'STG_RECEIVER' AND COLUMN_NAME = 'IS_SERIALIZED';
			IF res > 0 THEN
				SELECT COUNT(*) INTO res FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'STG_RECEIVER' AND COLUMN_NAME = 'IS_SERIAL_CONTROLLED';
				IF res > 0 THEN
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER DROP COLUMN IS_SERIALIZED';
				END;
				ELSE
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER RENAME COLUMN IS_SERIALIZED TO IS_SERIAL_CONTROLLED';
					EXCEPTION
					WHEN column_not_exists THEN
						NULL;
					WHEN duplicate_column_name THEN
						NULL;
				END;
				END IF;
			END IF;
			
			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER RENAME COLUMN IS_SERIALIZED TO IS_SERIAL_CONTROLLED';
				EXCEPTION
				WHEN column_not_exists THEN
				  NULL;
				WHEN duplicate_column_name THEN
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