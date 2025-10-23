/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 10/23/2025
   versions: 10.20
   issue: TFS-2506375, SUBTASK1
   desc: Rename ROUTE_REV to AUDIT_TRAIL_REVISION in Work Order tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251023a'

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

    -- Update extended property for G_WORK_ORDERS.AUDIT_TRAIL_REVISION
    IF EXISTS (SELECT * FROM sys.extended_properties
               WHERE major_id = OBJECT_ID('G_WORK_ORDERS')
               AND minor_id = (SELECT column_id FROM sys.columns
                              WHERE object_id = OBJECT_ID('G_WORK_ORDERS')
                              AND name = 'AUDIT_TRAIL_REVISION')
               AND name = 'MS_Description')
    BEGIN
        EXEC sys.sp_dropextendedproperty
            @name = N'MS_Description',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'G_WORK_ORDERS',
            @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    END

    EXEC sys.sp_addextendedproperty
        @name = N'MS_Description',
        @value = N'Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.',
        @level0type = N'SCHEMA', @level0name = 'dbo',
        @level1type = N'TABLE',  @level1name = 'G_WORK_ORDERS',
        @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    PRINT 'Updated description for G_WORK_ORDERS.AUDIT_TRAIL_REVISION';

    -- Update extended property for G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION
    IF EXISTS (SELECT * FROM sys.extended_properties
               WHERE major_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS')
               AND minor_id = (SELECT column_id FROM sys.columns
                              WHERE object_id = OBJECT_ID('G_WORK_ORDER_OPERATION_STEPS')
                              AND name = 'AUDIT_TRAIL_REVISION')
               AND name = 'MS_Description')
    BEGIN
        EXEC sys.sp_dropextendedproperty
            @name = N'MS_Description',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'G_WORK_ORDER_OPERATION_STEPS',
            @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    END

    EXEC sys.sp_addextendedproperty
        @name = N'MS_Description',
        @value = N'Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.',
        @level0type = N'SCHEMA', @level0name = 'dbo',
        @level1type = N'TABLE',  @level1name = 'G_WORK_ORDER_OPERATION_STEPS',
        @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    PRINT 'Updated description for G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION';

    -- Update extended property for G_WORK_ORDERS_AUDIT.AUDIT_TRAIL_REVISION
    IF EXISTS (SELECT * FROM sys.extended_properties
               WHERE major_id = OBJECT_ID('G_WORK_ORDERS_AUDIT')
               AND minor_id = (SELECT column_id FROM sys.columns
                              WHERE object_id = OBJECT_ID('G_WORK_ORDERS_AUDIT')
                              AND name = 'AUDIT_TRAIL_REVISION')
               AND name = 'MS_Description')
    BEGIN
        EXEC sys.sp_dropextendedproperty
            @name = N'MS_Description',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'G_WORK_ORDERS_AUDIT',
            @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    END

    EXEC sys.sp_addextendedproperty
        @name = N'MS_Description',
        @value = N'Audit Trail Revision: The current routing header revision number. This is an incrementing counter that tracks changes to the work order routing.',
        @level0type = N'SCHEMA', @level0name = 'dbo',
        @level1type = N'TABLE',  @level1name = 'G_WORK_ORDERS_AUDIT',
        @level2type = N'COLUMN', @level2name = 'AUDIT_TRAIL_REVISION';
    PRINT 'Updated description for G_WORK_ORDERS_AUDIT.AUDIT_TRAIL_REVISION';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
