/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
    date: 04/11/2022
   versions: 10.0.0.17
      issue: TWJ-7863
      desc: Increase length of INVENTORY_ITEM_NUMBER for table SN_UPPER_LEVEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220411b'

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
	
	set @ex = dbo.columnExists('SN_UPPER_LEVEL', 'INVENTORY_ITEM_NUMBER');
	if @ex = 1
	begin
		ALTER TABLE SN_UPPER_LEVEL ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(101);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
