/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri for Enosis
       date: 10/09/2019
    versions: 10.0.0.06
      issue: TQ-656
       desc: Add Asset Family Option
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191009a'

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
if Not exists (select * from AC_MENU_WEB where MENU_ID = 1036) 
	  INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (754, 'GT', 98, 475, 'F', 'frmGtToolFamily', 'TOOL_FAMILY'); 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;
end
go



