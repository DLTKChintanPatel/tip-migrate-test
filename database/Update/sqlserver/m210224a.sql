/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/24/2021
   versions: 10.0.0.16
      issue: TWJ-3760
       desc: Add TREAT_INVENTORY_AS_SINGLE_ITEM column to G_ITEM_MASTER_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210224a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'TREAT_INVENTORY_AS_SINGLE_ITEM');
	if @ex = 0
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD TREAT_INVENTORY_AS_SINGLE_ITEM NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




