/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: WEB
      issue: TQ-583
       desc: Update MENU_ITEM_DESC in AC_MENU
 New Fields:  
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190910b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	UPDATE AC_MENU SET MENU_ITEM_DESC = 'TCM_PARAMETERS' WHERE MENU_ID = '1011';

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
