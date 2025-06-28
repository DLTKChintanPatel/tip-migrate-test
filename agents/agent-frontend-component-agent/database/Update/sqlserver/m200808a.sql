/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/08/2020
   versions: 10.0.0.14
      issue: TWJ-721
       desc: Increase LAST_ESC_LOGINID Length in G_SKILLS_TO_EMP
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200808a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	ALTER TABLE G_SKILLS_TO_EMP ALTER COLUMN LAST_ESC_LOGINID NVARCHAR(20);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
