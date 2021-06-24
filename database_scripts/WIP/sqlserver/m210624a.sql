/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/24/2021
   versions: 10.0.0.16
      issue: TWJ-3063
       desc: Increase the length of Asset_name field, as Tool Family has length 80
       Tables: RI_CRIT_REQ_TOOLS, GT_CRIT_REQ_TOOLS, IP_CRIT_REQ_TOOLS, OP_CRIT_REQ_TOOLS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210624a'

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
		set @ex = dbo.columnExists('RI_CRIT_REQ_TOOLS', 'ASSET_NAME');
    if @ex > 0
		begin
	        ALTER TABLE dbo.RI_CRIT_REQ_TOOLS ALTER COLUMN ASSET_NAME nvarchar(80) NOT NULL;
		end;
		
    set @ex = dbo.columnExists('GT_CRIT_REQ_TOOLS', 'ASSET_NAME');
    if @ex > 0
		begin
	        ALTER TABLE dbo.GT_CRIT_REQ_TOOLS ALTER COLUMN ASSET_NAME nvarchar(80) NOT NULL;
		end;
		
    set @ex = dbo.columnExists('IP_CRIT_REQ_TOOLS', 'ASSET_NAME');
    if @ex > 0
		begin
	        ALTER TABLE dbo.IP_CRIT_REQ_TOOLS ALTER COLUMN ASSET_NAME nvarchar(80) NOT NULL;
		end;
		
    set @ex = dbo.columnExists('OP_CRIT_REQ_TOOLS', 'ASSET_NAME');
    if @ex > 0
		begin
	        ALTER TABLE dbo.OP_CRIT_REQ_TOOLS ALTER COLUMN ASSET_NAME nvarchar(80) NOT NULL;
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
