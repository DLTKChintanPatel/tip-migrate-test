/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: mwi
       date: 03/12/2020
   versions: 
      issue: 
       desc: Populate null work order revisions
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200312b'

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
	update g_work_orders set work_order_revision = (select isnull(max(work_order_revision), 1) 
	  from g_work_orders_audit 
	  where g_work_orders.work_order = g_work_orders_audit.work_order
      and g_work_orders.business_unit = g_work_orders_audit.business_unit)
      where work_order_revision is null;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------

    execute update_end_step @p_update_filename = @filename;	
	
end
go