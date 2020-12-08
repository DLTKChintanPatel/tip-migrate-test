/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 01/16/2020
    versions: 10.0.0.09
      issue: 39045
       desc: Add ALW_RVRS_RVS_CAL and ALW_RVRS_RVS_PM to the GT_PWADMIN table and allow user to Reverse/Revise Calibration and Preventive Maintenance with a Status of 'S' Started.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200116a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	set @ex = dbo.columnExists('GT_PWADMIN', 'ALW_RVRS_RVS_CAL');
	if @ex < 1
	begin
		ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_CAL NVARCHAR(1); 	
	end;
	set @ex = dbo.columnExists('GT_PWADMIN', 'ALW_RVRS_RVS_PM');
	if @ex < 1
	begin
		ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_PM NVARCHAR(1);	
	end;
	 
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200116a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE GT_PWADMIN SET ALW_RVRS_RVS_CAL = 'F' WHERE ALW_RVRS_RVS_CAL IS NULL; 
	UPDATE GT_PWADMIN SET ALW_RVRS_RVS_PM = 'F' WHERE ALW_RVRS_RVS_PM IS NULL; 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go