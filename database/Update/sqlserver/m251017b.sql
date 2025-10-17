/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: TIP Technologies
   date: 10/17/2025
   versions: 10.20
   issue: TFS-2434522 JMW-0003.06
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in Work Order and Staging tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251017b'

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

    -- G_WORK_ORDERS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('G_WORK_ORDERS','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'G_WORK_ORDERS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'G_WORK_ORDERS.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'G_WORK_ORDERS.MRP_ROUTE_REV does not exist - skipping';
    END

    -- G_WORK_ORDERS_AUDIT table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV does not exist - skipping';
    END

    -- STG_WORK_ORDER table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('STG_WORK_ORDER','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'STG_WORK_ORDER.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'STG_WORK_ORDER.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'STG_WORK_ORDER.MRP_ROUTE_REV does not exist - skipping';
    END

    -- STG_WORK_ORDER_ROUTE_HEADER table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('STG_WORK_ORDER_ROUTE_HEADER','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'STG_WORK_ORDER_ROUTE_HEADER.MRP_ROUTE_REV does not exist - skipping';
    END

    -- STG_ROUTE_CODE table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('STG_ROUTE_CODE','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'STG_ROUTE_CODE.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'STG_ROUTE_CODE.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'STG_ROUTE_CODE.MRP_ROUTE_REV does not exist - skipping';
    END

    -- SN_SPEC_INSTRUCTIONS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    IF COL_LENGTH('SN_SPEC_INSTRUCTIONS','MRP_ROUTE_REV') IS NOT NULL
    BEGIN
        EXEC sp_rename 'SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV renamed to ROUTING_REVISION';
    END
    ELSE
    BEGIN
        PRINT 'SN_SPEC_INSTRUCTIONS.MRP_ROUTE_REV does not exist - skipping';
    END

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
