/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/09/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add query builder items for FME module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
DECLARE @qOpId int
select @filename = 'fme_qbuild'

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
        
        -- Entering 41 items in Q_FIELD and Q_TYPE_FIELDS and 5 fields in Q_TYPE_QUICKFIELD
        
        SET @currId = 908;

        SET @qOpId = 329;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ALTERNATE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.ALTERNATE', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 1, 'FME_INFO_GROUP', 'text');
        END;  



        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FMENUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 2, 'FME_INFO_GROUP', 'text');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 1, 'text');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_STATUS', 'FME_INFO_GROUP', 'fmeStatus', 'FME_RECORD.FME_STATUS', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 3, 'FME_INFO_GROUP', 'fmeStatus');
        END;   

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 3, 'fmeStatus');
        END;     

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_TYPE', 'FME_INFO_GROUP', 'fmeType', 'FME_RECORD.FME_TYPE', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 4, 'FME_INFO_GROUP', 'fmeType');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 2, 'fmeType');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'AUTHOR', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_INSPECTOR', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 5, 'FME_INFO_GROUP', 'textfind', 'loginIdFindForm');
        END;       

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'BUYER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_BUYER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 6, 'FME_INFO_GROUP', 'text');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CATEGORY_CODE', 'FME_INFO_GROUP', 'fmeType', 'FME_RECORD.CATEGORY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 7, 'FME_INFO_GROUP', 'fmeCategory');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'COMMODITY_CODE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_COMMODITY', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 8, 'FME_INFO_GROUP', 'text');
        END;        

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CUSTOMER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.CUSTOMER_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 9, 'FME_INFO_GROUP', 'text');
        END; 

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 5, 'text');
        END;          

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CONTRACT', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_CONTRACT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 10, 'FME_INFO_GROUP', 'textfind', 'contractFindForm');
        END;          

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CREATED', 'FME_INFO_GROUP', 'date', 'FME_RECORD.FME_DATE_CREAT', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 11, 'FME_INFO_GROUP', 'date');
        END;            

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_DRAW_NUM', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 12, 'FME_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'END_USE_PART_MODEL_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_MODEL_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 13, 'FME_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MFG_PART_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.MFG_PART_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 14, 'FME_INFO_GROUP', 'text');
        END;             

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MOISTURE_SENSITIVITY', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_MSL_LEVEL', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 15, 'FME_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PN', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 16, 'FME_INFO_GROUP', 'textfind', 'partNumberFindForm');
        END;    

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 6, 'textfind', 'partNumberFindForm');
        END;            

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_CRITICALITY_CODE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PART_CRITICALITY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 17, 'FME_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PLANNER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.PLANNER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 18, 'FME_INFO_GROUP', 'text');
        END;              

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PO', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 19, 'FME_INFO_GROUP', 'textfind', 'poNumberFindForm');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_LINE_NUMBER', 'FME_INFO_GROUP', 'number', 'FME_RECORD.FME_LN', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 20, 'FME_INFO_GROUP', 'number');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RELEASE_NUMBER', 'FME_INFO_GROUP', 'number', 'FME_RECORD.RELEASE_NUM', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 21, 'FME_INFO_GROUP', 'number');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_GROUP', 'FME_INFO_GROUP', 'productGroup', 'FME_RECORD.PRODUCT_GROUP', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 22, 'FME_INFO_GROUP', 'productGroup');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_SUB_GROUP', 'FME_INFO_GROUP', 'productSubgroup', 'FME_RECORD.PRODUCT_SUBGROUP', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 23, 'FME_INFO_GROUP', 'productSubgroup');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRIORITY_RATING', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PRIORITY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 24, 'FME_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROGRAM_CODE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PROGRAMCODE', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 25, 'FME_INFO_GROUP', 'textfind', 'programFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROJECT', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PROJECT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 26, 'FME_INFO_GROUP', 'textfind', 'projectFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROJECT', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PROJECT', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 27, 'FME_INFO_GROUP', 'textfind', 'projectFindForm');
        END;                 

        

