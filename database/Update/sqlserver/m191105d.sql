/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/5/2019
    versions: 10.0.0.07
      issue: 
       desc: Add menu item for AM Notification Template
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191105d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 1065)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (1065, 'AM', 39, 472, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE');
	
	execute update_end_step @p_update_filename = @filename;
end
go

