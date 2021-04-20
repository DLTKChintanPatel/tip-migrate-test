/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ab
       date: 04/2o/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Add column COMMON_OPERATION to G_WORK_ORDER_OPERATION_STEPS,
             Add column COMMON_OPERATION to G_ROUTE_OPERATION_STEPS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210420a'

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
	
	set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'COMMON_OPERATION');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_OPERATION_STEPS ADD COMMON_OPERATION NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'COMMON_OPERATION');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD COMMON_OPERATION NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go