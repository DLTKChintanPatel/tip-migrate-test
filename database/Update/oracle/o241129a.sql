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
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240329d';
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
			EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER RENAME COLUMN IS_SERIALIZED TO IS_SERIAL_CONTROLLED';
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