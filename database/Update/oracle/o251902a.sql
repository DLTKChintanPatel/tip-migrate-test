/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 02/19/2025
    versions: 18.8.2
    issue: 2330311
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
	filename := 'o251902a';
	res := update_begin_step(filename, '18.8.2');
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