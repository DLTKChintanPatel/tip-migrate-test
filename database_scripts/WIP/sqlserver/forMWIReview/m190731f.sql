/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: Add new menu for CA Notification Templates
 New Fields:  
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190731f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1031)
		INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1031, 'CA', 64, 3, 50, 416, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE', 1, 'F', 'ALL', 'T', 'F');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go