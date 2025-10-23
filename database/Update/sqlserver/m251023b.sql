/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh
   date: 10/23/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in Work Order tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251023b'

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

    -- Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in G_WORK_ORDERS table
    set @ex = dbo.columnExists('G_WORK_ORDERS', 'WORK_ORDER_TEMPLATE_USED');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS.WO_ROUTING_TEMPLATE', 'WORK_ORDER_TEMPLATE_USED', 'COLUMN';
        PRINT 'Renamed G_WORK_ORDERS.WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED';
    end
    else
    begin
        PRINT 'Column WORK_ORDER_TEMPLATE_USED already exists in G_WORK_ORDERS, skipping...';
    end;

    -- Rename WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED in G_WORK_ORDERS_AUDIT table
    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'WORK_ORDER_TEMPLATE_USED');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.WO_ROUTING_TEMPLATE', 'WORK_ORDER_TEMPLATE_USED', 'COLUMN';
        PRINT 'Renamed G_WORK_ORDERS_AUDIT.WO_ROUTING_TEMPLATE to WORK_ORDER_TEMPLATE_USED';
    end
    else
    begin
        PRINT 'Column WORK_ORDER_TEMPLATE_USED already exists in G_WORK_ORDERS_AUDIT, skipping...';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
