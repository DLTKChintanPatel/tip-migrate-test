/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 03/16/2020
   versions: 10.0.0.11
      issue: 39743
       desc: Removing Commodity Code from NC mega menu
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200316c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	delete from AC_MENU_WEB where MENU_ITEM = 'frmGCommCode' and MODULE_TYPE = 'NC';

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
