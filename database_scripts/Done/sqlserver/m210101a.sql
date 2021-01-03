/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/23/2020
   versions: 10.0.0.15
      issue: TWJ-2644
       desc: Adding Alternate group column to G_ROUTE_OPERATION_STEP and G_WORK_ORDER_OPERATION_STEPS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210101a'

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
	

	set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'ALTERNATE_GRP');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_OPERATION_STEPS ADD ALTERNATE_GRP NUMERIC(10,0);
	end;
	

	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'ALTERNATE_GRP');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD ALTERNATE_GRP NUMERIC(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go