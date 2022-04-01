/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7446
       desc: New column ALLOW_PERFORM_TASK_APPROVAL in table APQ_PWADMIN
			 New column TASK_APPROVAL_REQUIRED in table G_TASK_CODE
			 New columns APPROVAL_REQUIRED, APPROVED_BY, DATE_APPROVED in table APQ_TASK_PLAN
			 New columns APPROVAL_REQUIRED, APPROVED_BY, DATE_APPROVED in table APQ_TASK_PLAN_HIST
*/

DECLARE @filename varchars(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220401a'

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

	set @ex = dbo.columnExists('APQ_PWADMIN', 'ALLOW_PERFORM_TASK_APPROVAL');
	if @ex < 1
	begin
		ALTER TABLE APQ_PWADMIN ADD ALLOW_PERFORM_TASK_APPROVAL NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_TASK_CODE', 'TASK_APPROVAL_REQUIRED');
	if @ex < 1
	begin
		ALTER TABLE G_TASK_CODE ADD TASK_APPROVAL_REQUIRED NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'APPROVAL_REQUIRED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD APPROVAL_REQUIRED NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'APPROVED_BY');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD APPROVED_BY NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD DATE_APPROVED DATETIME;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'APPROVAL_REQUIRED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD APPROVAL_REQUIRED NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'APPROVED_BY');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD APPROVED_BY NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD DATE_APPROVED DATETIME;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go