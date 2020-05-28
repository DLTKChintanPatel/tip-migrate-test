/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1188
       desc: Add MENU in CA Reports
 New Fields: CA_TO_AM_RELATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191016e'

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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 595)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	VALUES (595,'CA',17,112,'F','frmCaRelaCaToAmRpt','CA to AM Relation');
	
	execute update_end_step @p_update_filename = @filename;
end
go

