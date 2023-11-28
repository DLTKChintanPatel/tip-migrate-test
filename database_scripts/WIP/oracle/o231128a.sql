/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/31/2023
   versions: 10.18.1
      issue: 2016681
       desc: Add REMAINING_CONTAINER_QTY and REASON_FOR_ADJUSTMENT_MTSN in TCM Inventory, TCM Inventory Hist and TCM_TRANSACTION table.
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o231128a';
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
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD REMAINING_CONTAINER_QTY NUMBER(14, 4)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
			VALUES (1415, 'REMAINING_CONTAINER_QTY', 'TCM_INFO_GROUP', 'number', 'TCM_INVENTORY.REMAINING_CONTAINER_QTY', 'F');
			EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
        END;
		
		BEGIN
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 1416, 31, 'TCM_INFO_GROUP', NULL, NULL, NULL);
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD REASON_FOR_ADJUSTMENT_MTSN NUMBER(18, 0) DEFAULT 0';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD REASON_FOR_ADJUSTMENT_MTSN NUMBER(18, 0) DEFAULT 0' ;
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
