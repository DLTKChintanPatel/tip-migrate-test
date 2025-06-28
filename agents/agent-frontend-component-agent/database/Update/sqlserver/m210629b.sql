/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis.
   date: 06/29/2021
   versions: 10.0.0.16
   issue: TWJ-5484
   desc: Added new Column ERP_PROPERTIES to G_INTERFACE_PROFILE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210629b'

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

        set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'ERP_PROPERTIES');
        if @ex < 1
		begin
				ALTER TABLE G_INTERFACE_PROFILE ADD ERP_PROPERTIES NVARCHAR(MAX);

		end;
       
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go