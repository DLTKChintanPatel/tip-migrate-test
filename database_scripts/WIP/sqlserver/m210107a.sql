/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: TIP Tech
   date: 01/07/2021
   versions: 10.0.0.15
   issue: TWJ-1948
   desc: ADD DM TaskPlan to Query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210107a'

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
        
    select @cnt = count(1) from Q_FIELD where ID = 1006;
		if @cnt < 1
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      values (1006, 'TASK_ASSIGNED_TO', 'DM_INFO_GROUP', 'text', 'G_TASK_PLAN.ASSIGN_TO', 'F');
		END;
        
    select @cnt = count(1) from q_type_fields where Q_FIELD_ID = 1006 and q_type = 'DM';
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
        VALUES ('DM', 1006, 1, null, 'textfind');
    END;

    select @cnt = count(1) from q_join where join_table = 'G_TASK_PLAN' and q_type = 'DM' and join_level = 1;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
        VALUES ('G_TASK_PLAN', 'DM', 1, 'JOIN (SELECT DISTINCT SN, BUSINESS_UNIT, ASSIGN_TO FROM G_TASK_PLAN WHERE (VERIFIED_BY IS NULL OR VERIFIED_BY = '''')) G_TASK_PLAN ON  DM_RECORD.DMSN = G_TASK_PLAN.SN AND DM_RECORD.BUSINESS_UNIT = G_TASK_PLAN.BUSINESS_UNIT');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
