/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/26/2021
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Add null constraint for PERSONNEL_ID column in STG_PERSONNEL_BUM_JOB column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210126a'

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

        set @ex = dbo.columnExists('STG_PERSONNEL_BUM_JOB', 'PERSONNEL_ID');
        if @ex > 0
        begin
            ALTER TABLE STG_PERSONNEL_BUM_JOB ALTER COLUMN PERSONNEL_ID NVARCHAR(50) NOT NULL;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go