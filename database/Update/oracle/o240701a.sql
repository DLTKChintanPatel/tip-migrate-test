/*
    Dev_Sql Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/07/2023
   versions: 10.19
      issue: 2069300
       desc: Add DFLT_ITEM_TYPE column in the G_BUSINESS_UNIT_EXT table
*/

DECLARE
    filename VARCHAR(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o240701a';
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
            EXECUTE IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD DFLT_ITEM_TYPE VARCHAR2(1) DEFAULT ''E'' NOT NULL';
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