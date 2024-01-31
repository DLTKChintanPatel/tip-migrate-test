/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 09/23/2020
   versions: 10.0.0.14
      issue: TWJ-1809
       desc: AAdd query builder items for APQ module
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  currId NUMBER;
  qOpId NUMBER;
BEGIN
  filename := 'o200923g';
  res := update_begin_step(filename, '10.0.0.15');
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
	  currId := 908;
      
	  qOpId := 329;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ALTERNATE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.ALTERNATE', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 1, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;  



        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APQ_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQNUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 2, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END; 

        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 1, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;       

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APQ_STATUS', 'APQ_INFO_GROUP', 'apqStatus', 'APQ_RECORD.APQ_STATUS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 3, 'APQ_INFO_GROUP', 'apqStatus', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;   

        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 3, 'apqStatus', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;     

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APQ_TYPE', 'APQ_INFO_GROUP', 'apqType', 'APQ_RECORD.APQ_TYPE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 4, 'APQ_INFO_GROUP', 'apqType', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END; 

        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 2, 'apqType', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;       

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'AUTHOR', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_INSPECTOR', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 5, 'APQ_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;       

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'BUYER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_BUYER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 6, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;        

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CATEGORY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.CATEGORY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 7, 'APQ_INFO_GROUP', 'textfind', NULL, 'caCategoryFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;        

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'COMMODITY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_COMMODITY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 8, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;        

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CUSTOMER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.CUSTOMER_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 9, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END; 

        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 5, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;          

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'CONTRACT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_CONTRACT', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 10, 'APQ_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;          

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_CREATED', 'APQ_INFO_GROUP', 'date', 'APQ_RECORD.APQ_DATE_CREAT', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 11, 'APQ_INFO_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;            

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DRAWING_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_DRAW_NUM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 12, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;             

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'END_USE_PART_MODEL_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_MODEL_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 13, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;             

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'MFG_PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.MFG_PART_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 14, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;             

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'MOISTURE_SENSITIVITY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_MSL_LEVEL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 15, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;              

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PN', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 16, 'APQ_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;    

        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 6, 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;            

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PART_CRITICALITY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PART_CRITICALITY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 17, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;              

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PLANNER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PLANNER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 18, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;              

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PO_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PO', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 19, 'APQ_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;               

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PO_LINE_NUMBER', 'APQ_INFO_GROUP', 'number', 'APQ_RECORD.APQ_LN', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 20, 'APQ_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;               

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RELEASE_NUMBER', 'APQ_INFO_GROUP', 'number', 'APQ_RECORD.RELEASE_NUM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 21, 'APQ_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRODUCT_GROUP', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PRODUCT_GROUP', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 22, 'APQ_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRODUCT_SUB_GROUP', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PRODUCT_SUBGROUP', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 23, 'APQ_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PRIORITY_RATING', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PRIORITY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 24, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PROGRAM_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROGRAMCODE', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 25, 'APQ_INFO_GROUP', 'textfind', NULL, 'programFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PROJECT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROJECT', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 26, 'APQ_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'PROJECT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROJECT', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 27, 'APQ_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RISK_ASSESSMENT_COMPLETED', 'APQ_INFO_GROUP', 'tfOnly', 'APQ_RECORD.RISK_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 28, 'APQ_INFO_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RISK_ASSESSMENT_COMPLETED_BY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.RISK_COMPLETED_BY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 29, 'APQ_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'RISK_ASSESSMENT_LEVEL', 'APQ_INFO_GROUP', 'apqRiskLevel', 'APQ_RECORD.RISK_ASSESSMENT_LEVEL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 30, 'APQ_INFO_GROUP', 'apqRiskLevel', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SALES_ORDER_LINE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 31, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SALES_ORDER_NUM', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SALES_ORDER_NUMBER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 32, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SITE_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SITE_CODE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 33, 'APQ_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUMMARY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUMMARY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 34, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUPPLIER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUPPLIER', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 35, 'APQ_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'SUPPLIER_PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUP_PN', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 36, 'APQ_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APPROVAL_STATUS', 'APQ_APPR_GROUP', 'docApprStat', 'APQ_APPR.APPROVAL_STATUS', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 37, 'APQ_APPR_GROUP', 'docApprStat', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TRANSACTED_BY', 'APQ_APPR_GROUP', 'text', 'APQ_APPR.APPROVEDBY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 38, 'APQ_APPR_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'TRANSACTED_DATE', 'APQ_APPR_GROUP', 'date', 'APQ_APPR.DATETIME_APPR', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 39, 'APQ_APPR_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;               

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'APQ_DOCUMENT_COMPLETED', 'APQ_CLOSURE_GROUP', 'tfOnly', 'APQ_RECORD.APQ_DOCUMENT_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 40, 'APQ_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                

        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_CLOSED', 'APQ_CLOSURE_GROUP', 'date', 'APQ_RECORD.PROCESS_DATE_CLS', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 41, 'APQ_CLOSURE_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;


        -- Enter 3 extra fields in Q_FIELD and Q_TYPE_QUICKFIELD               


        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'DATE_DUE', 'APQ_INFO_GROUP', 'date', 'APQ_RECORD.DUE_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 4, 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

                        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'ASSIGNED_TO', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_WHO_RESP', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 7, 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

                        

        currId := currId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currId, 'OWNER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.OWNER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('APQ', currId, 8, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
		

        -- Enter row in Q_JOIN for joining APQ_APPR 

        BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('APQ_APPR', 'APQ', 'JOIN APQ_APPR ON APQ_APPR.APQSN = APQ_RECORD.APQSN AND APQ_APPR.BUSINESS_UNIT = APQ_RECORD.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
		

          -- Enter new operation rows in Q_OPERATION and enter choices in Q_CHOICE for apqStatus

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'WHICH_IS_BLANK', 'apqStatus', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqStatus', 'col in (snip)', 'choicemulti', 'T');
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
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqType', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'WHICH_IS_BLANK', 'apqRiskLevel', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqRiskLevel', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

        -- Enter new op groups in Q_OP_GROUP

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqStatus', NULL);
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End; 

        
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqType', 'select type as "VAL" from apq_type where business_unit in ( :buList ) order by type_order, type');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End; 

        
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqRiskLevel', 'select RISK_ASSESSMENT_LEVEL as "VAL" from G_RISK_ASSESSMENT_LEVEL where business_unit in ( :buList ) order by DISPLAY_ORDER, RISK_ASSESSMENT_LEVEL');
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