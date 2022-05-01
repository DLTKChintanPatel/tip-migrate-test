/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Chintan
    date: 05/01/2022
   versions: 10.0.0.17
      issue: TWJ-7953
      desc: Increase length of LL_CUST_CODE and LL_ORDER for table SN_LOWER_LEVEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220501a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'LL_CUST_CODE');
	if @ex = 1
	begin
		ALTER TABLE SN_LOWER_LEVEL ALTER COLUMN LL_CUST_CODE NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'LL_ORDER');
	if @ex = 1
	begin
		ALTER TABLE SN_LOWER_LEVEL ALTER COLUMN LL_ORDER NUMERIC(13,6) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
