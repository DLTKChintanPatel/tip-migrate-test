/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/12/2021
   versions: 10.0.0.16
      issue: TWJ-4344
       desc: New database fields HOLD_STEP_ORDER and HOLD_STEP_ORDER_SUB in G_WORK_ORDERS and G_WORK_ORDERS_AUDIT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210412a'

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
	
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'HOLD_STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD HOLD_STEP_ORDER numeric(10, 0);
	end;

	set @ex = dbo.columnExists('G_WORK_ORDERS', 'HOLD_STEP_ORDER_SUB');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD HOLD_STEP_ORDER_SUB numeric(10, 0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'HOLD_STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD HOLD_STEP_ORDER numeric(10, 0);
	end;

	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'HOLD_STEP_ORDER_SUB');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD HOLD_STEP_ORDER_SUB numeric(10, 0);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go