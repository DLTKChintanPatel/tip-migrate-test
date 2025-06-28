/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6284
       desc: Increase length of LL_CUST_CODE for table STG_BOM_LOWER, SN_BOM_LOWER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211206e'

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
	
	set @ex = dbo.columnExists('STG_BOM_LOWER', 'LL_CUST_CODE');
	if @ex = 1
	begin
		ALTER TABLE STG_BOM_LOWER ALTER COLUMN LL_CUST_CODE NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('SN_BOM_LOWER', 'LL_CUST_CODE');
	if @ex = 1
	begin
		ALTER TABLE SN_BOM_LOWER ALTER COLUMN LL_CUST_CODE NVARCHAR(20);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
