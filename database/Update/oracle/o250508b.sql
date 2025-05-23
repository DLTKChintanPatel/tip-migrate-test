/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 05/08/2025
   version: 10.19.2
   issue:2368724
   desc: Add column SN_ASSET_CUSTOM_DATA_PK to GT_MASTER_USAGE table.       
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o250508b';
	res := update_begin_step(filename, '10.19.2');
	IF res = 1 then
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
            	EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER_USAGE ADD SN_ASSET_CUSTOM_DATA_PK number(10,0)';
            EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;

			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			 update_end_step(filename);
			 commit;
		END;
	END If;
END;
 /

 Exit;