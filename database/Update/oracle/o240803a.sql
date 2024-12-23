/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/03/2024
   versions: 10.18.4
      issue: 2148692
       desc: Add ORIGINATING_BUSINESS_UNIT column in the DM_WHERE_USED table.
*/

DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o240803a';
	res := update_begin_step(filename, '10.18.4');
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
            EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD ORIGINATING_BUSINESS_UNIT VARCHAR2(3)';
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