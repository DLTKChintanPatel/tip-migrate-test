/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 10/14/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in Work Order tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251014a'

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

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_WORK_ORDERS table
    set @ex = dbo.columnExists('G_WORK_ORDERS', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in G_WORK_ORDERS_AUDIT table
    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_WORK_ORDER table
    set @ex = dbo.columnExists('STG_WORK_ORDER', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'STG_WORK_ORDER.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_WORK_ORDER_ROUTE_HEADER table
    set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- Rename MRP_ROUTE_REV to ROUTING_REVISION in SN_SPEC_INSTRUCTIONS table
    set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'ROUTING_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
