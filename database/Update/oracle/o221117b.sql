/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/17/2022
   versions: 10.0.0.17
      issue: TWJ-8212
       desc: Populate Total Run Hours column of G_WORK_ORDER_OPERATION_STEPS for older data.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o221117b';
	res := update_BEGIN_step(filename, '10.0.0.17');
	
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
			EXECUTE IMMEDIATE
                'MERGE INTO G_WORK_ORDER_OPERATION_STEPS
                    USING G_WORK_ORDERS
                    ON (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER
                        AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT
                        AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS > 0
                        AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS IN (''W'',''A''))
                    WHEN MATCHED THEN UPDATE
                        SET G_WORK_ORDER_OPERATION_STEPS.TOTAL_RUN_HOURS = (G_WORK_ORDERS.ORDER_QTY * G_WORK_ORDER_OPERATION_STEPS.OPERATION_HOURS)';
            EXCEPTION
                  WHEN column_not_exists THEN
                    NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_END_step(filename);
		COMMIT;

	END;
	
	END IF;
END;
/
EXIT;
