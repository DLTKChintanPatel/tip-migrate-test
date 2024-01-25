/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1582
       desc: Add MATL_ALLOC_PROJECT_VALIDATE column to TCM_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200925d'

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

	set @ex = dbo.columnExists('TCM_SETUP', 'MATL_ALLOC_PROJECT_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD MATL_ALLOC_PROJECT_VALIDATE NVARCHAR(1) DEFAULT 'T' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
