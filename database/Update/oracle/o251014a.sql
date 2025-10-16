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

-- Check if this script has already run
DECLARE
  l_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO l_count
  FROM g_updates
  WHERE file_name = 'o251014a'
    AND version = '10.20';

  IF l_count > 0 THEN
    DBMS_OUTPUT.PUT_LINE('skipped o251014a - already executed');
    RETURN;
  END IF;

  DBMS_OUTPUT.PUT_LINE('execute o251014a');
END;
/

-- ======================================================================
-- 1. G_WORK_ORDERS Table Changes
-- ======================================================================

-- Rename columns
ALTER TABLE G_WORK_ORDERS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION;
ALTER TABLE G_WORK_ORDERS RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION;
ALTER TABLE G_WORK_ORDERS RENAME COLUMN WO_ROUTING_TEMPLATE TO WORK_ORDER_TEMPLATE_USED;

-- Remove obsolete columns
ALTER TABLE G_WORK_ORDERS DROP COLUMN WO_ROUTING_TEMPLATE_REV;
ALTER TABLE G_WORK_ORDERS DROP COLUMN TEMPLATE_ROUTE_REV_USED;

-- ======================================================================
-- 2. G_WORK_ORDERS_AUDIT Table Changes (mirrors main table)
-- ======================================================================

-- Rename columns
ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION;
ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION;
ALTER TABLE G_WORK_ORDERS_AUDIT RENAME COLUMN WO_ROUTING_TEMPLATE TO WORK_ORDER_TEMPLATE_USED;

-- Remove obsolete columns
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN WO_ROUTING_TEMPLATE_REV;
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN TEMPLATE_ROUTE_REV_USED;

-- ======================================================================
-- 3. G_WORK_ORDER_OPERATION_STEPS Table Changes
-- ======================================================================

-- Drop old indexes before renaming column (indexes reference the column name)
BEGIN
  EXECUTE IMMEDIATE 'DROP INDEX G_WORK_ORDER_OPERATION_STEPS2';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -1418 THEN -- ignore "index does not exist" error
      RAISE;
    END IF;
END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP INDEX G_WORK_ORDER_OPERATION_STEPS6';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -1418 THEN -- ignore "index does not exist" error
      RAISE;
    END IF;
END;
/

-- Rename column
ALTER TABLE G_WORK_ORDER_OPERATION_STEPS RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION;

-- Recreate indexes with new column name
CREATE UNIQUE INDEX G_WORK_ORDER_OPERATION_STEPS2 ON G_WORK_ORDER_OPERATION_STEPS (
  WORK_ORDER,
  ROUTING_SEQUENCE_ID,
  AUDIT_TRAIL_REVISION,
  ROUTING_NUMBER,
  BUSINESS_UNIT
);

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
ALTER TABLE STG_WORK_ORDER RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION;

-- ======================================================================
-- 5. STG_WORK_ORDER_ROUTE_HEADER Table Changes (Staging Table)
-- ======================================================================

-- Remove column
ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER DROP COLUMN WO_ROUTING_TEMPLATE_REV;

-- ======================================================================
-- Record successful execution
-- ======================================================================

INSERT INTO g_updates (file_name, version, update_date)
VALUES ('o251014a', '10.20', SYSDATE);

COMMIT;

-- Display completion message
BEGIN
  DBMS_OUTPUT.PUT_LINE('o251014a executed successfully');
  DBMS_OUTPUT.PUT_LINE('Work Order tables updated: MRP_ROUTE_REV->ROUTING_REVISION, ROUTE_REV->AUDIT_TRAIL_REVISION, WO_ROUTING_TEMPLATE->WORK_ORDER_TEMPLATE_USED');
  DBMS_OUTPUT.PUT_LINE('Indexes recreated: G_WORK_ORDER_OPERATION_STEPS2, G_WORK_ORDER_OPERATION_STEPS6');
END;
/
