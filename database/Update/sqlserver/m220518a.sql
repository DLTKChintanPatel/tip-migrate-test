/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/18/2022
   versions: 10.0.0.17
      issue: TWJ-7737
       desc: Added TASK_PLAN_MTSN to RSK_TASK_PLAN and RSK_TASK_PLAN_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220518a'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SET @ex = dbo.columnExists('RSK_TASK_PLAN', 'TASK_PLAN_MTSN');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TASK_PLAN ADD TASK_PLAN_MTSN NUMERIC(10, 0);
	END
		
	SET @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'TASK_PLAN_MTSN');
	IF @ex < 1
	BEGIN
		ALTER TABLE RSK_TASK_PLAN_HIST ADD TASK_PLAN_MTSN NUMERIC(10, 0);
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
