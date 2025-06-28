/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/05/2019
   versions: 10.0.0.08
      issue: 38587
       desc: Add menu item control for sample adjustment
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191205a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	UPDATE AC_MENU_WEB SET MODULE_SEQ = 4 WHERE MENU_ID = 955;

	if Not exists (select * from AC_MENU_WEB where MENU_ID = 1067)
	 INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC ) VALUES (1067, 'MD', 3, 953, 'F', 'frmAdjustLevel', 'ADJUSTMENT_LEVELS');
	
	execute update_end_step @p_update_filename = @filename;
end
go






