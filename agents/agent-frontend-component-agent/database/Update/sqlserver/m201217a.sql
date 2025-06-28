/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/10/2020
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column length in different tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201217a'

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
        set @ex = dbo.columnExists('G_AUDIT', 'SESSION_NAME');
        if @ex > 0
        begin
            ALTER TABLE G_AUDIT ALTER COLUMN SESSION_NAME NVARCHAR(255);
        end;
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go