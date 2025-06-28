/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/07/2020
   versions: 10.0.0.15
   issue: TWJ-1843
   desc: Update PERCENT_COMPLETE column and Add RISK_DESC and RISK_MITIGATIONS to APQ_TASK_PLAN and APQ_TASK_PLAN_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201007a'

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
		
	ALTER TABLE APQ_TASK_PLAN ALTER COLUMN PERCENT_COMPLETE numeric(4,1);
	ALTER TABLE APQ_TASK_PLAN_HIST ALTER COLUMN PERCENT_COMPLETE numeric(4,1);

  set @ex = dbo.columnExists('APQ_TASK_PLAN', 'RISK_DESC');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD RISK_DESC nvarchar(60);
	end;

  set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'RISK_DESC');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_DESC nvarchar(60);
	end;

  set @ex = dbo.columnExists('APQ_TASK_PLAN', 'RISK_MITIGATIONS');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD RISK_MITIGATIONS nvarchar(60);
	end;

  set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'RISK_MITIGATIONS');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_MITIGATIONS nvarchar(60);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go