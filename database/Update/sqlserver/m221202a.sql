/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/02/2022
   versions: 10.0.0.17
      issue: TWJ-7598
       desc: 
	   1. Add "Instruction Memo" in SFE>Manufacturing Plan Query Builder
	   2. Add "Alternate", "Route Code", "Routing Number" in SFE>Manufacturing Plan Fast Find
	   3. Add "Inspection", "Manufacturing", and "OSP" in SFE>Manufacturing Plan Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm221202a'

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
	
	select @cnt = count(1) from q_field where id = 1392;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1392, 'INSTRUCTION_MEMO', 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'text', 'SHAND_INSTRUCTION_MEMO', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1392 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 1392, 25, 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'text', NULL, NULL);
	End;
	
	select @cnt = count(1) from q_type_quickfield where q_field_id = 877 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 877, 15, 'text', NULL, NULL);
	End;

    select @cnt = count(1) from q_type_quickfield where q_field_id = 878 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 878, 20, 'number', NULL, NULL);
	End;

    select @cnt = count(1) from q_type_quickfield where q_field_id = 879 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 879, 25, 'text', NULL, NULL);
	End;
	
	select @cnt = count(1) from q_field where id = 1393;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1393, 'INSPECTION', 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', 'G_OPERATION.OP_CONTROL_INSPECTION', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1393 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 1393, 30, 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', NULL, NULL);
	End;

    select @cnt = count(1) from q_field where id = 1394;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1394, 'MANUFACTURING', 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', 'G_OPERATION.OP_CONTROL_MANUFACTURING', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1394 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 1394, 35, 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', NULL, NULL);
	End;

    select @cnt = count(1) from q_field where id = 1395;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1395, 'OSP', 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', 'G_OPERATION.OP_CONTROL_OSP', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1395 and q_type = 'MANUFAC_PLAN';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('MANUFAC_PLAN', 1395, 40, 'MANUFACTURING_PLAN_ROUTING_OP_FIELDS', 'tfOnly', NULL, NULL);
	End;

    SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'G_OPERATION' AND Q_TYPE = 'MANUFAC_PLAN' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('G_OPERATION', 'MANUFAC_PLAN', 1, 'JOIN G_OPERATION ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_OPERATION.PLAN_NUMBER AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_OPERATION.PLAN_REVISION AND G_OPERATION.BUSINESS_UNIT IN ( :businessUnitList ) AND G_OPERATION.R_STATUS=''A''');
	End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
