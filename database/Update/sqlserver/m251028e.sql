/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename ROUTE_REV to AUDIT_TRAIL_REVISION in Work Order tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251028e'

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

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDERS table
    set @ex = dbo.columnExists('G_WORK_ORDERS', 'AUDIT_TRAIL_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';
        PRINT 'Renamed G_WORK_ORDERS.ROUTE_REV to AUDIT_TRAIL_REVISION';
    end
    else
    begin
        PRINT 'Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDERS, skipping...';
    end;

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDER_OPERATION_STEPS table
    set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'AUDIT_TRAIL_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';
        PRINT 'Renamed G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV to AUDIT_TRAIL_REVISION';
    end
    else
    begin
        PRINT 'Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDER_OPERATION_STEPS, skipping...';
    end;

    -- Rename ROUTE_REV to AUDIT_TRAIL_REVISION in G_WORK_ORDERS_AUDIT table
    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'AUDIT_TRAIL_REVISION');
    if @ex < 1
    begin
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';
        PRINT 'Renamed G_WORK_ORDERS_AUDIT.ROUTE_REV to AUDIT_TRAIL_REVISION';
    end
    else
    begin
        PRINT 'Column AUDIT_TRAIL_REVISION already exists in G_WORK_ORDERS_AUDIT, skipping...';
    end;

    -- Drop and recreate indexes that reference ROUTE_REV in G_WORK_ORDER_OPERATION_STEPS
    IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS2' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
    BEGIN
        DROP INDEX G_WORK_ORDER_OPERATION_STEPS2 ON G_WORK_ORDER_OPERATION_STEPS;
        PRINT 'Dropped index G_WORK_ORDER_OPERATION_STEPS2';
    END

    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS2' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
    BEGIN
        CREATE UNIQUE INDEX G_WORK_ORDER_OPERATION_STEPS2 ON G_WORK_ORDER_OPERATION_STEPS (WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, AUDIT_TRAIL_REVISION, BUSINESS_UNIT);
        PRINT 'Recreated index G_WORK_ORDER_OPERATION_STEPS2 with AUDIT_TRAIL_REVISION';
    END

    IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS6' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
    BEGIN
        DROP INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS;
        PRINT 'Dropped index G_WORK_ORDER_OPERATION_STEPS6';
    END

    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS6' AND object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS'))
    BEGIN
        CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, STEP_ORDER_DESC, AUDIT_TRAIL_REVISION);
        PRINT 'Recreated index G_WORK_ORDER_OPERATION_STEPS6 with AUDIT_TRAIL_REVISION';
    END

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
