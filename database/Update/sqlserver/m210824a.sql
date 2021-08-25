/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 08/013/2021
   versions: WEB
      issue: TWJ-860
       desc: Updating RSK Task Plan Table	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210824a'
DECLARE @ex int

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
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'FUNCTIONS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN FUNCTIONS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'REQUIREMENTS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN REQUIREMENTS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'FAILURE_MODE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN FAILURE_MODE;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'EFFECTS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN EFFECTS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'CLASS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN CLASS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'CAUSES');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN CAUSES;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DETECTION_CONTROL');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN DETECTION_CONTROL;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DETECTION');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN DETECTION;
	end;
	
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RPN');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN RPN;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_SEVERITY');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_SEVERITY;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_OCCURRENCE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_OCCURRENCE;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_DETECTION');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_DETECTION;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_RPN');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_RPN;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'SEVERITY');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN SEVERITY;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RISK');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RISK NVARCHAR(30);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'PT_AREAS_OF_IMP');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD PT_AREAS_OF_IMP NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'SEVERITY');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD SEVERITY NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'LIKELIHOOD');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD LIKELIHOOD NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RISK_IMPACT');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RISK_IMPACT NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RISK_RATIO');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RISK_RATIO numeric(10,0);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_SEVERITY');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_SEVERITY NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_LIKELIHOOD');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_LIKELIHOOD NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_RISK_IMPACT');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_RISK_IMPACT NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_RISK_RATIO');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_RISK_RATIO numeric(10,0);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN ADD OWNER NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'PREVENTION_CONTROL');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN PREVENTION_CONTROL;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN', 'OCCURRENCE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN DROP COLUMN OCCURRENCE;
	end;
	
	-- Task Plan Hist
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'FUNCTIONS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN FUNCTIONS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'REQUIREMENTS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN REQUIREMENTS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'FAILURE_MODE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN FAILURE_MODE;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'EFFECTS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN EFFECTS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'CLASS');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN CLASS;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'CAUSES');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN CAUSES;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DETECTION_CONTROL');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN DETECTION_CONTROL;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DETECTION');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN DETECTION;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'OCCURRENCE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN OCCURRENCE;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RPN');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RPN;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_SEVERITY');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_SEVERITY;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_OCCURRENCE');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_OCCURRENCE;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_DETECTION');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_DETECTION;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_RPN');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_RPN;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'SEVERITY');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN SEVERITY;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RISK');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK NVARCHAR(30);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'PT_AREAS_OF_IMP');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD PT_AREAS_OF_IMP NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'SEVERITY');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD SEVERITY NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'LIKELIHOOD');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD LIKELIHOOD NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RISK_IMPACT');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK_IMPACT NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RISK_RATIO');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK_RATIO numeric(10,0);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_SEVERITY');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_SEVERITY NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_LIKELIHOOD');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_LIKELIHOOD NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_RISK_IMPACT');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_RISK_IMPACT NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_RISK_RATIO');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_RISK_RATIO numeric(10,0);
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'PREVENTION_CONTROL');
	if @ex > 0
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN PREVENTION_CONTROL;
	end;
	
	set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'OWNER');
	if @ex < 1
	begin
		ALTER TABLE RSK_TASK_PLAN_HIST ADD OWNER NVARCHAR(8);
	end;
	
		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
