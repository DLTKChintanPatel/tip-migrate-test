/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 12/26/2023
   versions: 10.18
      issue: 2016681
       desc: Add REMAINING_CONTAINER_QTY and REASON_FOR_ADJUSTMENT_MTSN in TCM Inventory, TCM Inventory Hist and TCM_TRANSACTION table.
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o231226a';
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
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD REMAINING_CONTAINER_QTY NUMBER(14, 4)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_HIST ADD REMAINING_CONTAINER_QTY NUMBER(14, 4)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;


		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD REASON_FOR_ADJUSTMENT VARCHAR2(200)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_HIST ADD REASON_FOR_ADJUSTMENT VARCHAR2(200)' ;
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE TCM_TRANSACTION ADD REMAINING_CONTAINER_QTY NUMBER(14, 4)';
            EXCEPTION
                WHEN column_exists THEN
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
