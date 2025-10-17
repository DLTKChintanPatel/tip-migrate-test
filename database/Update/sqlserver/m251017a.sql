/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: TIP Technologies
   date: 10/17/2025
   versions: 10.20
   issue: TFS-2434522 JMW-0003.07A
   desc: Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in Work Order tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251017a'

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

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in G_WORK_ORDERS table
    set @ex = dbo.columnExists('G_WORK_ORDERS', 'ROUTING_NUMBER_USED');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED', 'ROUTING_NUMBER_USED', 'COLUMN';
    end;

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in G_WORK_ORDERS_AUDIT table
    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ROUTING_NUMBER_USED');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.TEMPLATE_ROUTE_NUMBER_USED', 'ROUTING_NUMBER_USED', 'COLUMN';
    end;

    -- Rename TEMPLATE_ROUTE_NUMBER_USED to ROUTING_NUMBER_USED in STG_WORK_ORDER_ROUTE_HEADER table
    set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'ROUTING_NUMBER_USED');
    if @ex < 1
    begin
        EXEC sp_rename 'STG_WORK_ORDER_ROUTE_HEADER.TEMPLATE_ROUTE_NUMBER_USED', 'ROUTING_NUMBER_USED', 'COLUMN';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