--         SET @currId = @currId + 1;
--
--         select @cnt = count(1) from q_field where id = @currId;
--         if @cnt < 1
-- 	  	BEGIN
--             INSERT INTO Q_FIELD
--             (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
--             VALUES(@currId, 'RISK_ASSESSMENT_COMPLETED', 'FME_INFO_GROUP', 'tfOnly', 'FME_RECORD.RISK_COMPLETED', 'F');
--         END;
--
--         select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_TYPE_FIELDS
--             (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
--             VALUES('FME', @currId, 28, 'FME_INFO_GROUP', 'tfOnly');
--         END;
--
--
--
--         SET @currId = @currId + 1;
--
--         select @cnt = count(1) from q_field where id = @currId;
--         if @cnt < 1
-- 	  	BEGIN
--             INSERT INTO Q_FIELD
--             (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
--             VALUES(@currId, 'RISK_ASSESSMENT_COMPLETED_BY', 'FME_INFO_GROUP', 'text', 'FME_RECORD.RISK_COMPLETED_BY', 'F');
--         END;
--
--         select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_TYPE_FIELDS
--             (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
--             VALUES('FME', @currId, 29, 'FME_INFO_GROUP', 'textfind', 'loginIdFindForm');
--         END;

        

--         SET @currId = @currId + 1;
--
--         select @cnt = count(1) from q_field where id = @currId;
--         if @cnt < 1
-- 	  	BEGIN
--             INSERT INTO Q_FIELD
--             (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
--             VALUES(@currId, 'RISK_ASSESSMENT_LEVEL', 'FME_INFO_GROUP', 'fmeRiskLevel', 'FME_RECORD.RISK_ASSESSMENT_LEVEL', 'F');
--         END;
--
--         select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_TYPE_FIELDS
--             (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
--             VALUES('FME', @currId, 30, 'FME_INFO_GROUP', 'fmeRiskLevel');
--         END;

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_LINE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 31, 'FME_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_NUM', 'FME_INFO_GROUP', 'text', 'FME_RECORD.SALES_ORDER_NUMBER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 32, 'FME_INFO_GROUP', 'text');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SITE_CODE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.SITE_CODE', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 33, 'FME_INFO_GROUP', 'textfind', 'siteCodeFindForm');
        END;                 

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUMMARY', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUMMARY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 34, 'FME_INFO_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUPPLIER', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 35, 'FME_INFO_GROUP', 'textfind', 'supplierFindForm');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_PART_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUP_PN', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 36, 'FME_INFO_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APPROVAL_STATUS', 'FME_APPR_GROUP', 'docApprStat', 'FME_APPR.APPROVAL_STATUS', 'T');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 37, 'FME_APPR_GROUP', 'docApprStat');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_BY', 'FME_APPR_GROUP', 'text', 'FME_APPR.APPROVEDBY', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 38, 'FME_APPR_GROUP', 'text');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_DATE', 'FME_APPR_GROUP', 'date', 'FME_APPR.DATETIME_APPR', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 39, 'FME_APPR_GROUP', 'text');
        END;               

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FMEA_DOCUMENT_COMPLETED', 'FME_CLOSURE_GROUP', 'tfOnly', 'FME_RECORD.FME_DOCUMENT_COMPLETED', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 40, 'FME_CLOSURE_GROUP', 'tfOnly');
        END;                

        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CLOSED', 'FME_CLOSURE_GROUP', 'date', 'FME_RECORD.PROCESS_DATE_CLS', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 41, 'FME_CLOSURE_GROUP', 'date');
        END;
        
        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ITEM', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.ITEM', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 42, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FUNCTIONS', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.FUNCTIONS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 43, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'REQUIREMENTS', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.REQUIREMENTS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 44, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FAILURE_MODE', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.FAILURE_MODE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 45, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'EFFECTS', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.EFFECTS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 46, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'EFFECTS', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 47, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'KLASS', 'FME_TASK_GROUP', 'aToD', 'FME_TASK_PLAN.CLASS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 48, 'FME_TASK_GROUP', 'aToD', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CAUSES', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.CAUSES', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 49, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PREVENTION_CONTROL', 'FME_TASK_CONTROL_GROUP', 'text', 'FME_TASK_PLAN.PREVENTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 50, 'FME_TASK_CONTROL_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OCCURRENCE', 'FME_TASK_CONTROL_GROUP', 'oneToTen', 'FME_TASK_PLAN.OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 51, 'FME_TASK_CONTROL_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION_CONTROL', 'FME_TASK_CONTROL_GROUP', 'text', 'FME_TASK_PLAN.DETECTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 52, 'FME_TASK_CONTROL_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION', 'FME_TASK_CONTROL_GROUP', 'oneToTen', 'FME_TASK_PLAN.DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 53, 'FME_TASK_CONTROL_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RPN', 'FME_TASK_CONTROL_GROUP', 'number', 'FME_TASK_PLAN.RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 54, 'FME_TASK_CONTROL_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ACTION', 'FME_TASK_ACTION_GROUP', 'text', 'FME_TASK_PLAN.ACTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 55, 'FME_TASK_ACTION_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'FME_TASK_ACTION_GROUP', 'text', 'FME_TASK_PLAN.ASSIGN_TO', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 56, 'FME_TASK_ACTION_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_ACTION_DUE', 'FME_TASK_ACTION_GROUP', 'date', 'FME_TASK_PLAN.DATE_ACTION_DUE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 57, 'FME_TASK_ACTION_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_EXTENDED', 'FME_TASK_ACTION_GROUP', 'date', 'FME_TASK_PLAN.DATE_EXTENDED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 58, 'FME_TASK_ACTION_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SEVERITY', 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 59, 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OCCURRENCE', 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 60, 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION', 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 61, 'FME_TASK_RE_EVALUATION_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RPN', 'FME_TASK_RE_EVALUATION_GROUP', 'number', 'FME_TASK_PLAN.RE_EVAL_RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 62, 'FME_TASK_RE_EVALUATION_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_NEXT_ESCALATION_DUE', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.NEXT_ESC_DATE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 63, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'LAST_ESCALATION_ID', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.LAST_ESC_LOGINID', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 64, 'FME_TASK_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_COMPLETED', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.DATE_COMPLETED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 65, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'COMPLETED_BY', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.COMPLETED_BY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, 66, 'FME_TASK_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;



        -- Enter 3 extra fields in Q_FIELD and Q_TYPE_QUICKFIELD               


        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_DUE', 'FME_INFO_GROUP', 'date', 'FME_RECORD.DUE_DATE', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 4, 'date');
        END;

                        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_WHO_RESP', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
            VALUES('FME', @currId, 7, 'textfind', 'approvalFindForm');
        END;

                        

        SET @currId = @currId + 1;

        select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OWNER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.OWNER', 'F');
        END;
        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, 8, 'text');
        END;


        -- Enter row in Q_JOIN for joining FME_APPR 
        
        select @cnt = count(1) from q_join where join_table = 'FME_APPR' and q_type = 'FME' and join_level = 1;
        if @cnt < 1
        BEGIN
        insert into q_join (join_table, q_type, join_level, join_text) values
            ('FME_APPR', 'FME', 1, 'JOIN FME_APPR ON FME_APPR.FMESN = FME_RECORD.FMESN AND FME_APPR.BUSINESS_UNIT = FME_RECORD.BUSINESS_UNIT');
        End;

        -- Enter row in Q_JOIN for joining FME_TASK_PLAN

        select @cnt = count(1) from q_join where join_table = 'FME_TASK_PLAN' and q_type = 'FME' and join_level = 1;
        if @cnt < 1
        BEGIN
        insert into q_join (join_table, q_type, join_level, join_text) values
            ('FME_TASK_PLAN', 'FME', 1, 'JOIN FME_TASK_PLAN ON FME_TASK_PLAN.FMESN = FME_RECORD.FMESN AND FME_TASK_PLAN.BUSINESS_UNIT = FME_RECORD.BUSINESS_UNIT');
        End;

        -- Enter new operation rows in Q_OPERATION and enter choices in Q_CHOICE for fmeStatus

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'WHICH_IS_BLANK', 'fmeStatus', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'fmeStatus', 'col in (snip)', 'choicemulti', 'T');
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
            (@qOpId, 'WHICH_IS_BLANK', 'oneToTen', '(col is null or col = '''')', 'text', 'F');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'oneToTen', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '1';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, '1', '1');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '2';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, '2', '2');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '3';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, '3', '3');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '4';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, '4', '4');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '5';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 5, '5', '5');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '6';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 6, '6', '6');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '7';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 7, '7', '7');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '8';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 8, '8', '8');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '9';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 9, '9', '9');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '10';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 10, '10', '10');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'aToD', '(col is null or col = '''')', 'text', 'F');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'aToD', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '1';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'A', 'A');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '2';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'B', 'B');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '3';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'C', 'C');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '4';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'D', 'D');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'fmeType', 'col in (snip)', 'choicemulti', 'T');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'fmeCategory', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'fmeCategory', 'col in (snip)', 'choicemulti', 'T');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'productGroup', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'productGroup', 'col in (snip)', 'choicemulti', 'T');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'productSubgroup', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'productSubgroup', 'col in (snip)', 'choicemulti', 'T');
        End;

