/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 12/26/2023
   versions: 10.18
      issue: 2016681
       desc: Add new columns in IM_MATERIAL_ALLOCATION table and add new query builder fields for View Allocation screen
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o231226b';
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
			EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD INV_ABBREV VARCHAR2(20)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD WAREHOUSE VARCHAR2(8)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD CUSTOMER_CODE VARCHAR2(20)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_TYPE VARCHAR2(1)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1417, 'INV_ABBREV', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.INV_ABBREV', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1417, 31, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1418, 'WAREHOUSE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.WAREHOUSE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1418, 32, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1419, 'CUSTOMER_CODE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.CUSTOMER_CODE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1419, 33, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1420, 'TRANSACTION_TYPE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1420, 34, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1421, 'REASON_CODE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.REASON_CODE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1421, 35, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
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
