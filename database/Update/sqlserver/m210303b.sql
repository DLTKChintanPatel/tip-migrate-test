/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 03/03/2021
   versions: 10.0.0.16
      issue: TWJ-3843
       desc: Adding query builder fields for Data Segment Export listing
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @Q_FIIELD_ID numeric
DECLARE @Q_OP_ID numeric
select @filename = 'm210303b'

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
    SET @Q_FIIELD_ID = 1007;
    select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'WORK_ORDER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.WORK_ORDER', 'T');
    End

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 1, 'textfind', 'workOrderFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'PART_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.PART_NUMBER', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 2, 'textfind', 'partNumberFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'PART_REVISION', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.PART_REV', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 3, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;

	-- Conditional logic for renamed column: MRP_ROUTE_REV → ROUTING_REVISION
	DECLARE @useNewColumnNames bit = 0;
	DECLARE @dbFieldValue nvarchar(100);
	IF COL_LENGTH('G_WORK_ORDERS', 'ROUTING_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF @useNewColumnNames = 1
		SET @dbFieldValue = 'G_WORK_ORDERS.ROUTING_REVISION';
	ELSE
		SET @dbFieldValue = 'G_WORK_ORDERS.MRP_ROUTE_REV';

	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		DECLARE @idStr nvarchar(10);
		SET @idStr = CAST(@Q_FIIELD_ID AS nvarchar(10));
		EXEC('INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (' + @idStr + ', ''MRP_REVISION'', ''SFE_DS_EXP_GRP'', ''text'', ''' + @dbFieldValue + ''', ''T'')');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 4, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;

	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'ALTERNATE', 'SFE_DS_EXP_GRP', 'text', 'G_WORK_ORDERS.ALTERNATE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 5, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'STEP_ORDER', 'SFE_DS_EXP_GRP', 'number', 'SN_TRANS_HIST.STEP_ORDER', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 6, 'number');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'STEP_ORDER_DESCRIPTION', 'SFE_DS_EXP_GRP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 7, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'SUB_STEP_ORDER', 'SFE_DS_EXP_GRP', 'number', 'SN_TRANS_HIST.STEP_ORDER_SUB', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 8, 'number');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'OPERATION_CODE', 'SFE_DS_EXP_GRP', 'text', 'G_OPERATION.OPERATION_CODE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 9, 'textfind', 'operationFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'OPERATION_CODE_DESCRIPTION', 'SFE_DS_EXP_GRP', 'text', 'G_OPERATION.OPERATION_DESC', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 10, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'TRANSACTION_SN', 'SFE_DS_EXP_GRP', 'number', 'SN_CUSTOM_DATA.SN_TRANS_HIST_SNSN', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 11, 'number');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'SERIAL_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.SERIALNUM', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 12, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'LOT_CODE', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.LOT_CODE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 13, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'OPERATOR', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.OPERATOR', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 14, 'textfind', 'loginIdFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'DATE_OPERATION', 'SFE_DS_EXP_GRP', 'date', 'SN_TRANS_HIST.OPDATETIME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 15, 'date');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'WORK_SHIFT', 'SFE_DS_EXP_GRP', 'text', 'SN_TRANS_HIST.WORK_SHIFT', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 16, 'textfind', 'workShiftFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'DEVICE_ID', 'SFE_DS_EXP_GRP', 'text', 'G_UI_ELEMENTS.MACHINE_DATA_DEVICE_ID', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 17, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;

	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'SEGMENT_NAME', 'SFE_DS_EXP_GRP', 'text', 'G_UI_ELEMENTS.LABEL', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 18, 'text');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'DATA_SEGMENT_ASSET_NUMBER', 'SFE_DS_EXP_GRP', 'text', 'SN_ASSET_CUSTOM_DATA.DUMMY_ASSET_NUM_FIELD', 'T');
    End;


    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 19, 'textfind', 'assetNumberFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'DATA_SEGMENT_ASSET_FAMILY', 'SFE_DS_EXP_GRP', 'text', 'SN_ASSET_CUSTOM_DATA.DUMMY_ASSET_FAMILY_FIELD', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 20, 'textfind', 'assetFamilyFindForm');
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;

    select @cnt = count(1) from Q_FIELD where ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (@Q_FIIELD_ID, 'SEGMENT_TYPE', 'SFE_DS_EXP_GRP', 'segmentType', 'G_UI_ELEMENTS.ELEMENT_TYPE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SFE_DS_EXP' and Q_FIELD_ID = @Q_FIIELD_ID;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME)
		VALUES ('SFE_DS_EXP', @Q_FIIELD_ID, 21, 'segmentType')
    End;

    SET @Q_FIIELD_ID = @Q_FIIELD_ID + 1;
	
	select @cnt = count(1) from Q_OP_GROUP where NAME = 'segmentType';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_OP_GROUP (NAME)
		VALUES ('segmentType');
    End;
	
    SET @Q_OP_ID = 335;

	select @cnt = count(1) from Q_OPERATION where ID = @Q_OP_ID and Q_OP_GROUP_NAME = 'segmentType';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		VALUES (@Q_OP_ID, 'TEXT_CONTAINED_IN_LIST', 'segmentType', 'col in (snip)', 'choicemulti', 'T');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'checkbox';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 1, 'checkbox', 'CHECK_BOX');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'date';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 2, 'date', 'DATE');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'datetimewithstamp';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 3, 'datetimewithstamp', 'DATE_AND_TIME');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'input';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 4, 'input', 'TEXT_FIELD');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'number';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 5, 'number', 'NUMERIC_FIELD');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'textarea';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 6, 'textarea', 'TEXT_BOX');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'attachmentbarWithTextarea';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 7, 'attachmentbarWithTextarea', 'TEXT_BOX_WITH_ATTACHMENT');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'dropdown';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 8, 'dropdown', 'DROPDOWN_SELECT');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'timeControlled';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 9, 'timeControlled', 'TIME_CONTROLLED');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'sectionHeader';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 10, 'sectionHeader', 'SECTION_HEADER');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'radiogroup';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 11, 'radiogroup', 'RADIO_SELECT');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'timeLapseEvent';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 12, 'timeLapseEvent', 'TIME_LAPSE_EVENT');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'spcDataEntry';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 13, 'spcDataEntry', 'SPC_DATA_ENTRY');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'customDataCalculation';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 14, 'customDataCalculation', 'CUSTOM_DATA_CALCULATION');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'recordAsset';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 15, 'recordAsset', 'RECORD_ASSET_NUMBER_FAMILY');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = @Q_OP_ID and Q_VALUE = 'receiverInterface';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (@Q_OP_ID, 16, 'receiverInterface', 'RECEIVER_INTERFACE');
    End;
	
		-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go