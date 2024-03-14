/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 06/30/2021
   versions: 10.0.0.16
      issue: TWJ-2052
       desc: TIPQA WEB: CSV File doesn't download, and should print as it is configured in the grid - Adding report grid config to sn setup
       Tables: SN_SETUP_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210630c'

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
		set @ex = dbo.columnExists('SN_SETUP_EXT', 'TRACE_REPORT_CONFIG');
    if @ex < 1
		begin
	        ALTER TABLE SN_SETUP_EXT ADD TRACE_REPORT_CONFIG varchar(max);
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
