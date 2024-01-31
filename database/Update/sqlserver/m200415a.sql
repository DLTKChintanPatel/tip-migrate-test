/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/15/2020
   versions: 10.0.0.12
      issue: TQ-2296, TQ-2300
       desc: Adding Lot Code and Host Work Order Priority to Work Order Audit table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200415a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'HOST_WORK_ORDER_PRIORITY');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD HOST_WORK_ORDER_PRIORITY NUMERIC (10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'LOT_CODE');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD LOT_CODE NVARCHAR(80);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go