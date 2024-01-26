/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/22/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Rename Columns RISK_MANAGEMENT to FAILURE_MODE,RSK_REQUIRED TO CA_REQUIRED, RSKNUMBER TO CANUMBER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex1 int
DECLARE @ex2 int
select @filename = 'm210622i'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RISK_MANAGEMENT');
	if @ex = 1
	begin
		EXEC sp_rename 'RSK_TASK_PLAN.RISK_MANAGEMENT', 'FAILURE_MODE', 'COLUMN';
	end;

	set @ex1 = dbo.columnExists('RSK_TASK_PLAN', 'RSK_REQUIRED');
	if @ex1 = 1
	begin
		EXEC sp_rename 'RSK_TASK_PLAN.RSK_REQUIRED', 'CA_REQUIRED', 'COLUMN';
	end;

	set @ex2 = dbo.columnExists('RSK_TASK_PLAN', 'RSKNUMBER');
	if @ex2 = 1
	begin
		EXEC sp_rename 'RSK_TASK_PLAN.RSKNUMBER', 'CANUMBER', 'COLUMN';
	end;

-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go