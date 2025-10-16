/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Sandesh
       date: 10/14/2025
   versions: 10.20
      issue: PBI-2434519, SubTask-1 2506375
       desc: MRP Route Revision Field Update - Work Order Tables
             Rename columns: MRP_ROUTE_REV->ROUTING_REVISION, ROUTE_REV->AUDIT_TRAIL_REVISION
             Rename column: WO_ROUTING_TEMPLATE->WORK_ORDER_TEMPLATE_USED
             Remove columns: WO_ROUTING_TEMPLATE_REV, TEMPLATE_ROUTE_REV_USED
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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- ======================================================================
    -- 1. G_WORK_ORDERS Table Changes
    -- ======================================================================

    -- Rename columns
    IF COL_LENGTH('G_WORK_ORDERS','MRP_ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';

    IF COL_LENGTH('G_WORK_ORDERS','ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';

    IF COL_LENGTH('G_WORK_ORDERS','WO_ROUTING_TEMPLATE') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS.WO_ROUTING_TEMPLATE', 'WORK_ORDER_TEMPLATE_USED', 'COLUMN';

    -- Remove columns
    IF COL_LENGTH('G_WORK_ORDERS','WO_ROUTING_TEMPLATE_REV') IS NOT NULL
        ALTER TABLE G_WORK_ORDERS DROP COLUMN WO_ROUTING_TEMPLATE_REV;

    IF COL_LENGTH('G_WORK_ORDERS','TEMPLATE_ROUTE_REV_USED') IS NOT NULL
        ALTER TABLE G_WORK_ORDERS DROP COLUMN TEMPLATE_ROUTE_REV_USED;

    -- ======================================================================
    -- 2. G_WORK_ORDERS_AUDIT Table Changes (mirrors main table)
    -- ======================================================================

    -- Rename columns
    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','MRP_ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';

    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';

    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','WO_ROUTING_TEMPLATE') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDERS_AUDIT.WO_ROUTING_TEMPLATE', 'WORK_ORDER_TEMPLATE_USED', 'COLUMN';

    -- Remove columns
    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','WO_ROUTING_TEMPLATE_REV') IS NOT NULL
        ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN WO_ROUTING_TEMPLATE_REV;

    IF COL_LENGTH('G_WORK_ORDERS_AUDIT','TEMPLATE_ROUTE_REV_USED') IS NOT NULL
        ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN TEMPLATE_ROUTE_REV_USED;

    -- ======================================================================
    -- 3. G_WORK_ORDER_OPERATION_STEPS Table Changes
    -- ======================================================================

    -- Rename column
    IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS','ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';

    -- Drop old indexes
    IF EXISTS (SELECT * FROM sysindexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS2')
        DROP INDEX G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPERATION_STEPS2;

    IF EXISTS (SELECT * FROM sysindexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS6')
        DROP INDEX G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPERATION_STEPS6;

    -- Recreate indexes with new column name
    IF NOT EXISTS (SELECT * FROM sysindexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS2')
        CREATE UNIQUE INDEX G_WORK_ORDER_OPERATION_STEPS2 ON G_WORK_ORDER_OPERATION_STEPS (
            WORK_ORDER,
            ROUTING_SEQUENCE_ID,
            AUDIT_TRAIL_REVISION,
            ROUTING_NUMBER,
            BUSINESS_UNIT
        );

    IF NOT EXISTS (SELECT * FROM sysindexes WHERE name = 'G_WORK_ORDER_OPERATION_STEPS6')
        CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS (
            WORK_ORDER,
            AUDIT_TRAIL_REVISION,
            DEPT_RESPON,
            BUSINESS_UNIT
        );

    -- ======================================================================
    -- 4. STG_WORK_ORDER Table Changes (Staging Table)
    -- ======================================================================

    -- Rename column
    IF COL_LENGTH('STG_WORK_ORDER','MRP_ROUTE_REV') IS NOT NULL
        EXEC sp_rename 'STG_WORK_ORDER.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';

    -- ======================================================================
    -- 5. STG_WORK_ORDER_ROUTE_HEADER Table Changes (Staging Table)
    -- ======================================================================

    -- Remove column
    IF COL_LENGTH('STG_WORK_ORDER_ROUTE_HEADER','WO_ROUTING_TEMPLATE_REV') IS NOT NULL
        ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER DROP COLUMN WO_ROUTING_TEMPLATE_REV;

    PRINT 'm251014a executed successfully'
    PRINT 'Work Order tables updated: MRP_ROUTE_REV->ROUTING_REVISION, ROUTE_REV->AUDIT_TRAIL_REVISION, WO_ROUTING_TEMPLATE->WORK_ORDER_TEMPLATE_USED'
    PRINT 'Indexes recreated: G_WORK_ORDER_OPERATION_STEPS2, G_WORK_ORDER_OPERATION_STEPS6'

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
