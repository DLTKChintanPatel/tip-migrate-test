/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/09/2024
   versions: 10.19
      issue: 2114219
       desc: add DM_VIEWER_GRID_CONFIG column in G_SETUP table
       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm241009c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
		set @ex = dbo.columnExists('G_SETUP', 'DM_VIEWER_GRID_CONFIG');
		if @ex < 1
		begin
	        ALTER TABLE G_SETUP ADD DM_VIEWER_GRID_CONFIG nvarchar(max);
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
