/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 09/30/2020
   versions: 10.0.0.15
      issue: TWJ-1714
       desc: Add columns INCLUDE_DPMO_CALC into SR_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200930d'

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

	set @ex = dbo.columnExists('SR_SETUP', 'INCLUDE_DPMO_CALC');
	if @ex < 1
	begin
		ALTER TABLE SR_SETUP ADD INCLUDE_DPMO_CALC NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('SR_SETUP_HIST', 'INCLUDE_DPMO_CALC');
	if @ex < 1
	begin
		ALTER TABLE SR_SETUP_HIST ADD INCLUDE_DPMO_CALC NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go