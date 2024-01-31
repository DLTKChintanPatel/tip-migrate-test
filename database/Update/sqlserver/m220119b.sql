/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 01/19/2022
    versions: 10.0.0.16
      issue: TWJ-6080
       desc: Add R_STATUS to EXTERNAL_CLOCK_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220119b'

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

        set @ex = dbo.columnExists('EXTERNAL_CLOCK_DATA', 'R_STATUS');
		if @ex < 1
        begin
			ALTER TABLE EXTERNAL_CLOCK_DATA ADD R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A';
        end;
		
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go