/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 09/11/2020
   versions: 10.0.0.15
      issue: TWJ-969
       desc: Add date capture and alpha-numeric data capture columns to IP_CRITERIA, IP_CRITERIA_HIST, and IP_NUM_RESULT tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200911b'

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
	
	set @ex = dbo.columnExists('IP_CRITERIA', 'VALIDATE_ALPHANUM_VAL');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA ADD VALIDATE_ALPHANUM_VAL NVARCHAR(1) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA', 'ALPHA_NUMERIC_TARGET');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA ADD ALPHA_NUMERIC_TARGET NVARCHAR(50) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA', 'CONFIGURATION_REPORTABLE');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA ADD CONFIGURATION_REPORTABLE NVARCHAR(1) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'VALIDATE_ALPHANUM_VAL');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA_HIST ADD VALIDATE_ALPHANUM_VAL NVARCHAR(1) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'ALPHA_NUMERIC_TARGET');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA_HIST ADD ALPHA_NUMERIC_TARGET NVARCHAR(50) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CONFIGURATION_REPORTABLE');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA_HIST ADD CONFIGURATION_REPORTABLE NVARCHAR(1) NULL;
	end;

	set @ex = dbo.columnExists('IP_NUM_RESULT', 'DATE_CAPTURE');
	if @ex < 1
	begin
		ALTER TABLE IP_NUM_RESULT ADD DATE_CAPTURE DATETIME NULL;
	end;

	set @ex = dbo.columnExists('IP_NUM_RESULT', 'DATA_COLLECTION');
	if @ex < 1
	begin
		ALTER TABLE IP_NUM_RESULT ADD DATA_COLLECTION NVARCHAR(50) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go