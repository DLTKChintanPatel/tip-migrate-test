/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5823
       desc: Add Query Builder items for CM module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currQFieldId int
DECLARE @currQbOrderId int
DECLARE @qOpId int
select @filename = 'm210924u'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
    SET @currQFieldId = 1252;
    SET @currQbOrderId = 1;
    SET @qOpId = 428;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'ALTERNATE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.ALTERNATE', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'AUTHOR', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_INSPECTOR', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CMNUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END; 


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 1, 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_STATUS', 'CM_INFO_GROUP', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'cmStatus', NULL, NULL);
    END;   


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 3, 'cmStatus', NULL, NULL);
    END;     

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_TYPE', 'CM_INFO_GROUP', 'cmType', 'CM_RECORD.CM_TYPE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'cmType', NULL, NULL);
    END; 


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 2, 'cmType', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'BUYER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_BUYER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;        

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CATEGORY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CATEGORY', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'caCategoryFindForm');
    END;        

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'COMMODITY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_COMMODITY', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;        

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CUSTOMER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CUSTOMER_NUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END; 


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 5, 'text', NULL, NULL);
    END;          

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CONTRACT', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_CONTRACT', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
    END;          

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_CREATED', 'CM_INFO_GROUP', 'date', 'CM_RECORD.CM_DATE_CREAT', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'date', NULL, NULL);
    END;            

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DRAWING_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_DRAW_NUM', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;   

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'END_USE_PART_MODEL_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_MODEL_NUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;             

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'MFG_PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.MFG_PART_NUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'MOISTURE_SENSITIVITY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_MSL_LEVEL', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PN', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
    END;    


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 7, 'textfind', NULL, 'partNumberFindForm');
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PART_CRITICALITY_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PART_CRITICALITY', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;              

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PLANNER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PLANNER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQbOrderId, 18, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;              

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PO_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PO', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
    END;               

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PO_LINE_NUMBER', 'CM_INFO_GROUP', 'number', 'CM_RECORD.CM_LN', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'number', NULL, NULL);
    END;               

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RELEASE_NUMBER', 'CM_INFO_GROUP', 'number', 'CM_RECORD.RELEASE_NUM', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'number', NULL, NULL);
    END;                

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PRODUCT_GROUP', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PRODUCT_GROUP', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
    END;                 


    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PRODUCT_SUB_GROUP', 'CM_INFO_GROUP', 'text', 'CM_RECORD.PRODUCT_SUBGROUP', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PRIORITY_RATING', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PRIORITY', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PROGRAM_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PROGRAMCODE', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'programFindForm');
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'PROJECT', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_PROJECT', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
    END;            

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RISK_ASSESSMENT_COMPLETED', 'CM_INFO_GROUP', 'tfOnly', 'CM_RECORD.RISK_COMPLETED', 'F');
    END;
    
    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'tfOnly');
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RISK_ASSESSMENT_COMPLETED_BY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.RISK_COMPLETED_BY', 'F');
    END;
    
    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', 'loginIdFindForm');
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RISK_ASSESSMENT_LEVEL', 'CM_INFO_GROUP', 'cmRiskLevel', 'CM_RECORD.RISK_ASSESSMENT_LEVEL', 'F');
    END;
    
    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'cmRiskLevel');
    END;                 

    
    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SALES_ORDER_LINE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SALES_ORDER_NUM', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SALES_ORDER_NUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SITE_CODE', 'CM_INFO_GROUP', 'text', 'CM_RECORD.SITE_CODE', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
    END;                 

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SUMMARY', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUMMARY', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;                

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SUPPLIER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUPPLIER', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 6, 'text', NULL, NULL);
    END;               

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'SUPPLIER_PART_NUMBER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_SUP_PN', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_INFO_GROUP', 'text', NULL, NULL);
    END;                

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'APPROVAL_STATUS', 'CM_APPR_GROUP', 'docApprStat', 'CM_APPR.APPROVAL_STATUS', 'T');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_APPR_GROUP', 'docApprStat', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'TRANSACTED_BY', 'CM_APPR_GROUP', 'text', 'CM_APPR.APPROVEDBY', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_APPR_GROUP', 'text', NULL, NULL);
    END;                

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'TRANSACTED_DATE', 'CM_APPR_GROUP', 'date', 'CM_APPR.DATETIME_APPR', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_APPR_GROUP', 'date', NULL, NULL);
    END;               

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_DOCUMENT_COMPLETED', 'CM_CLOSURE_GROUP', 'tfOnly', 'CM_RECORD.CM_DOCUMENT_COMPLETED', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_CLOSED', 'CM_CLOSURE_GROUP', 'date', 'CM_RECORD.PROCESS_DATE_CLS', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_CLOSURE_GROUP', 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'ACTION', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ACTION', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'ACTION_DUE_DATE', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_ACTION_DUE', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
    INSERT INTO Q_FIELD
    (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
    VALUES(@currQFieldId, 'ASSIGNED_TO', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ASSIGNED_TO', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'textfind', NULL, 'approvalFindForm');
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_COMPLETED', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_COMPLETED', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_EXTENDED', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_EXTENDED', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'TASK_CODE', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.TASK_CODE', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_TASK_PLAN_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;

    
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_DUE', 'CM_PROCESSING_GROUP', 'date', 'CM_RECORD.DUE_DATE', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'date');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 4, 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;
    



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CA_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CA_NUM', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CH_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CH_NUM', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CHANGE_CLASSIFICATION', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_CLASSIFICATION', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CHANGE_DISPOSITION', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_DISPOSITION', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CHANGE_EFFECTIVITY', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_EFFECTIVITY', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CHANGE_PRIORITY', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.CHANGE_PRIORITY', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DATE_NEXT_ESCALATION_DUE', 'CM_PROCESSING_GROUP', 'date', 'CM_TASK_PLAN.NEXT_ESC_DATE', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'date', NULL, NULL);
    END;


    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'DM_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.DM_NUM', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'LAST_ITEM_ESCALATION_DATE', 'CM_PROCESSING_GROUP', 'date', 'CM_TASK_PLAN.LAST_ESC_DATE', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'NC_NUMBER', 'CM_PROCESSING_GROUP', 'text', 'CM_RECORD.NC_NUM', 'T');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, @currQbOrderId, 'CM_PROCESSING_GROUP', 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    SET @currQbOrderId = @currQbOrderId + 1;


    -- Enter extra fields in Q_FIELD and Q_TYPE_QUICKFIELD

    
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'ASSIGNED_TO', 'CM_INFO_GROUP', 'text', 'CM_RECORD.CM_WHO_RESP', 'F');
    END;
    
    
    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 8, 'textfind', NULL, 'approvalFindForm');
    END;

                    
    SET @currQFieldId = @currQFieldId + 1;
    

    
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'OWNER', 'CM_INFO_GROUP', 'text', 'CM_RECORD.OWNER', 'F');
    END;
    
    
    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 9, 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'TASK_DATE_ACTION_DUE', 'CM_TASK_PLAN_GROUP', 'date', 'CM_TASK_PLAN.DATE_ACTION_DUE', 'F');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 10, 'date', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
    INSERT INTO Q_FIELD
    (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
    VALUES(@currQFieldId, 'TASK_ASSIGNED_TO', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ASSIGNED_TO', 'F');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 11, 'textfind', NULL, 'approvalFindForm');
    END;

    SET @currQFieldId = @currQFieldId + 1;
    



    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'TASK_ITEM', 'CM_TASK_PLAN_GROUP', 'text', 'CM_TASK_PLAN.ITEM', 'F');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 12, 'text', NULL, NULL);
    END;

    SET @currQFieldId = @currQFieldId + 1;
    
    


    -- Enter row in Q_JOIN table insertion --

    select @cnt = count(1) from q_join where join_table = 'CM_APPR' and q_type = 'CM' and join_level = 1;
    if @cnt < 1
    BEGIN
        Insert into Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
        values ('CM_APPR', 'CM', 'JOIN CM_APPR ON CM_APPR.CMSN = CM_RECORD.CMSN AND CM_APPR.BUSINESS_UNIT = CM_RECORD.BUSINESS_UNIT', 1);
    END;

    select @cnt = count(1) from q_join where join_table = 'CM_TASK_PLAN' and q_type = 'CM' and join_level = 1;
    if @cnt < 1
    BEGIN
        Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
        values ('CM_TASK_PLAN', 'CM', 'JOIN CM_TASK_PLAN ON CM_TASK_PLAN.CMSN = CM_RECORD.CMSN AND CM_TASK_PLAN.BUSINESS_UNIT = CM_RECORD.BUSINESS_UNIT',1);
    END;


    -- Q_OPERATION and Q_CHOICE table insertion --
    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
        (@qOpId, 'WHICH_IS_BLANK', 'cmStatus', '(col is null or col = '''')', 'text', 'F');
    End;

    SET @qOpId = @qOpId + 1;

    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
        (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmStatus', 'col in (snip)', 'choicemulti', 'T');
    End;


    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'NEW';
    if @cnt < 1
    BEGIN
        insert into Q_CHOICE(op_id, q_order, q_value, display_key) values (@qOpId, 1, 'NEW', 'NEW');
    End;


    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'WP';
    if @cnt < 1
    BEGIN
        insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'WP', 'WP');
    End;


    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'WA';
    if @cnt < 1
    BEGIN
        insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'WA', 'WA');
    End;


    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'WCL';
    if @cnt < 1
    BEGIN
        insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'WCL', 'WCL');
    End;


    select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'CLS';
    if @cnt < 1
    BEGIN
        insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 5, 'CLS', 'CLS');
    End;

    SET @qOpId = @qOpId + 1;


    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
        (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmType', 'col in (snip)', 'choicemulti', 'T');
    End;


    SET @qOpId = @qOpId + 1;


    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
        (@qOpId, 'WHICH_IS_BLANK', 'cmRiskLevel', '(col is null or col = '''')', 'text', 'F');
    End;


    SET @qOpId = @qOpId + 1;

    select @cnt = count(1) from q_operation where id = @qOpId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
        (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'cmRiskLevel', 'col in (snip)', 'choicemulti', 'T');
    End;


    SET @qOpId = @qOpId + 1;


    -- Q_OP_GROUP table insertion --

    select @cnt = count(1) from q_op_group where name = 'cmStatus';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmStatus', NULL);
    End; 

    select @cnt = count(1) from q_op_group where name = 'cmType';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmType', 'select type as "VAL" from cm_type where business_unit in ( :buList ) order by type_order, type');
    End;

    select @cnt = count(1) from q_op_group where name = 'cmRiskLevel';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('cmRiskLevel', 'select RISK_ASSESSMENT_LEVEL as "VAL" from G_RISK_ASSESSMENT_LEVEL where business_unit in ( :buList ) order by DISPLAY_ORDER, RISK_ASSESSMENT_LEVEL');
    End; 
     
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go