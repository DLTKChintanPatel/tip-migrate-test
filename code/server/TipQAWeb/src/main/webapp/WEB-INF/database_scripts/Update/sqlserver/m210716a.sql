/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/16/2021
    versions: '10.0.0.16'
       issue: TWJ-2469
       desc: Remove duplicate Export License menu item from AC>MENU ITEM ACCESS> for module: AC
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210716a'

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
	Delete From AC_MENU_WEB Where MENU_ID = 1024;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
	
end
go
