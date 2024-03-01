/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/01/2024
   versions: 10.18
      issue: 2079359
       desc: Updating PARENT_MENU_ID and MODULE_SEQ columns of AC_MENU_WEB table for Consumable Transaction menu item.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @moduleSeqCnt int
select @filename = 'm240301a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	set @ex = dbo.columnExists('AC_MENU_WEB', 'PARENT_MENU_ID');
	if @ex >= 1
	begin
	  SELECT @moduleSeqCnt = MAX(MODULE_SEQ) FROM AC_MENU_WEB WHERE MODULE_TYPE = 'GT';

	  SET @moduleSeqCnt = @moduleSeqCnt + 1;

	  UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 1156, MODULE_SEQ = @moduleSeqCnt WHERE MENU_ID = 1155;

	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go