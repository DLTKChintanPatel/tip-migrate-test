/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/28/2024
    versions: 10.19
      issue: 1980366, 2255557
       desc: Fixing the name of an executed script in SQL_UPDATE table for Oracle DB(s)
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200106a'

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
    -- This is a dummy script of o241028a. This script is only required for Oracle.
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go