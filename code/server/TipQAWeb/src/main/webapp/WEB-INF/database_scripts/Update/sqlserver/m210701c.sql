/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis.
   date: 07/01/2021
   versions: 10.0.0.16
   issue: TWJ-1454
   desc: Increased MRP_VERSION column length to 50 in G_INTERFACE_PROFILE and G_BUSINESS_UNIT table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210701c'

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

        set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'MRP_VERSION');
		if @ex > 0
		begin
	        ALTER TABLE G_INTERFACE_PROFILE ALTER COLUMN MRP_VERSION NVARCHAR(50);
		end;
		
		set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'MRP_VERSION');
		if @ex > 0
		begin
	        ALTER TABLE G_BUSINESS_UNIT ALTER COLUMN MRP_VERSION NVARCHAR(50);
		end;
       
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go