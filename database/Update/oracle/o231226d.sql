/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/26/2023
   versions: 10.18
      issue: 1914392
       desc: increases OPERATION_REMARKS field size to nvarchar(MAX)/clob in STG_ROUTE_CODE STG_WORK_ORDER_OPERATION_STEPS table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o231226d';
	res := update_begin_step(filename, '10.18');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
            BEGIN
              Execute Immediate
                'alter table STG_WORK_ORDER_OPERATION_STEPS rename column OPERATION_REMARKS to oldOperation_REMARKS';
              EXCEPTION
                  WHEN column_not_exists THEN
                    NULL;
            END;


            BEGIN
              Execute Immediate
              'alter table STG_WORK_ORDER_OPERATION_STEPS add OPERATION_REMARKS clob';
            EXCEPTION
            WHEN column_exists THEN
              NULL;
            END;

            BEGIN
              Execute Immediate
                'update STG_WORK_ORDER_OPERATION_STEPS set OPERATION_REMARKS = oldOPERATION_REMARKS';
              EXCEPTION
                  WHEN column_not_exists THEN
                    NULL;
            END;

            BEGIN
                Execute Immediate 'alter table STG_WORK_ORDER_OPERATION_STEPS drop column oldOPERATION_REMARKS';
              EXCEPTION
                WHEN column_not_exists THEN
                  NULL;
            END;


            BEGIN
                Execute Immediate
                'alter table STG_ROUTE_CODE rename column OPERATION_REMARKS to oldOperation_REMARKS';
            EXCEPTION
                WHEN column_not_exists THEN
                  NULL;
            END;


            BEGIN
            Execute Immediate
                'alter table STG_ROUTE_CODE add OPERATION_REMARKS clob';
            EXCEPTION
                WHEN column_exists THEN
                  NULL;
            END;

            BEGIN 
              Execute Immediate
                'update STG_ROUTE_CODE set OPERATION_REMARKS = oldOPERATION_REMARKS';
              EXCEPTION
                WHEN column_not_exists THEN
                  NULL;
            END;

            BEGIN
            Execute Immediate 'alter table STG_ROUTE_CODE drop column oldOPERATION_REMARKS';
            EXCEPTION
                WHEN column_not_exists THEN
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