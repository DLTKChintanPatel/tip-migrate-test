/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/31/2022
    versions: 10.0.0.16
      issue: TWJ-7457
       desc: Add ERROR_MSG to EXTERNAL_CLOCK_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220131a'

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

        set @ex = dbo.columnExists('EXTERNAL_CLOCK_DATA', 'ERROR_MSG');
		if @ex < 1
        begin
			ALTER TABLE EXTERNAL_CLOCK_DATA ADD ERROR_MSG NVARCHAR(MAX) NULL;
        end;
		
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go