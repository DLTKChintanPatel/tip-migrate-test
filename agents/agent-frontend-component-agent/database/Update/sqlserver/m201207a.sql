/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 12/07/2020
   versions: 10.0.0.15
      issue: TWJ-1755
       desc: TIPWEB GT Module - Adding Fields to query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201207a'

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

    select @cnt = count(1) from Q_FIELD where ID = 963;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (963, 'TOOL_IDENTITY', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.GAUGE_IDENTITY', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 963;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 963, 49, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 964;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (964, 'DATE_LAST_ACTIVE', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.LAST_ACTIVITY_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 964;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 964, 50, 'GT_MASTER_GROUP');	
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 965;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (965, 'CURRENT_FREQUENCY', 'GT_MASTER_GROUP', 'number', 'GT_MASTER.FREQUENCY', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 965;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 965, 51, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 966;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (966, 'FREQUENCY_TYPE', 'GT_MASTER_GROUP', 'freqType', 'GT_MASTER.FREQUENCY_TYPE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 966;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 966, 52, 'GT_MASTER_GROUP')
    End;
	
	select @cnt = count(1) from Q_OP_GROUP where NAME = 'freqType';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_OP_GROUP (NAME)
		VALUES ('freqType');
    End;
	
	select @cnt = count(1) from Q_OPERATION where ID = 334 and Q_OP_GROUP_NAME = 'freqType';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		VALUES (334, 'TEXT_CONTAINED_IN_LIST', 'freqType', 'col in (snip)', 'choicemulti', 'F');
    End;
	
	select @cnt = count(1) from Q_OPERATION where ID = 335 and Q_OP_GROUP_NAME = 'freqType';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		VALUES (335, 'WHICH_IS_BLANK', 'freqType', '(col is null or col = '''')', 'text', 'F');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = 334 and Q_VALUE = 'Days';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (334, 1, 'Days', 'DAYS');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = 334 and Q_VALUE = 'Weeks';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (334, 1, 'Weeks', 'WEEKS');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = 334 and Q_VALUE = 'Months';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (334, 1, 'Months', 'MONTHS');
    End;
	
	select @cnt = count(1) from Q_CHOICE where OP_ID = 334 and Q_VALUE = 'Uses';
    if @cnt < 1
    BEGIN
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
		VALUES (334, 1, 'Uses', 'USES');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 967;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (967, 'TOTAL_USES_TO_DATE', 'GT_MASTER_GROUP', 'number', 'GT_MASTER.TOTAL_NUM_USES', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 967;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 967, 53, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 968;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (968, 'USES_SINCE_LAST_CALIBRATION_INSPECTION', 'GT_MASTER_GROUP', 'number', 'GT_MASTER.CAL_USES', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 968;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 968, 54, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 969;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (969, 'CALIBRATE_INTERNAL_EXTERNAL', 'GT_MASTER_GROUP', 'tmInstType', 'GT_MASTER.CAL_INT_OR_EXT', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 969;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 969, 55, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 969;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 969, 3);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 970;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (970, 'STANDARD_TOOL_NUMBER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.CATEGORY', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 970;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 970, 56, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 971;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (971, 'CMS_NUMBER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.CMS_NUMBER', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 971;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 971, 57, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 971;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 971, 3) ;
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 972;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (972, 'ENVIRONMENT_NO', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.ENVIRONMENT_NUM', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 972;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 972, 58, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 973;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (973, 'TOOL_NUMBER_COST', 'GT_MASTER_GROUP', 'number', 'GT_MASTER.TOOL_NUM_COST', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 973;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 973, 59, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 974;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (974, 'LAST_CALIBRATED_BY', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.LAST_CAL_BY', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 974;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 974, 60, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 975;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (975, 'DELINQUENCY_NOTICE_SENT', 'GT_MASTER_GROUP', 'trueFalse', 'GT_MASTER.DELINQ_NOTICE_SENT', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 975;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 975, 61, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 976;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (976, 'DATE_DELINQUENCY_NOTICE_SENT', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.DELINQ_NOTICE_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 976;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 976, 62, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 977;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (977, 'DATE_PURCHASED', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.PURCHASE_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 977;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 977, 63, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 978;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (978, 'RANGE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.RANGE_NUM', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 978;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 978, 64, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 979;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (979, 'ACCURACY', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.ACCURACY', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 979;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 979, 65, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 980;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (980, 'SUB_DIVIDED', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.SUBDIVIDED', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 980;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 980, 66, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 981;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (981, 'WEAR_TOLERANCE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.WEAR_TOLERRANCE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 981;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 981, 67, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 982;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (982, 'PART_REVISION', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.PART_REVISION', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 982;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 982, 68, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 983;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (983, 'FEDERAL_SUPPLY_CODE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.FED_SUPPLY_CODE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 983;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 983, 69, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 983;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 983, 85);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 984;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (984, 'FEDERAL_SUPPLY_CLASSIFICATION', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.FED_SUPPLY_CLASS', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 984;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 984, 70, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 984;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 984, 90) ;
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 985;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (985, 'CONTRACT_AUTHORIZING_DOCUMENT_NUMBER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.CONTRACT_AUTH_DOC', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 985;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 985, 71, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 986;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (986, 'CONTRACT_DATE_OF_AUTHORIZING_DOCUMENT', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.CONTRACT_AUTH_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 986;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 986, 72, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 987;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (987, 'DATE_CONTRACT_POSTED', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.CONTRACT_POST_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 987;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 987, 73, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 988;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (988, 'DATE_INVENTORY_POSTED', 'GT_MASTER_GROUP', 'date', 'GT_MASTER.INV_POST_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 988;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 988, 74, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 989;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (989, 'UNIT_OF_MEASURE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.UNIT_OF_MEASURE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 989;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 989, 75, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 990;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (990, 'QUANTITY', 'GT_MASTER_GROUP', 'number', 'GT_MASTER.TOOL_QUANTITY', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 990;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 990, 76, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 991;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (991, 'UK_MD_LOAN_TYPE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.LOANTYPE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 991;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 991, 77, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 992;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (992, 'SITE_CODE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.SITE_CODE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 992;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 992, 78, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 993;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (993, 'USE_AS_TEST_STATION', 'GT_MASTER_GROUP', 'trueFalse', 'GT_MASTER.USE_AS_TST_STATION', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 993;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 993, 79, 'GT_MASTER_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 994;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (994, 'USED_ON', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.ASSOCIATED_TO', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 994;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_MS', 994, 80, 'GT_MASTER_GROUP')
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 996;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (996, 'PM_TYPE', 'GT_PROCESS_GROUP', 'text', 'GT_CAL_RECORD.PM_TYPE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 996;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 996, 30, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 996;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_PR', 996, 30);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 997;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (997, 'DATE_STARTED', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.START_DATE', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 997;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 997, 31, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 998;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (998, 'STARTED_BY', 'GT_PROCESS_GROUP', 'text', 'GT_CAL_RECORD.STARTED_BY', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 998;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 998, 32, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 999;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (999, 'DATE_CURRENT_PM_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.CAL_DUE_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 999;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 999, 33, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 999;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_PR', 999, 33);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1000;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (1000, 'DATE_NEXT_PM_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.NEXT_CAL_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 1000;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 1000, 34, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1002;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (1002, 'NCNUMBER', 'GT_PROCESS_GROUP', 'number', 'GT_CAL_RECORD.NCSN', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 1002;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 1002, 36, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1003;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (1003, 'DATE_COMPLETED', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.COMPLETE_DATE', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 1003;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 1003, 37, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1004;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (1004, 'COMPLETED_BY', 'GT_PROCESS_GROUP', 'text', 'GT_CAL_RECORD.END_LOGINID', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 1004;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 1004, 38, 'GT_PROCESS_GROUP');
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1005;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
		VALUES (1005, 'SUPPLIER_NAME', 'GT_PROCESS_GROUP', 'text', 'GT_CAL_RECORD.V_NUMBER', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 1005;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 1005, 39, 'GT_PROCESS_GROUP');
    End;
	

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 554;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY)
		VALUES ('GT_PR', 554, 40, 'GT_PROCESS_GROUP');
    End;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 549;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_PR', 549, 34);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 550;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_PR', 550, 35);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 549;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 549,95);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 550;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER)
		VALUES ('GT_MS', 550, 100);
    End;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go