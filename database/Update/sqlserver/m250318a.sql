/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: ENOSIS.
       date: 03/18/2025
    versions: 10.19
      issue: 2319932
       desc: Empty script file to migrate Nc Types imported in MBU Bu to Child Bu through DB Updater. All changes are in DBUpdater code base.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250318a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
  -- Empty script file to migrate Nc Types imported in MBU Bu to Child Bu through DB Updater. All changes are in DBUpdater code base.

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
