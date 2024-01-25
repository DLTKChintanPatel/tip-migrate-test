/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 01/12/2021
   versions: 10.0.0.15
   issue: TWJ-2801
   desc: Remove L_LIMIT_EDIT_USER_TO_CHANGE_IN column from AC_ITEM_MASTER_UI_CONFIG table 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210112a'
DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
        
    set @ex = dbo.columnExists('AC_ITEM_MASTER_UI_CONFIG', 'L_LIMIT_EDIT_USER_TO_CHANGE_IN');
	if @ex > 0
	begin
		ALTER TABLE AC_ITEM_MASTER_UI_CONFIG DROP COLUMN L_LIMIT_EDIT_USER_TO_CHANGE_IN;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go