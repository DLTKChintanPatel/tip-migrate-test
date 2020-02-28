/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/28/2019
    versions: WEB
      issue: 
       desc: Add RI Warning menu option
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190925b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
    if Not exists (select * from AC_MENU_WEB where MENU_ID = 36)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (36,'RI',10,0,'M','','Reports');
    if Not exists (select * from AC_MENU_WEB where MENU_ID = 1034)	
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (1034,'RI',99,36,'F','frmRiWarning','RI Warning');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;
end
go
