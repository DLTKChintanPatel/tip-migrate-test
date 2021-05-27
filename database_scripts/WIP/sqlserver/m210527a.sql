/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 05/27/2021
   versions: 10.0.0.16
   issue: TWJ-1890
   desc: Make INVENTORY_ITEM_ID nullable in STG_INV_TRANSACTIONS
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm2100527a'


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
	
	set @res = dbo.columnExists('STG_INV_TRANSACTIONS', 'INVENTORY_ITEM_ID');
	if @res > 0
	begin
		ALTER TABLE STG_INV_TRANSACTIONS ALTER COLUMN INVENTORY_ITEM_ID NVARCHAR(50) NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go