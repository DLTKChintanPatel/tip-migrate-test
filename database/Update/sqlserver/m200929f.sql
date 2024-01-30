/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 29/09/2020
   versions: 10.0.0.15
      issue: TWJ-1838
       desc: Moved menu item access for Category Code from CA to MD
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200929f'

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
    
  UPDATE AC_MENU_WEB SET MODULE_TYPE = 'MD', PARENT_MENU_ID = 953, MODULE_SEQ = 5, MENU_ITEM = 'frmGCategoryCode', MENU_ITEM_DESC = 'Category Code' WHERE MENU_ID = 441 AND MODULE_TYPE = 'CA';

  UPDATE AC_MODULE_ACCESS SET MODULE_TYPE = 'MD' WHERE MENU_ID = 441 AND MODULE_TYPE = 'CA';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
