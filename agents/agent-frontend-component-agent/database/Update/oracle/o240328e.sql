/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/28/2024
   versions: 10.19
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
	already_not_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_not_null, -1442);

BEGIN
	filename := 'o240328e';
	res := update_begin_step(filename, '10.19');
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
				EXECUTE IMMEDIATE 'UPDATE STG_ROUTE_CODE SET OP_CONTROL_INSPECTION = ''F'' WHERE OP_CONTROL_INSPECTION IS NULL';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_INSPECTION NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
		  		WHEN already_not_null THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_MANUFACTURING DEFAULT ''F''';
				EXECUTE IMMEDIATE 'UPDATE STG_ROUTE_CODE SET OP_CONTROL_MANUFACTURING = ''F'' WHERE OP_CONTROL_MANUFACTURING IS NULL';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_MANUFACTURING NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
		  		WHEN already_not_null THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_OSP DEFAULT ''F''';
				EXECUTE IMMEDIATE 'UPDATE STG_ROUTE_CODE SET OP_CONTROL_OSP = ''F'' WHERE OP_CONTROL_OSP IS NULL';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY OP_CONTROL_OSP NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
		  		WHEN already_not_null THEN NULL;
			END;
		
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY STEP_ORDER_SUB DEFAULT 1';
				EXECUTE IMMEDIATE 'UPDATE STG_ROUTE_CODE SET STEP_ORDER_SUB = 1 WHERE STEP_ORDER_SUB IS NULL';
				Execute IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY STEP_ORDER_SUB NOT NULL';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
		  		WHEN already_not_null THEN NULL;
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