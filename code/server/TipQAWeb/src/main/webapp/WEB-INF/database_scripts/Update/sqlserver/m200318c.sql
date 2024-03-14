/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: rjs
       date: 03/18/2020
   versions: 
      issue: 39455
       desc: defaulting change event num
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200318c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	update g_work_orders set change_event_num = 0 where change_event_num is null;
	update g_work_orders_audit set change_event_num = 0 where change_event_num is null;
	update g_work_order_operation_steps set change_event_num = 0 where change_event_num is null;
	update sn_spec_instructions set change_event_num = 0 where change_event_num is null;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------

    execute update_end_step @p_update_filename = @filename;	
	
end
go