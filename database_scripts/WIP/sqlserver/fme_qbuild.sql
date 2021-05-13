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
DEClARE @qbOrder int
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

        SET @currId = 1100;

        SET @qOpId = 400;

        SET @qbOrder = 1;


        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_WHO_RESP', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;
        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CUSTOMER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.CUSTOMER_NUMBER', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_DRAW_NUM', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_REVISION', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_DRAW_REV', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FMENUMBER', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END; 

        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'text', NULL, NULL);
        END;       

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_STATUS', 'FME_INFO_GROUP', 'fmeStatus', 'FME_RECORD.FME_STATUS', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'fmeStatus', NULL, NULL);
        END;   

        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'fmeStatus', NULL, NULL);
        END;     

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_TYPE', 'FME_INFO_GROUP', 'fmeType', 'FME_RECORD.FME_TYPE', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'fmeType', NULL, NULL);
        END; 

        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'fmeType', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MFG_PART_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.MFG_PART_NUMBER', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;             

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'text', NULL, NULL);
        END;
        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_CRITICALITY_CODE', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PART_CRITICALITY', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
        END;    

        
        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'textfind', NULL, 'partNumberFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_REVISION', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_PN_REV', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;              

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
        END;               

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'number', NULL, NULL);
        END;               

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_RELEASE_NUMBER', 'FME_INFO_GROUP', 'number', 'FME_RECORD.RELEASE_NUM', 'F');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'number', NULL, NULL);
        END;                

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_GROUP', 'FME_INFO_GROUP', 'text', 'FME_RECORD.PRODUCT_GROUP', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
        END;                 

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_SUB_GROUP', 'FME_INFO_GROUP', 'text', 'FME_RECORD.PRODUCT_SUBGROUP', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
        END;                 

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'programFindForm');
        END;                 

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;                 

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;                 

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
        END;                 

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;                

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUPPLIER', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
        END;                

        

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

        
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_PART_NUMBER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUP_PN', 'T');
        END;
        
        
        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_DUE', 'FME_PROCESSING_GROUP', 'date', 'FME_RECORD.DATE_DUE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_PROCESSING_GROUP', 'date');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CATEGORY_CODE', 'FME_PROCESSING_GROUP', 'scheduleStatus', 'FME_RECORD.SCHEDULE_STATUS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_PROCESSING_GROUP', 'scheduleStatus');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CATEGORY_CODE', 'FME_PROCESSING_GROUP', 'fmeCategory', 'FME_RECORD.CATEGORY', 'T');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_PROCESSING_GROUP', 'fmeCategory');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'fmeCategory', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OWNER', 'FME_PROCESSING_GROUP', 'text', 'FME_RECORD.OWNER', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_PROCESSING_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'textfind', NULL, NULL);
        END;

                SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ACTION', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.ACTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ACTION_DUE_DATE', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.DATE_ACTION_DUE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.ASSIGNED_TO', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_ASSIGNED_TO', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.ASSIGNED_TO', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CA_NUMBER', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.CANUMBER', 'T');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CA_REQUIRED', 'FME_TASK_GROUP', 'tfOnly', 'FME_TASK_PLAN.CA_REQUIRED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'tfOnly', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'aToD', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_EXTENDED', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.DATE_EXTENDED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;


        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION_CONTROL', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.DETECTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'LAST_LINE_ESCALATION_DATE', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.LAST_ESC_DATE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'LINE_NO', 'FME_TASK_GROUP', 'number', 'FME_TASK_PLAN.TASK_SEQUENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OCCURRENCE', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ORIGINAL_RPN', 'FME_TASK_GROUP', 'number', 'FME_TASK_PLAN.RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PREVENTION_CONTROL', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.PREVENTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_DETECTION', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_OCCURRENCE', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_RPN', 'FME_TASK_GROUP', 'number', 'FME_TASK_PLAN.RE_EVAL_RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_SEVERITY', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.RE_EVAL_SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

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
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SEVERITY', 'FME_TASK_GROUP', 'oneToTen', 'FME_TASK_PLAN.SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

--         SET @currId = @currId + 1;
--         SET @qbOrder = @qbOrder + 1;
--
-- 	  	BEGIN
--             INSERT INTO Q_FIELD
--             (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
--             VALUES(@currId, 'LAST_ESCALATION_ID', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.LAST_ESC_LOGINID', 'F');
--         EXCEPTION
-- 		WHEN DUP_VAL_ON_INDEX THEN
-- 		  NULL;
--         END;
--
--         BEGIN
--             INSERT INTO Q_TYPE_FIELDS
--             (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
--             VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'textfind', NULL, 'loginIdFindForm');
--         EXCEPTION
-- 		WHEN DUP_VAL_ON_INDEX THEN
-- 		  NULL;
--         END;
--
--         SET @currId = @currId + 1;
--         SET @qbOrder = @qbOrder + 1;
--
-- 	  	BEGIN
--             INSERT INTO Q_FIELD
--             (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
--             VALUES(@currId, 'COMPLETED_BY', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.COMPLETED_BY', 'F');
--         EXCEPTION
-- 		WHEN DUP_VAL_ON_INDEX THEN
-- 		  NULL;
--         END;
--
--         BEGIN
--             INSERT INTO Q_TYPE_FIELDS
--             (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
--             VALUES('FME', @currId, @qbOrder, 'FME_TASK_GROUP', 'textfind', NULL, 'loginIdFindForm');
--         EXCEPTION
-- 		WHEN DUP_VAL_ON_INDEX THEN
-- 		  NULL;
--         END;
--
--         SET @currId = @currId + 1;
--         SET @qbOrder = @qbOrder + 1;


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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_APPR_GROUP', 'docApprStat', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_APPR_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_DATE', 'FME_APPR_GROUP', 'date', 'FME_APPR.DATETIME_APPR', 'F');
        END;

                SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FME_DOCUMENT_COMPLETED', 'FME_CLOSURE_GROUP', 'tfOnly', 'FME_RECORD.FME_DOCUMENT_COMPLETED', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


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
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'FME_CLOSURE_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_DATE_ACTION_DUE', 'FME_TASK_GROUP', 'date', 'FME_TASK_PLAN.DATE_ACTION_DUE', 'F');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_ITEM', 'FME_TASK_GROUP', 'text', 'FME_TASK_PLAN.ITEM', 'F');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'FME' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('FME', @currId, @qbOrder, 'text', NULL, NULL);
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

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'scheduleStatus', 'col in (snip)', 'choicemulti', 'T');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '1';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 1, 'Green', 'GREEN');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '2';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 2, 'Yellow', 'YELLOW');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '3';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 3, 'Red', 'RED');
        End;

        select @cnt = count(1) from Q_CHOICE where OP_ID = @qOpId AND Q_VALUE = '4';
        if @cnt < 1
        BEGIN
            insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (@qOpId, 4, 'Suspended', 'SUSPENDED');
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
