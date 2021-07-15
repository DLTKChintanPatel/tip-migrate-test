/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Riley
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5506
   desc: Risk Assessment Requirement is not listed in Task Plan
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210714e'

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

        set @ex = dbo.columnExists('APQ_TASK_PLAN', 'RISK_ASSESSMENT_REQ');
        if @ex < 1
		begin
			ALTER TABLE APQ_TASK_PLAN ADD RISK_ASSESSMENT_REQ nvarchar(1) DEFAULT ('F') NOT NULL;
		end;
		
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'RISK_ASSESSMENT_REQ');
        if @ex < 1
		begin
			ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_ASSESSMENT_REQ nvarchar(1) DEFAULT ('F') NOT NULL;
		end;
       
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go