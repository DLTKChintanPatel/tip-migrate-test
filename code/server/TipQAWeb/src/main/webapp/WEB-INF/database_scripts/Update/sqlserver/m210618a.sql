/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: TIP Engg.
   date: 06/18/2021
   versions: 10.0.0.16
   issue: TWJ-2007
   desc: Set Work Order Nullable in STG_REPAIR ORDER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210618a'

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
		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'WORK_ORDER');
		if @ex > 0
		begin
			ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN WORK_ORDER NVARCHAR(50) NULL;
		end;
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go