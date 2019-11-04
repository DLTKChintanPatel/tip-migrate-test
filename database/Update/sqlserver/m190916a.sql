/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/16/2019
    versions: WEB
      issue: 
       desc: Change Job Type back to Job Code
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190916a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.05';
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
	UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = 'Job Code' WHERE MENU_ID = 619;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go

   