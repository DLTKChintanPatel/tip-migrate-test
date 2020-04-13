/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/13/2020
   versions: 10.0.0.12
      issue: TQ-2296
       desc: Adding Host Work Order Priority to stage and base work order table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200413b'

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

	set @ex = dbo.columnExists('STG_WORK_ORDER', 'HOST_WORK_ORDER_PRIORITY');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD HOST_WORK_ORDER_PRIORITY NUMERIC (10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'HOST_WORK_ORDER_PRIORITY');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD HOST_WORK_ORDER_PRIORITY NUMERIC (10,0);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go