/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: njp
   date: 01/06/2021
   versions: 10.0.0.15
   issue: N/A
   desc: Increase the size of db version field
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210106a'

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

        
        set @ex = dbo.columnExists('G_SETUP', 'DB_UPDATE_REV');
        if @ex > 0
        begin
            ALTER TABLE G_SETUP ALTER COLUMN DB_UPDATE_REV NVARCHAR(15);
        end;
		
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go