/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/DD/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Add column ALW_SCHEDULE_STAT_IMPACT_APQ to the G_TASK_CODE, 
            Add columns SCHEDULE_AUTOMATION and TIME_OF_DAY_TO_RUN to APQ_TYPE and APQ_TYPE_HIST,
            Add column  SCHEDULE_STATUS to APQ_TASK_PLAN and APQ_TASK_PLAN_HIST,
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2104DDx'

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
	
	set @ex = dbo.columnExists('G_TASK_CODE', 'ALW_SCHEDULE_STAT_IMPACT_APQ');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD ALW_SCHEDULE_STAT_IMPACT_APQ NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'SCHEDULE_AUTOMATION');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE ADD SCHEDULE_AUTOMATION NVARCHAR(1) DEFAULT 'M' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TYPE', 'TIME_OF_DAY_TO_RUN');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE ADD TIME_OF_DAY_TO_RUN NVARCHAR(11);
	end;
	
	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'SCHEDULE_AUTOMATION');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD SCHEDULE_AUTOMATION NVARCHAR(1) DEFAULT 'M' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'TIME_OF_DAY_TO_RUN');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD TIME_OF_DAY_TO_RUN NVARCHAR(11);
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'SCHEDULE_STATUS');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD SCHEDULE_STATUS NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'SCHEDULE_STATUS');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD SCHEDULE_STATUS NVARCHAR(8);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go