/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/02/2022
   versions: 10.0.0.17
   issue: TWJ-8052
   desc: Add APPROVED_BY, APPROVAL_REQUIRED and DATE_APPROVED into APQ_TASK_PLAN_HIST table 
				and Make not-null TASK_APPROVAL_REQUIRED of G_TASK_CODE.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220602a'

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
			
			set @ex = dbo.columnExists('G_TASK_CODE', 'TASK_APPROVAL_REQUIRED');
			if @ex = 1
			begin
				UPDATE G_TASK_CODE SET TASK_APPROVAL_REQUIRED = 'F' where TASK_APPROVAL_REQUIRED is null;
				ALTER TABLE G_TASK_CODE ALTER COLUMN TASK_APPROVAL_REQUIRED NVARCHAR(1) NOT NULL;
			end;
		  
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go