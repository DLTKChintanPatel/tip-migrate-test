/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/16/2019
   versions: 10.18
      issue: 2060852
       desc: Adding new columns in TCM_TRANSACTIONS and IM_MATERIAL_ALLOCATION tables
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	column_exists exception;
    pragma exception_init (column_exists, -01430);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o2301226a';
	res := update_begin_step(filename, '10.18');
	if res = 1 then
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	Else
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE TCM_TRANSACTION ADD (
					HANDLING_LIFE_MINUTES NUMBER(10,0),
					HANDLING_LIFE_EXPIRATION_DATE DATE
				)';
				EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;
			
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD (
					REMAINING_HANDLING_LIFE_MINUTES NUMBER(10,0),
					HANDLING_LIFE_MINUTES NUMBER(10,0),
					HANDLING_LIFE_EXPIRATION_DATE DATE
				)';
				EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;

			BEGIN
				Execute IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION MODIFY REMAINING_HANDLING_LIFE_MINUTES DEFAULT 0';
				EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			-- update_end_step(filename);
			commit;
		END;
	END If;
END;
--/
--
--Exit;