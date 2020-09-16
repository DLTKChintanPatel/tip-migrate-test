/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/15/2020
   versions: 10.0.0.15
      issue: TWJ-1748
       desc: Add columns APPLIES_TO_APQ, HEADER and RISK_ASSESSMENT_REQ into G_TASK_CODE table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200915c'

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

	set @ex = dbo.columnExists('G_TASK_CODE', 'APPLIES_TO_APQ');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD APPLIES_TO_APQ NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('G_TASK_CODE', 'HEADER');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD HEADER NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('G_TASK_CODE', 'RISK_ASSESSMENT_REQ');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD RISK_ASSESSMENT_REQ NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
