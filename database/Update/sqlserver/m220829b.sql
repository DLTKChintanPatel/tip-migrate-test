/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/29/2022
   versions: 10.0.0.17
      issue: TWJ-7738
      desc: Add new column RISK_PRIORITY_LOW_RE_EVAL_REQ,  RISK_PRIORITY_MED_RE_EVAL_REQ, RISK_PRIORITY_HIGH_RE_EVAL_REQ, RISK_PRIORITY_EXTR_RE_EVAL_REQ in RSK_TYPE
	         and RSK_TYPE_HIST and Add new column RE_EVAL_REQUIRED in RSK_TASK_PLAN and RSK_TASK_PLAN_HIST.
*/

DECLARE @filename varchar(10)
select @filename = 'm220829b'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.columnExists('RSK_TYPE', 'RISK_PRIORITY_LOW_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_LOW_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE', 'RISK_PRIORITY_MED_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_MED_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE', 'RISK_PRIORITY_HIGH_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_HIGH_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE', 'RISK_PRIORITY_EXTR_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_EXTR_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_LOW_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_MED_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_HIGH_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

    SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_EXTR_RE_EVAL_REQ');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_RE_EVAL_REQ  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

	SET @ex = dbo.columnExists('RSK_TASK_PLAN', 'RE_EVAL_REQUIRED');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_REQUIRED  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

	SET @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RE_EVAL_REQUIRED');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_REQUIRED  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go