--         SET @qOpId = @qOpId + 1;
--
--         select @cnt = count(1) from q_operation where id = @qOpId;
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
--             (@qOpId, 'WHICH_IS_BLANK', 'fmeRiskLevel', '(col is null or col = '''')', 'text', 'F');
--         End;
--
--
--         SET @qOpId = @qOpId + 1;
--
--         select @cnt = count(1) from q_operation where id = @qOpId;
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
--             (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'fmeRiskLevel', 'col in (snip)', 'choicemulti', 'T');
--         End;


        -- Enter new op groups in Q_OP_GROUP

        select @cnt = count(1) from q_op_group where name = 'fmeStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fmeStatus', NULL);
        End; 

        
        select @cnt = count(1) from q_op_group where name = 'fmeType';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fmeType', 'select type as "VAL" from fme_type where business_unit in ( :buList ) order by type_order, type');
        End; 

        select @cnt = count(1) from q_op_group where name = 'fmeCategory';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fmeCategory', 'select CATEGORY as "VAL" from G_CATEGORY where business_unit in ( :buList ) and APPLIES_TO_FME = ''T'' order by CATEGORY');
        End;

        select @cnt = count(1) from q_op_group where name = 'productGroup';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('productGroup', 'select PRODUCT_GROUP as "VAL" from CH_PRODUCT_GROUP where business_unit in ( :buList ) order by PRODUCT_GROUP');
        End;

        select @cnt = count(1) from q_op_group where name = 'productSubgroup';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('productSubgroup', 'select PRODUCT_SUBGROUP as "VAL" from CH_PRODUCT_SUBGROUP where business_unit in ( :buList ) order by PRODUCT_SUBGROUP');
        End;

--         select @cnt = count(1) from q_op_group where name = 'fmeRiskLevel';
--         if @cnt < 1
--         BEGIN
--             INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fmeRiskLevel', 'select RISK_ASSESSMENT_LEVEL as "VAL" from G_RISK_ASSESSMENT_LEVEL where business_unit in ( :buList ) order by DISPLAY_ORDER, RISK_ASSESSMENT_LEVEL');
--         End;
     
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
