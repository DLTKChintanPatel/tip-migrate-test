/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/31/2022
   versions: 10.0.0.17
      issue: TWJ-7101
       desc: Add new fields in RI_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220331a'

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
	
	set @ex = dbo.columnExists('RI_SETUP', 'LOCK_PART_CRIT_CODE_FLD');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD LOCK_PART_CRIT_CODE_FLD nvarchar(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('RI_SETUP', 'PART_CRIT_CODE_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD PART_CRIT_CODE_VALIDATE nvarchar(1) DEFAULT 'O' WITH VALUES;
	end;

    set @ex = dbo.columnExists('RI_SETUP', 'APPLIES_TO_SI_PART_CRIT_CODE');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD APPLIES_TO_SI_PART_CRIT_CODE nvarchar(1) DEFAULT 'F' WITH VALUES;
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go