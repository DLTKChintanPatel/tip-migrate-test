/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 06/21/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add query builder items for RSK module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
DECLARE @qOpId int
DEClARE @qbOrder int
select @filename = 'm210621h'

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

        SET @currId = 1175;

        SET @qOpId = 415;

        SET @qbOrder = 1;



	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ALTERNATE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.ALTERNATE', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_WHO_RESP', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'AUTHOR', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_INSPECTOR', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;
        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'BUYER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_BUYER', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'COMMODITY_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_COMMODITY', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CONTRACT', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_CONTRACT', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'contractFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CUSTOMER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.CUSTOMER_NUMBER', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CREATED', 'RSK_INFO_GROUP', 'date', 'RSK_RECORD.RSK_DATE_CREAT', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_DRAW_NUM', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DRAWING_REVISION', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_DRAW_REV', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'END_USE_PART_MODEL_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_MODEL_NUMBER', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RSK_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSKNUMBER', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;


        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RSK_STATUS', 'RSK_INFO_GROUP', 'rskStatus', 'RSK_RECORD.RSK_STATUS', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'rskStatus', NULL, NULL);
        END;


        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'rskStatus', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RSK_TYPE', 'RSK_INFO_GROUP', 'rskType', 'RSK_RECORD.RSK_TYPE', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'rskType', NULL, NULL);
        END;


        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'rskType', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MFG_PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.MFG_PART_NUMBER', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'text', NULL, NULL);
        END;


        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'MOISTURE_SENSITIVITY', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_MSL_LEVEL', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_CRITICALITY_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PART_CRITICALITY', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PN', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'partNumberFindForm');
        END;


        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'textfind', NULL, 'partNumberFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PART_REVISION', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PN_REV', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PLANNER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PLANNER', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PO', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'poNumberFindForm');
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_LINE_NUMBER', 'RSK_INFO_GROUP', 'number', 'RSK_RECORD.RSK_LN', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'number', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PO_RELEASE_NUMBER', 'RSK_INFO_GROUP', 'number', 'RSK_RECORD.RELEASE_NUM', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRIORITY_RATING', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PRIORITY', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_GROUP', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PRODUCT_GROUP', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'productGroupFindForm');
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PRODUCT_SUB_GROUP', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.PRODUCT_SUBGROUP', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'productSubGroupFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROGRAM_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PROGRAMCODE', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'programFindForm');
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PROJECT', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_PROJECT', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'projectFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_LINE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SALES_ORDER_LINE_NUMBER', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SALES_ORDER_NUM', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SALES_ORDER_NUMBER', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SITE_CODE', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.SITE_CODE', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'siteCodeFindForm');
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUMMARY', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUMMARY', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUPPLIER', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'textfind', NULL, 'supplierFindForm');
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SUPPLIER_PART_NUMBER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUP_PN', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_INFO_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_DUE', 'RSK_PROCESSING_GROUP', 'date', 'RSK_RECORD.DATE_DUE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_PROCESSING_GROUP', 'date');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SCHEDULE_STATUS', 'RSK_PROCESSING_GROUP', 'scheduleStatus', 'RSK_RECORD.SCHEDULE_STATUS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_PROCESSING_GROUP', 'scheduleStatus');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CATEGORY_CODE', 'RSK_PROCESSING_GROUP', 'rskCategory', 'RSK_RECORD.CATEGORY', 'T');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_PROCESSING_GROUP', 'rskCategory');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'rskCategory', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OWNER', 'RSK_PROCESSING_GROUP', 'text', 'RSK_RECORD.OWNER', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_PROCESSING_GROUP', 'textfind', NULL, 'loginIdFindForm');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'textfind', NULL, NULL);
        END;

                SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ACTION', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ACTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ACTION_DUE_DATE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_ACTION_DUE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ASSIGNED_TO', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ASSIGNED_TO', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_ASSIGNED_TO', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ASSIGNED_TO', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'textfind', NULL, 'approvalFindForm');
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CA_NUMBER', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.CANUMBER', 'T');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CA_REQUIRED', 'RSK_TASK_GROUP', 'tfOnly', 'RSK_TASK_PLAN.CA_REQUIRED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'tfOnly', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'CAUSES', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.CAUSES', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'KLASS', 'RSK_TASK_GROUP', 'aToD', 'RSK_TASK_PLAN.CLASS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'aToD', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_COMPLETED', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_COMPLETED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_EXTENDED', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_EXTENDED', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_NEXT_ESCALATION_DUE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.NEXT_ESC_DATE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        END;


        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DETECTION_CONTROL', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.DETECTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'EFFECTS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.EFFECTS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FAILURE_MODE', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.FAILURE_MODE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'FUNCTIONS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.FUNCTIONS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ITEM', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ITEM', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'LAST_LINE_ESCALATION_DATE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.LAST_ESC_DATE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'LINE_NO', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.TASK_SEQUENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'OCCURRENCE', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'ORIGINAL_RPN', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'PREVENTION_CONTROL', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.PREVENTION_CONTROL', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_DETECTION', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_DETECTION', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_OCCURRENCE', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_OCCURRENCE', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_RPN', 'RSK_TASK_GROUP', 'number', 'RSK_TASK_PLAN.RE_EVAL_RPN', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'number', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RE_EVAL_SEVERITY', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.RE_EVAL_SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'REQUIREMENTS', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.REQUIREMENTS', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'text', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'SEVERITY', 'RSK_TASK_GROUP', 'oneToTen', 'RSK_TASK_PLAN.SEVERITY', 'F');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_TASK_GROUP', 'oneToTen', NULL, NULL);
        END;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APPROVAL_STATUS', 'RSK_APPR_GROUP', 'docApprStat', 'RSK_APPR.APPROVAL_STATUS', 'T');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_APPR_GROUP', 'docApprStat', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_BY', 'RSK_APPR_GROUP', 'text', 'RSK_APPR.APPROVEDBY', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_APPR_GROUP', 'text', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TRANSACTED_DATE', 'RSK_APPR_GROUP', 'date', 'RSK_APPR.DATETIME_APPR', 'F');
        END;

                SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'RSK_DOCUMENT_COMPLETED', 'RSK_CLOSURE_GROUP', 'tfOnly', 'RSK_RECORD.RSK_DOCUMENT_COMPLETED', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_CLOSURE_GROUP', 'tfOnly', NULL, NULL);
        END;



        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;


	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'DATE_CLOSED', 'RSK_CLOSURE_GROUP', 'date', 'RSK_RECORD.PROCESS_DATE_CLS', 'F');
        END;


        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'RSK_CLOSURE_GROUP', 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_DATE_ACTION_DUE', 'RSK_TASK_GROUP', 'date', 'RSK_TASK_PLAN.DATE_ACTION_DUE', 'F');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'date', NULL, NULL);
        END;

        SET @currId = @currId + 1;
        SET @qbOrder = @qbOrder + 1;

	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'TASK_ITEM', 'RSK_TASK_GROUP', 'text', 'RSK_TASK_PLAN.ITEM', 'F');
        END;

        select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, @qbOrder, 'text', NULL, NULL);
        END;

        -- Enter row in Q_JOIN for joining RSK_APPR

        select @cnt = count(1) from q_join where join_table = 'RSK_APPR' and q_type = 'RSK' and join_level = 1;
        if @cnt < 1
        BEGIN
        insert into q_join (join_table, q_type, join_level, join_text) values
            ('RSK_APPR', 'RSK', 1, 'JOIN RSK_APPR ON RSK_APPR.RSKSN = RSK_RECORD.RSKSN AND RSK_APPR.BUSINESS_UNIT = RSK_RECORD.BUSINESS_UNIT');
        End;

        -- Enter row in Q_JOIN for joining RSK_TASK_PLAN

        select @cnt = count(1) from q_join where join_table = 'RSK_TASK_PLAN' and q_type = 'RSK' and join_level = 1;
        if @cnt < 1
        BEGIN
        insert into q_join (join_table, q_type, join_level, join_text) values
            ('RSK_TASK_PLAN', 'RSK', 1, 'JOIN RSK_TASK_PLAN ON RSK_TASK_PLAN.RSKSN = RSK_RECORD.RSKSN AND RSK_TASK_PLAN.BUSINESS_UNIT = RSK_RECORD.BUSINESS_UNIT');
        End;

        -- Enter new operation rows in Q_OPERATION and enter choices in Q_CHOICE for rskStatus

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskStatus', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskStatus', 'col in (snip)', 'choicemulti', 'T');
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
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskType', 'col in (snip)', 'choicemulti', 'T');
        End;

        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'WHICH_IS_BLANK', 'rskCategory', '(col is null or col = '''')', 'text', 'F');
        End;


        SET @qOpId = @qOpId + 1;

        select @cnt = count(1) from q_operation where id = @qOpId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES
            (@qOpId, 'TEXT_CONTAINED_IN_LIST', 'rskCategory', 'col in (snip)', 'choicemulti', 'T');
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

        -- Enter new op groups in Q_OP_GROUP

        select @cnt = count(1) from q_op_group where name = 'rskStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskStatus', NULL);
        End;


        select @cnt = count(1) from q_op_group where name = 'rskType';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskType', 'select type as "VAL" from rsk_type where business_unit in ( :buList ) order by type_order, type');
        End;

        select @cnt = count(1) from q_op_group where name = 'rskCategory';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('rskCategory', 'select CATEGORY as "VAL" from G_CATEGORY where business_unit in ( :buList ) and APPLIES_TO_RSK = ''T'' order by CATEGORY');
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

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
