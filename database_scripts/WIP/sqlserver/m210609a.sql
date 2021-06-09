/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 06/09/2021
   versions: 10.0.0.16
      issue: TWJ-5392
       desc: Added ENABLED_SECURED_FILE_SYSTEM to G_SETUP
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210609a'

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
		set @ex = dbo.columnExists('G_SETUP', 'ENABLE_SECURED_FILE_ACCESS');
        if @ex < 1
		begin
	        ALTER TABLE G_SETUP ADD ENABLE_SECURED_FILE_ACCESS NVARCHAR(1) DEFAULT 'F' WITH VALUES;
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
