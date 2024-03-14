/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/22/2022
   versions: 10.0.0.17
      issue: TWJ-6397
       desc: Add PROGRAM_CODE_ACCESS column in AC_IDS_BUM_EXT and AC_IDS_BUM_AUDIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220222d'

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

	set @ex = dbo.columnExists('AC_IDS_BUM_EXT', 'PROGRAM_CODE_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_EXT ADD PROGRAM_CODE_ACCESS NVARCHAR(1) DEFAULT 'D' WITH VALUES NOT NULL;
	end;

	set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'PROGRAM_CODE_ACCESS');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD PROGRAM_CODE_ACCESS NVARCHAR(1) DEFAULT 'D' WITH VALUES NOT NULL;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
