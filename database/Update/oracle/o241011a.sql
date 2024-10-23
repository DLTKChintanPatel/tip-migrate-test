/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/11/2024
   versions: 10.19
      issue: 2240130
       desc: Add the DOC_REVISION column to the IM_CUSTOM_DATA table.
*/

DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o241011a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE IM_CUSTOM_DATA ADD DOC_REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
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