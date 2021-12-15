/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: 10.0.0.16
      issue: TWJ-2109
       desc: Update RSK_TASK_PLAN_HIST set RSK_TASK_PLAN_PK to 0 for NULL data
			 Update RSK_TASK_PLAN_HIST modify RSK_TASK_PLAN_PK to NOT NULL
*/

DECLARE @filename varchar(10)
select @filename = 'm211215g'
DECLARE @res int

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
	
	SET @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RSK_TASK_PLAN_PK');
	IF @ex > 0
	BEGIN
		UPDATE RSK_TASK_PLAN_HIST 
		SET RSK_TASK_PLAN_HIST.RSK_TASK_PLAN_PK = RSK_TASK_PLAN.RSK_TASK_PLAN_PK
		FROM RSK_TASK_PLAN_HIST
		JOIN RSK_TASK_PLAN ON RSK_TASK_PLAN.TPSN = RSK_TASK_PLAN_HIST.TPSN AND RSK_TASK_PLAN.BUSINESS_UNIT = RSK_TASK_PLAN_HIST.BUSINESS_UNIT
		WHERE RSK_TASK_PLAN_HIST.RSK_TASK_PLAN_PK IS NULL;

		UPDATE RSK_TASK_PLAN_HIST SET RSK_TASK_PLAN_PK = 0 WHERE RSK_TASK_PLAN_PK IS NULL;
	END;
	
	SET @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'RSK_TASK_PLAN_PK');
	IF @ex > 0
	BEGIN			
		ALTER TABLE RSK_TASK_PLAN_HIST ALTER COLUMN RSK_TASK_PLAN_PK numeric(10,0) NOT NULL;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go