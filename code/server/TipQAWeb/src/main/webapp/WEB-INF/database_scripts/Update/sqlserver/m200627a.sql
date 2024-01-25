/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 27/06/2020
   versions: WEB
      issue: TWJ-38
       desc: Add MENU for IP In-Process Inspection Maintenance
 New Fields: INPROCESS_INSPECTION_MAINTENANCE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200627a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 1073)
		INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	   		VALUES (1073,'IP',20,121,'F','frmIpRecord','INPROCESS_INSPECTION_MAINTENANCE');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end