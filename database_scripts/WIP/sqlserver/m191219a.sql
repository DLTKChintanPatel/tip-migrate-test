/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/19/2019
   versions: WEB
      issue: 39039
       desc: add pm_due_date to gt master query
 New Fields: --
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191219a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (883, 'PM_DUE_DATE', 'GT_MASTER_GROUP', 'date', 'GT_PREVENT_MAINTENANCE.PM_DUE_DATE');

	insert into q_type_fields (q_type, q_order, q_field_id) values('GT_MS', 43, 883);

	insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) values ('GT_PREVENT_MAINTENANCE', 'GT_MS', 'JOIN GT_PREVENT_MAINTENANCE ON GT_PREVENT_MAINTENANCE.TOOL_NUM = GT_MASTER.TOOL_NUM AND GT_PREVENT_MAINTENANCE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND GT_PREVENT_MAINTENANCE.PM_COMPLETE = ''F''', 1);

	execute update_end_step @p_update_filename = @filename;
end
go


