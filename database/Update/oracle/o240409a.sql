/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/09/2024
   versions: 10.18.1
      issue: 2109673
       desc: Setting MODULE_CODE size to 10 characters for DM_WHERE_USED table
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	object_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
	column_list_indexed EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
	duplicate_keys_found EXCEPTION;
	PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);

BEGIN
	filename := 'o240409a';
	res := update_begin_step(filename, '10.18.1');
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
		
			-- MODULE_CODE column is in an index in DM_WHERE_USED. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
			BEGIN
		    	EXECUTE IMMEDIATE 'DROP INDEX DM_WHERE_USED001';
			EXCEPTION
				WHEN object_not_exists THEN NULL;
			END;
			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED MODIFY MODULE_CODE VARCHAR2(10)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
        	BEGIN
            	EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX DM_WHERE_USED001 ON DM_WHERE_USED (AT_SN, MODULE_CODE, BUSINESS_UNIT)';
        	EXCEPTION
				WHEN object_exists THEN NULL;
				WHEN column_list_indexed THEN NULL;
				WHEN duplicate_keys_found THEN
					RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. DM_WHERE_USED table has multiple records for AT_SN, MODULE_CODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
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