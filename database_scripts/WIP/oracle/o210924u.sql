/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5823
       desc: Add Query Builder items for CM module
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  currQFieldId NUMBER;
  currQbOrderId NUMBER;
  qOpId NUMBER;
BEGIN
  filename := 'o210924u';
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
	  currQFieldId := 1252;
      currQbOrderId := 1;
	  qOpId := 428;

        
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'ALTERNATE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.ALTERNATE', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'AUTHOR', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_INSPECTOR', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CMNUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 1, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_STATUS', 'CM_INFO_GROUP', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'cmStatus', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;   


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 3, 'cmStatus', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;     

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_TYPE', 'CM_INFO_GROUP', 'cmType', 'CM_RECORD.CM_TYPE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'cmType', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 2, 'cmType', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'BUYER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_BUYER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;        

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CATEGORY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CATEGORY', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'caCategoryFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;        

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'COMMODITY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_COMMODITY', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;        

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CUSTOMER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CUSTOMER_NUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 5, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;          

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CONTRACT', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_CONTRACT', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;          

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_CREATED', 'CM_INFO_GROUP', 'date', 'CM_RECORD.CM_DATE_CREAT', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;            

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DRAWING_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_DRAW_NUM', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;   

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'END_USE_PART_MODEL_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_MODEL_NUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;             

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'MFG_PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.MFG_PART_NUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'MOISTURE_SENSITIVITY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_MSL_LEVEL', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PN', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;    


        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 7, 'textfind', NULL, 'partNumberFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PART_CRITICALITY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PART_CRITICALITY', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;              

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PLANNER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PLANNER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQbOrderId, 18, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;              

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PO_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PO', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;               

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PO_LINE_NUMBER', 'CM_INFO_GROUP', 'number', 'CM_RECORD.CM_LN', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;               

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'RELEASE_NUMBER', 'CM_INFO_GROUP', 'number', 'CM_RECORD.RELEASE_NUM', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'number', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PRODUCT_GROUP', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PRODUCT_GROUP', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 


        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PRODUCT_SUB_GROUP', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PRODUCT_SUBGROUP', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PRIORITY_RATING', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PRIORITY', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PROGRAM_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PROGRAMCODE', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'programFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'PROJECT', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PROJECT', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;            

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'RISK_ASSESSMENT_COMPLETED', 'CM_INFO_GROUP', 'tfOnly', 'CM_RECORD.RISK_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 


        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'RISK_ASSESSMENT_COMPLETED_BY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.RISK_COMPLETED_BY', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 


        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'RISK_ASSESSMENT_LEVEL', 'CM_INFO_GROUP', 'cmRiskLevel', 'CM_RECORD.RISK_ASSESSMENT_LEVEL', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'cmRiskLevel', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;                 

        
        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SALES_ORDER_LINE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SALES_ORDER_NUM', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SALES_ORDER_NUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SITE_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SITE_CODE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SUMMARY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUMMARY', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SUPPLIER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUPPLIER', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 6, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;               

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'SUPPLIER_PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUP_PN', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'APPROVAL_STATUS', 'CM_APPR_GROUP', 'docApprStat', 'CM_APPR.APPROVAL_STATUS', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_APPR_GROUP', 'docApprStat', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'TRANSACTED_BY', 'CM_APPR_GROUP', 'text', 'CM_APPR.APPROVEDBY', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_APPR_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;                

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'TRANSACTED_DATE', 'CM_APPR_GROUP', 'date', 'CM_APPR.DATETIME_APPR', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_APPR_GROUP', 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;               

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_DOCUMENT_COMPLETED', 'CM_CLOSURE_GROUP', 'tfOnly', 'CM_RECORD.CM_DOCUMENT_COMPLETED', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_CLOSED', 'CM_CLOSURE_GROUP', 'date', 'CM_RECORD.PROCESS_DATE_CLS', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_CLOSURE_GROUP', 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'ACTION', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ACTION', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'ACTION_DUE_DATE', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_ACTION_DUE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(currQFieldId, 'ASSIGNED_TO', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ASSIGNED_TO', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_COMPLETED', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_COMPLETED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_EXTENDED', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_EXTENDED', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'TASK_CODE', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.TASK_CODE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_TASK_PLAN_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_DUE', 'CM_PROCESSING_GROUP', 'date', 'CM_RECORD.DUE_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'date');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 4, 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CA_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CA_NUM', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CH_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CH_NUM', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CHANGE_CLASSIFICATION', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_CLASSIFICATION', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CHANGE_DISPOSITION', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_DISPOSITION', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CHANGE_EFFECTIVITY', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_EFFECTIVITY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CHANGE_PRIORITY', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_PRIORITY', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_NEXT_ESCALATION_DUE', 'CM_PROCESSING_GROUP', 'date', 'CM_TASK_PLAN.NEXT_ESC_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DM_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.DM_NUM', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'LAST_ITEM_ESCALATION_DATE', 'CM_PROCESSING_GROUP', 'date', 'CM_TASK_PLAN.LAST_ESC_DATE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'NC_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.NC_NUM', 'T');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;



         -- Enter extra fields in Q_FIELD and Q_TYPE_QUICKFIELD

        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'ASSIGNED_TO', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_WHO_RESP', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 8, 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

                        
        currQFieldId := currQFieldId + 1;


        
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'OWNER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.OWNER', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;
        
        
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 9, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'TASK_DATE_ACTION_DUE', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_ACTION_DUE', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 10, 'date', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;


        BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(currQFieldId, 'TASK_ASSIGNED_TO', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ASSIGNED_TO', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 11, 'textfind', NULL, 'approvalFindForm');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;



        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'TASK_ITEM', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ITEM', 'F');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', currQFieldId, 12, 'text', NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
        END;

        currQFieldId := currQFieldId + 1;
        


        -- Enter row in Q_JOIN table insertion --

        BEGIN
            Insert into Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            values ('CM_APPR', 'CM', 'JOIN CM_APPR ON CM_APPR.CMSN = CM_RECORD.CMSN AND CM_APPR.BUSINESS_UNIT = CM_RECORD.BUSINESS_UNIT', 1);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;

        BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('CM_TASK_PLAN', 'CM', 'JOIN CM_TASK_PLAN ON CM_TASK_PLAN.CMSN = CM_RECORD.CMSN AND CM_TASK_PLAN.BUSINESS_UNIT = CM_RECORD.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;


        -- Q_OPERATION and Q_CHOICE table insertion --

        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'WHICH_IS_BLANK', 'cmStatus', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        End;

        qOpId := qOpId + 1;


        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmStatus', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        End;


        BEGIN
            insert into Q_CHOICE(op_id, q_order, q_value, display_key) values (qOpId, 1, 'NEW', 'NEW');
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
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmType', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        End;
        
        qOpId := qOpId + 1;

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'WHICH_IS_BLANK', 'cmRiskLevel', '(col is null or col = '''')', 'text', 'F');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;

        
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmRiskLevel', 'col in (snip)', 'choicemulti', 'T');
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;


        qOpId := qOpId + 1;


        -- Q_OP_GROUP table insertion --

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmStatus', NULL);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        End; 


        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmType', 'select type as "VAL" from cm_type where business_unit in ( :buList ) order by type_order, type');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        End;

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmRiskLevel', 'select RISK_ASSESSMENT_LEVEL as "VAL" from G_RISK_ASSESSMENT_LEVEL where business_unit in ( :buList ) order by DISPLAY_ORDER, RISK_ASSESSMENT_LEVEL');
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