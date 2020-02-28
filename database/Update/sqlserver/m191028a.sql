/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/28/2019
   versions: WEB
      issue: 
       desc: New menu item for Work Order Specific Router
 New Fields: 	
*/


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191028a'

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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 681)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (681,'NC',18,119,'F','frmGblRouterRpt','Work Order Specific Router');
	execute update_end_step @p_update_filename = @filename;
end
go

