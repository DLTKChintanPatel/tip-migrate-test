/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/02/2021
   versions: WEB
      issue: TWJ-3411
       desc: Make nullable STG_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, STG_BOM_UPPER.WORK_ORDER, STG_WORK_ORDER_CUSTOMER.WORK_ORDER
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210802b'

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

	set @ex = dbo.columnExists('STG_WORK_ORDER_OPERATION_STEPS', 'OPERATION_STATUS');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN OPERATION_STATUS nvarchar(10);
	end;
	
	set @ex = dbo.columnExists('STG_BOM_UPPER', 'WORK_ORDER');
	if @ex > 0
	begin
		ALTER TABLE STG_BOM_UPPER ALTER COLUMN WORK_ORDER nvarchar(50);
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER_CUSTOMER', 'WORK_ORDER');
	if @ex > 0
	begin
		ALTER TABLE STG_WORK_ORDER_CUSTOMER ALTER COLUMN WORK_ORDER nvarchar(240);
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
