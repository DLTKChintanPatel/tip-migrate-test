/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 06/19/2020
   versions: 10.0.0.12
   issue: TWJ-233
   desc: ADD BATCH_NUMBER to SFE query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200713a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
    
        ALTER TABLE Q_JOIN ALTER COLUMN JOIN_TEXT NVARCHAR(1024) NOT NULL;

		select @cnt = count(1) from q_field where id = 900;
		if @cnt < 1
		BEGIN
			insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (900, 'GROUP_NUMBER', 'SFE_WO_GROUP', 'text', 'SFE_WORK_ORDER_GROUPS.GROUP_NUMBER', 'F');
		End;
		
		select @cnt = count(1) from q_type_fields where q_field_id = 900 and q_type = 'SFE_WO';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 900, 280, 'SFE_WO_GROUP', 'text', null, null);
		End;
		
		select @cnt = count(1) from q_join where join_table = 'SFE_WORK_ORDER_GROUPS' and q_type = 'SFE_WO';
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN G_WORK_ORDER_OPERATION_STEPS WOS ON G_WORK_ORDERS.WORK_ORDER = WOS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = WOS.BUSINESS_UNIT', 1);
			
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B WHERE WOS_B.OPERATION_CODE = WOS_A.OPERATION_CODE AND WOS_B.STEP_ORDER = WOS_A.STEP_ORDER AND WOS_B.STEP_ORDER_SUB = WOS_A.STEP_ORDER_SUB AND WOS_B.BUSINESS_UNIT = WOS_A.BUSINESS_UNIT)', 2);
		End;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
