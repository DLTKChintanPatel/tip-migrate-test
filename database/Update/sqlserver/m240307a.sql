/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/07/2024
   versions: 10.18
      issue: BUG 2072749
       desc: Make COURSE_ID column of G_SKILLS_TO_EMP_TEST table Nullable
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240307a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

  set @ex = dbo.columnExists('G_SKILLS_TO_EMP_TEST', 'COURSE_ID');
	if @ex > 0
  begin
	    ALTER TABLE G_SKILLS_TO_EMP_TEST ALTER COLUMN COURSE_ID nvarchar(20) NULL;
  end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
