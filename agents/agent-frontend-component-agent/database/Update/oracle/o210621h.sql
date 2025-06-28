/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 06/21/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add query builder items for RSK module
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  currId NUMBER;
  qOpId NUMBER;
  qbOrder NUMBER;
BEGIN
  filename := 'o210621h';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  currId := 1175;

	  qOpId := 415;

      --qbOrder := 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ALTERNATE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.ALTERNATE', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 1, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --    qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ASSIGNED_TO', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_WHO_RESP', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 2, 'RSK_INFO_GROUP', 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 1, 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
     --   qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'AUTHOR', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_INSPECTOR', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 3, 'RSK_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        currId := currId + 1;
      --  qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'BUYER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_BUYER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 4, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
      --  qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'COMMODITY_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_COMMODITY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 5, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        --qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CONTRACT', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_CONTRACT', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 6, 'RSK_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        --qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CUSTOMER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.CUSTOMER_NUMBER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 7, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 2, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_CREATED', 'RSK_INFO_GROUP', 'date', 'RSK_RECORD.RSK_DATE_CREAT', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 8, 'RSK_INFO_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
    --    qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DRAWING_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_DRAW_NUM', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 9, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DRAWING_REVISION', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_DRAW_REV', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 10, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'END_USE_PART_MODEL_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_MODEL_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 11, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RSK_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSKNUMBER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 12, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 3, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
           VALUES(currId, 'RSK_STATUS', 'RSK_INFO_GROUP', 'rskStatus', 'RSK_RECORD.RSK_STATUS', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 13, 'RSK_INFO_GROUP', 'rskStatus', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 4, 'rskStatus', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
           VALUES(currId, 'RSK_TYPE', 'RSK_INFO_GROUP', 'rskType', 'RSK_RECORD.RSK_TYPE', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 14, 'RSK_INFO_GROUP', 'rskType', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 5, 'rskType', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'MFG_PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.MFG_PART_NUMBER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 15, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 6, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'MOISTURE_SENSITIVITY', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_MSL_LEVEL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 16, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
           VALUES(currId, 'PART_CRITICALITY_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PART_CRITICALITY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
           VALUES('RSK', currId, 17, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PN', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 18, 'RSK_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 7, 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PART_REVISION', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PN_REV', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 19, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PLANNER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PLANNER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 20, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PO_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PO', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 21, 'RSK_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PO_LINE_NUMBER', 'RSK_INFO_GROUP', 'number', 'RSK_RECORD.RSK_LN', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 22, 'RSK_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PO_RELEASE_NUMBER', 'RSK_INFO_GROUP', 'number', 'RSK_RECORD.RELEASE_NUM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 23, 'RSK_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRIORITY_RATING', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PRIORITY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 24, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRODUCT_GROUP', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PRODUCT_GROUP', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 25, 'RSK_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        currId := currId + 1;
   --     qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRODUCT_SUB_GROUP', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PRODUCT_SUBGROUP', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 26, 'RSK_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PROGRAM_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PROGRAMCODE', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 27, 'RSK_INFO_GROUP', 'textfind', NULL, 'programFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PROJECT', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PROJECT', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 28, 'RSK_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SALES_ORDER_LINE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 29, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
        -- qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SALES_ORDER_NUM', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SALES_ORDER_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 30, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
   --     qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SITE_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SITE_CODE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 31, 'RSK_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
  --      qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUMMARY', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUMMARY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 32, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
 --       qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUPPLIER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUPPLIER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 33, 'RSK_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
  --      qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUPPLIER_PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUP_PN', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 34, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_DUE', 'RSK_PROCESSING_GROUP', 'date', 'RSK_RECORD.DUE_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', currId, 35, 'RSK_PROCESSING_GROUP', 'date');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 8, 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SCHEDULE_STATUS', 'RSK_PROCESSING_GROUP', 'scheduleStatus', 'RSK_RECORD.SCHEDULE_STATUS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', currId, 36, 'RSK_PROCESSING_GROUP', 'scheduleStatus');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CATEGORY_CODE', 'RSK_PROCESSING_GROUP', 'rskCategory', 'RSK_RECORD.CATEGORY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', currId, 37, 'RSK_PROCESSING_GROUP', 'rskCategory');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 9, 'rskCategory', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'OWNER', 'RSK_PROCESSING_GROUP', 'text', 'RSK_RECORD.OWNER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 38, 'RSK_PROCESSING_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 10, 'textfind', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

                currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ACTION', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ACTION', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 39, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ACTION_DUE_DATE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_ACTION_DUE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 40, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;

        BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(currId, 'ASSIGNED_TO', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.FME_WHO_RESP', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 41, 'RSK_INFO_GROUP', 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;

        BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(currId, 'TASK_ASSIGNED_TO', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ASSIGNED_TO', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 42, 'RSK_TASK_GROUP', 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CA_NUMBER', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.CANUMBER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 43, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CA_REQUIRED', 'RSK_TASK_GROUP', 'tfOnly', 'RSK_TASK_PLAN.CA_REQUIRED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 44, 'RSK_TASK_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CAUSES', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.CAUSES', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 45, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'KLASS', 'RSK_TASK_GROUP', 'aToD', 'RSK_TASK_PLAN.CLASS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 46, 'RSK_TASK_GROUP', 'aToD', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_COMPLETED', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 47, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_EXTENDED', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_EXTENDED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 48, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_NEXT_ESCALATION_DUE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.NEXT_ESC_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 49, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DETECTION', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.DETECTION', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 50, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DETECTION_CONTROL', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.DETECTION_CONTROL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 51, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'EFFECTS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.EFFECTS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 52, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'FAILURE_MODE', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.FAILURE_MODE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 53, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'FUNCTIONS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.FUNCTIONS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 54, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ITEM', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ITEM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 55, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'LAST_LINE_ESCALATION_DATE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.LAST_ESC_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 56, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'LINE_NO', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.TASK_SEQUENCE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 57, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'OCCURRENCE', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.OCCURRENCE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 58, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
   --     qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ORIGINAL_RPN', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.RPN', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 59, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PREVENTION_CONTROL', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.PREVENTION_CONTROL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 60, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RE_EVAL_DETECTION', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_DETECTION', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 61, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RE_EVAL_OCCURRENCE', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_OCCURRENCE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 62, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RE_EVAL_RPN', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.RE_EVAL_RPN', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 63, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
  --      qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RE_EVAL_SEVERITY', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_SEVERITY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 64, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
        -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'REQUIREMENTS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.REQUIREMENTS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 65, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
 --       qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SEVERITY', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.SEVERITY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 66, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APPROVAL_STATUS', 'RSK_APPR_GROUP', 'docApprStat', 'RSK_APPR.APPROVAL_STATUS', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 67, 'RSK_APPR_GROUP', 'docApprStat', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
   --     qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TRANSACTED_BY', 'RSK_APPR_GROUP', 'text', 'RSK_APPR.APPROVEDBY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 68, 'RSK_APPR_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
  --      qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TRANSACTED_DATE', 'RSK_APPR_GROUP', 'date', 'RSK_APPR.DATETIME_APPR', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
    --    qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RSK_DOCUMENT_COMPLETED', 'RSK_CLOSURE_GROUP', 'tfOnly', 'RSK_RECORD.RSK_DOCUMENT_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 69, 'RSK_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;



        currId := currId + 1;
     --   qbOrder := qbOrder + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_CLOSED', 'RSK_CLOSURE_GROUP', 'date', 'RSK_RECORD.PROCESS_DATE_CLS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 70, 'RSK_CLOSURE_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
       -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TASK_DATE_ACTION_DUE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_ACTION_DUE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 11, 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currId := currId + 1;
       -- qbOrder := qbOrder + 1;

	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TASK_ITEM', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ITEM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', currId, 12, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        -- Enter row in Q_JOIN for joining RSK_APPR

        BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('RSK_APPR', 'RSK', 'JOIN RSK_APPR ON RSK_APPR.RSKSN = RSK_RECORD.RSKSN AND RSK_APPR.BUSINESS_UNIT = RSK_RECORD.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;

	  	-- Enter row in Q_JOIN for joining RSK_TASK_PLAN

        BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('RSK_TASK_PLAN', 'RSK', 'JOIN RSK_TASK_PLAN ON RSK_TASK_PLAN.RSKSN = RSK_RECORD.RSKSN AND RSK_TASK_PLAN.BUSINESS_UNIT = RSK_RECORD.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;


          -- Enter new operation rows in Q_OPERATION and enter choices in Q_CHOICE for rskStatus


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'rskStatus', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskStatus', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 1, 'NEW', 'NEW');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 2, 'WP', 'WP');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 3, 'WA', 'WA');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 4, 'WCL', 'WCL');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 5, 'CLS', 'CLS');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'oneToTen', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'oneToTen', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 1, '1', '1');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 2, '2', '2');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 3, '3', '3');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 4, '4', '4');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 5, '5', '5');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 6, '6', '6');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 7, '7', '7');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 8, '8', '8');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 9, '9', '9');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 10, '10', '10');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'aToD', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'aToD', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 1, 'A', 'A');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 2, 'B', 'B');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 3, 'C', 'C');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;



        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 4, 'D', 'D');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskType', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'rskCategory', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskCategory', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'productGroup', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'productGroup', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'WHICH_IS_BLANK', 'productSubgroup', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'productSubgroup', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

         qOpId := qOpId + 1;

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'scheduleStatus', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 1, 'Green', 'GREEN');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 2, 'Yellow', 'YELLOW');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 3, 'Red', 'RED');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (qOpId, 4, 'Suspended', 'SUSPENDED');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        -- Enter new op groups in Q_OP_GROUP

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskStatus', NULL);
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskType', 'select type as "VAL" from rsk_type where business_unit in ( :buList ) order by type_order, type');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskCategory', 'select CATEGORY as "VAL" from G_CATEGORY where business_unit in ( :buList ) and APPLIES_TO_RSK = ''T'' order by G_CATEGORY_PK');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('productGroup', 'select PRODUCT_GROUP as "VAL" from CH_PRODUCT_GROUP where business_unit in ( :buList ) order by PRODUCT_GROUP');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('productSubgroup', 'select PRODUCT_SUBGROUP as "VAL" from CH_PRODUCT_SUBGROUP where business_unit in ( :buList ) order by PRODUCT_SUBGROUP');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;
