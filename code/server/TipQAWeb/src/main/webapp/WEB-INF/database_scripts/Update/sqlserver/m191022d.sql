/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 20/10/2019
   versions: WEB
      issue: TQ-1197
       desc: Add MENU in CA Reports
 New Fields: CA_TO_NC_RELATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191022d'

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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 383)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (383,'CA',19,112,'F','frmCaRelaCaToNcRpt','CA to NC Relation');
	execute update_end_step @p_update_filename = @filename;
end
go






