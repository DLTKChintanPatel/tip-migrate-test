/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS.
       date: 11/19/2021
    versions: 10.0.0.16
      issue: TWJ-2377
       desc: Empty script file to track whether AM type UI Config layout is updated or not through DB Updater
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211119a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
  -- Empty script file to track whether AM type UI Config layout is updated or not through DB Updater

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
