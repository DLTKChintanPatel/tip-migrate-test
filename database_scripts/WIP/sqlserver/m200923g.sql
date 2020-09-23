/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1809
       desc: Add query builder items for APQ module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
DECLARE @qOpId int
select @filename = 'm200923g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
        
        -- Entering 41 items in Q_FIELD and Q_TYPE_FIELDS and 5 fields in Q_TYPE_QUICKFIELD
        
        SET @currId = 908;

        SET @qOpId = 329;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ALTERNATE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.ALTERNATE', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 1, 'APQ_INFO_GROUP', 'text');
        END;  



        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQNUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 2, 'APQ_INFO_GROUP', 'text');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 1, 'text');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_STATUS', 'APQ_INFO_GROUP', 'apqStatus', 'APQ_RECORD.APQ_STATUS', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 3, 'APQ_INFO_GROUP', 'apqStatus');
        END;   

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 3, 'apqStatus');
        END;     

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_TYPE', 'APQ_INFO_GROUP', 'apqType', 'APQ_RECORD.APQ_TYPE', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 4, 'APQ_INFO_GROUP', 'apqType');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 2, 'apqType');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'AUTHOR', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_INSPECTOR', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 5, 'APQ_INFO_GROUP', 'textfind', 'loginIdFindForm');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'BUYER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_BUYER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 6, 'APQ_INFO_GROUP', 'text');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CATEGORY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.CATEGORY', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 7, 'APQ_INFO_GROUP', 'textfind', 'caCategoryFindForm');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'COMMODITY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_COMMODITY', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 8, 'APQ_INFO_GROUP', 'text');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CUSTOMER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.CUSTOMER_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 9, 'APQ_INFO_GROUP', 'text');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 5, 'text');
        END;          

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CONTRACT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_CONTRACT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 10, 'APQ_INFO_GROUP', 'textfind', 'contractFindForm');
        END;          

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CREATED', 'APQ_INFO_GROUP', 'date', 'APQ_RECORD.APQ_DATE_CREAT', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 11, 'APQ_INFO_GROUP', 'date');
        END;            

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_DRAW_NUM', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 12, 'APQ_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'END_USE_PART_MODEL_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_MODEL_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 13, 'APQ_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MFG_PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.MFG_PART_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 14, 'APQ_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MOISTURE_SENSITIVITY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_MSL_LEVEL', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 15, 'APQ_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PN', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 16, 'APQ_INFO_GROUP', 'textfind', 'partNumberFindForm');
        END;    

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 6, 'textfind', 'partNumberFindForm');
        END;            

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_CRITICALITY_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PART_CRITICALITY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 17, 'APQ_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PLANNER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PLANNER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 18, 'APQ_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PO', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 19, 'APQ_INFO_GROUP', 'textfind', 'poNumberFindForm');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_LINE_NUMBER', 'APQ_INFO_GROUP', 'number', 'APQ_RECORD.APQ_LN', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 20, 'APQ_INFO_GROUP', 'number');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RELEASE_NUMBER', 'APQ_INFO_GROUP', 'number', 'APQ_RECORD.RELEASE_NUM', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 21, 'APQ_INFO_GROUP', 'number');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_GROUP', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PRODUCT_GROUP', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 22, 'APQ_INFO_GROUP', 'textfind', 'productGroupFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_SUB_GROUP', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.PRODUCT_SUBGROUP', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 23, 'APQ_INFO_GROUP', 'textfind', 'productSubGroupFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRIORITY_RATING', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PRIORITY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 24, 'APQ_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROGRAM_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROGRAMCODE', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 25, 'APQ_INFO_GROUP', 'textfind', 'programFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROJECT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROJECT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 26, 'APQ_INFO_GROUP', 'textfind', 'projectFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROJECT', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_PROJECT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 27, 'APQ_INFO_GROUP', 'textfind', 'projectFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RISK_ASSESSMENT_COMPLETED', 'APQ_INFO_GROUP', 'tfOnly', 'APQ_RECORD.RISK_COMPLETED', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 28, 'APQ_INFO_GROUP', 'tfOnly');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RISK_ASSESSMENT_COMPLETED_BY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.RISK_COMPLETED_BY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 29, 'APQ_INFO_GROUP', 'textfind', 'loginIdFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RISK_ASSESSMENT_LEVEL', 'APQ_INFO_GROUP', 'apqRiskLevel', 'APQ_RECORD.RISK_ASSESSMENT_LEVEL', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 30, 'APQ_INFO_GROUP', 'apqRiskLevel');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_LINE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 31, 'APQ_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_NUM', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SALES_ORDER_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 32, 'APQ_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SITE_CODE', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.SITE_CODE', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 33, 'APQ_INFO_GROUP', 'textfind', 'siteCodeFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUMMARY', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUMMARY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 34, 'APQ_INFO_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUPPLIER', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 35, 'APQ_INFO_GROUP', 'textfind', 'supplierFindForm');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_PART_NUMBER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_SUP_PN', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 36, 'APQ_INFO_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APPROVAL_STATUS', 'APQ_APPR_GROUP', 'docApprStat', 'APQ_APPR.APPROVAL_STATUS', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 37, 'APQ_APPR_GROUP', 'docApprStat');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_BY', 'APQ_APPR_GROUP', 'text', 'APQ_APPR.APPROVEDBY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 38, 'APQ_APPR_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_DATE', 'APQ_APPR_GROUP', 'date', 'APQ_APPR.DATETIME_APPR', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 39, 'APQ_APPR_GROUP', 'text');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APQ_DOCUMENT_COMPLETED', 'APQ_CLOSURE_GROUP', 'tfOnly', 'APQ_RECORD.APQ_DOCUMENT_COMPLETED', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 40, 'APQ_CLOSURE_GROUP', 'tfOnly');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CLOSED', 'APQ_CLOSURE_GROUP', 'date', 'APQ_RECORD.PROCESS_DATE_CLS', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 41, 'APQ_CLOSURE_GROUP', 'date');
        END;


        -- Enter 3 extra fields in Q_FIELD and Q_TYPE_QUICKFIELD               


        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_DUE', 'APQ_INFO_GROUP', 'date', 'APQ_RECORD.DUE_DATE', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 4, 'date');
        END;

                        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.APQ_WHO_RESP', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('APQ', @currId, 7, 'textfind', 'approvalFindForm');
        END;

                        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OWNER', 'APQ_INFO_GROUP', 'text', 'APQ_RECORD.OWNER', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'APQ' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('APQ', @currId, 8, 'text');
        END;


        -- Enter row in Q_JOIN for joining APQ_APPR 
        
        select @cnt = count(1) from q_join where join_table = 'APQ_APPR' and q_type = 'APQ' and join_level = 1;
        if @cnt < 1
        BEGIN
        insert into q_join (join_table, q_type, join_level, join_text) values 
            ('APQ_APPR', 'APQ', 1, 'JOIN APQ_APPR ON APQ_APPR.APQSN = APQ_RECORD.APQSN AND APQ_APPR.BUSINESS_UNIT = APQ_RECORD.BUSINESS_UNIT');
        End;

        -- Enter new operation rows in Q_OPERATION and enter choices in Q_CHOICE for apqStatus

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'WHICH_IS_BLANK', 'apqStatus', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqStatus', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = 'NEW';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'NEW', 'NEW');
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
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqType', 'col in (snip)', 'choicemulti', 'T');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'WHICH_IS_BLANK', 'apqRiskLevel', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'apqRiskLevel', 'col in (snip)', 'choicemulti', 'T');
        End;


        -- Enter new op groups in Q_OP_GROUP

        select @cnt = count(1) from q_op_group where name = 'apqStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqStatus', NULL);
        End; 

        
        select @cnt = count(1) from q_op_group where name = 'apqType';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqType', 'select type as "VAL" from apq_type where business_unit in ( :buList ) order by type_order, type');
        End; 

        
        select @cnt = count(1) from q_op_group where name = 'apqRiskLevel';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('apqRiskLevel', 'select RISK_ASSESSMENT_LEVEL as "VAL" from G_RISK_ASSESSMENT_LEVEL where business_unit in ( :buList ) order by DISPLAY_ORDER, RISK_ASSESSMENT_LEVEL');
        End; 
     
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go