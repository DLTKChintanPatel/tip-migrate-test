/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/30/2022
   versions: 10.0.0.17
      issue: TWJ-7773
       desc: Alter SN_BOM_UPPER003 index of SN_BOM_UPPER table
 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220330a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
    -- No script is needed for mssql database.
    -- In m220329b the index is created while renaming the column.
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go