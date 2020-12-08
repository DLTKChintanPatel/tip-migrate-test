/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: Add new parameter for SN_SETUP_EXT
 New Fields: INVENTORY_ITEM_NUMBER_VALIDATE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190613d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('SN_SETUP_EXT', 'INVENTORY_ITEM_NUMBER_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE SN_SETUP_EXT ADD INVENTORY_ITEM_NUMBER_VALIDATE nvarchar(1) DEFAULT('O') NOT NULL;	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
