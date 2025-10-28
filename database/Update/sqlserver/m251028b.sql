/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2506384
   desc: Add ROUTING_REVISION column to Manufacturing Plan tables (renamed from MRP_ROUTE_REV)
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251028b'

    execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN table
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_MANUFACTURING_PLAN.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN_AUDIT table
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_MANUFACTURING_PLAN_AUDIT.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
