/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/28/2024
   versions: 10.19.1
      issue: 2069420
       desc: Setting default value and NOT NULL to following columns of STG_ROUTE_CODE
       			OP_CONTROL_INSPECTION
       			OP_CONTROL_MANUFACTURING
       			OP_CONTROL_OSP
       			STEP_ORDER_SUB
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240328e';
	res := update_begin_step(filename, '10.19.1');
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
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_INSPECTION DEFAULT ''F''';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_INSPECTION NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_MANUFACTURING DEFAULT ''F''';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_MANUFACTURING NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_OSP DEFAULT ''F''';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_OSP NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY STEP_ORDER_SUB DEFAULT 1';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY STEP_ORDER_SUB NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
--			update_end_step(filename);
--			commit;
		END;
	END If;
END;
--/

--Exit;