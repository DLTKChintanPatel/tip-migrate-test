/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/15/2020
   versions: 10.0.0.15
      issue: TWJ-1748
       desc: Moved menu item access for Task Code from DM to MD
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200915b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	UPDATE AC_MENU_WEB SET MENU_ID = 1081, MODULE_TYPE = 'MD', PARENT_MENU_ID = 953, MODULE_SEQ = 70 WHERE MENU_ID = 952 AND MODULE_TYPE = 'DM';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
