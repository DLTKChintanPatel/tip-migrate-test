/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 27/04/2023
   versions: 10.0.0.17
      issue: TWJ-8751
       desc: 
	   1. Add Next Work Center in SFE>Shop Floor Query Builder
	   2. Add Last Work Center in SFE>Shop Floor Query Builder
	   3. Add Project in SFE>Shop Floor Query Builder
       4. Add Planner Code in SFE>Shop Floor Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int;
select @filename = 'm230427b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	DECLARE @useNewColumnNames bit = 0;
	DECLARE @joinTextNextWC nvarchar(max);
	IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF @useNewColumnNames = 1
		SET @joinTextNextWC = 'JOIN G_WORK_ORDER_OPERATION_STEPS gwopnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.AUDIT_TRAIL_REVISION=(select MAX(GWOS.AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';
	ELSE
		SET @joinTextNextWC = 'JOIN G_WORK_ORDER_OPERATION_STEPS gwopnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';


	select @cnt = count(1) from q_field where id = 1396;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1396, 'NEXT_WORK_CENTER', 'SFE_DL', 'text', 'gwopnwc.WORK_CENTER', 'T');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1396 and q_type = 'SFE_WO';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1396, 4, 'SFE_DL', 'textfind', 'nextWorkCenterMRU', 'workCenterFindForm');
	End;

	SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'gwopnwc' AND Q_TYPE = 'SFE_WO' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('gwopnwc', 'SFE_WO', 1, @joinTextNextWC);
	End;


	DECLARE @joinTextLastWC nvarchar(max);
	IF @useNewColumnNames = 1
		SET @joinTextLastWC = 'JOIN G_WORK_ORDER_OPERATION_STEPS gwoplwc ON gwoplwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwoplwc.STEP_ORDER = SN_TRANS_CURR.STEP_ORDER AND gwoplwc.STEP_ORDER_SUB = SN_TRANS_CURR.STEP_ORDER_SUB AND gwoplwc.BUSINESS_UNIT IN (:buList) AND gwoplwc.AUDIT_TRAIL_REVISION=(select MAX(GWOS.AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwoplwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwoplwc.BUSINESS_UNIT)';
	ELSE
		SET @joinTextLastWC = 'JOIN G_WORK_ORDER_OPERATION_STEPS gwoplwc ON gwoplwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwoplwc.STEP_ORDER = SN_TRANS_CURR.STEP_ORDER AND gwoplwc.STEP_ORDER_SUB = SN_TRANS_CURR.STEP_ORDER_SUB AND gwoplwc.BUSINESS_UNIT IN (:buList) AND gwoplwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwoplwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwoplwc.BUSINESS_UNIT)';

	select @cnt = count(1) from q_field where id = 1397;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1397, 'LAST_WORK_CENTER', 'SFE_DL', 'text', 'gwoplwc.WORK_CENTER', 'T');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1397 and q_type = 'SFE_WO';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1397, 5, 'SFE_DL', 'textfind', 'lastWorkCenterMRU', 'workCenterFindForm');
	End;

	SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'gwoplwc' AND Q_TYPE = 'SFE_WO' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('gwoplwc', 'SFE_WO', 1, @joinTextLastWC);
	End;


	select @cnt = count(1) from q_field where id = 1398;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1398, 'PROJECT', 'SFE_DL', 'text', 'G_WORK_ORDERS.PROJECT', 'T');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1398 and q_type = 'SFE_WO';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1398, 6, 'SFE_DL', 'textfind', 'projectMRU', 'projectFindForm');
	End;


	select @cnt = count(1) from q_field where id = 1399;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1399, 'PLANNER_CODE', 'SFE_DL', 'text', 'G_WORK_ORDERS.PLANNER', 'T');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1399 and q_type = 'SFE_WO';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1399, 7, 'SFE_DL', 'text', 'plannerMRU', NULL);
	End;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
