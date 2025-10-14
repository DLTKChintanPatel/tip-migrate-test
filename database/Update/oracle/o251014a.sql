/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Sandesh
       date: 10/14/2025
   versions: 10.20
      issue: PBI-2434519, SubTask-1 2506375
       desc: MRP Route Revision Field Update - Work Order Tables
             Rename columns: MRP_ROUTE_REV->ROUTING_REVISION, ROUTE_REV->AUDIT_TRAIL_REVISION
             Rename column: WO_ROUTING_TEMPLATE->WO_TEMPLATE_ROUTE_CODE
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

-- Add new columns
ALTER TABLE G_WORK_ORDERS ADD ROUTING_REVISION VARCHAR2(20);
ALTER TABLE G_WORK_ORDERS ADD AUDIT_TRAIL_REVISION NUMBER(10);
ALTER TABLE G_WORK_ORDERS ADD WO_TEMPLATE_ROUTE_CODE VARCHAR2(50);

-- Migrate data from old columns to new columns
UPDATE G_WORK_ORDERS SET
  ROUTING_REVISION = MRP_ROUTE_REV,
  AUDIT_TRAIL_REVISION = ROUTE_REV,
  WO_TEMPLATE_ROUTE_CODE = WO_ROUTING_TEMPLATE
WHERE MRP_ROUTE_REV IS NOT NULL
   OR ROUTE_REV IS NOT NULL
   OR WO_ROUTING_TEMPLATE IS NOT NULL;

COMMIT;

-- Drop old columns
ALTER TABLE G_WORK_ORDERS DROP COLUMN MRP_ROUTE_REV;
ALTER TABLE G_WORK_ORDERS DROP COLUMN ROUTE_REV;
ALTER TABLE G_WORK_ORDERS DROP COLUMN WO_ROUTING_TEMPLATE;
ALTER TABLE G_WORK_ORDERS DROP COLUMN WO_ROUTING_TEMPLATE_REV;
ALTER TABLE G_WORK_ORDERS DROP COLUMN TEMPLATE_ROUTE_REV_USED;

-- ======================================================================
-- 2. G_WORK_ORDERS_AUDIT Table Changes (mirrors main table)
-- ======================================================================

-- Add new columns
ALTER TABLE G_WORK_ORDERS_AUDIT ADD ROUTING_REVISION VARCHAR2(20);
ALTER TABLE G_WORK_ORDERS_AUDIT ADD AUDIT_TRAIL_REVISION NUMBER(10);
ALTER TABLE G_WORK_ORDERS_AUDIT ADD WO_TEMPLATE_ROUTE_CODE VARCHAR2(50);

-- Migrate data from old columns to new columns
UPDATE G_WORK_ORDERS_AUDIT SET
  ROUTING_REVISION = MRP_ROUTE_REV,
  AUDIT_TRAIL_REVISION = ROUTE_REV,
  WO_TEMPLATE_ROUTE_CODE = WO_ROUTING_TEMPLATE
WHERE MRP_ROUTE_REV IS NOT NULL
   OR ROUTE_REV IS NOT NULL
   OR WO_ROUTING_TEMPLATE IS NOT NULL;

COMMIT;

-- Drop old columns
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN MRP_ROUTE_REV;
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN ROUTE_REV;
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN WO_ROUTING_TEMPLATE;
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN WO_ROUTING_TEMPLATE_REV;
ALTER TABLE G_WORK_ORDERS_AUDIT DROP COLUMN TEMPLATE_ROUTE_REV_USED;

-- ======================================================================
-- 3. G_WORK_ORDER_OPERATION_STEPS Table Changes
-- ======================================================================

-- Add new column
ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD AUDIT_TRAIL_REVISION NUMBER(10);

-- Migrate data from old column to new column
UPDATE G_WORK_ORDER_OPERATION_STEPS
SET AUDIT_TRAIL_REVISION = ROUTE_REV
WHERE ROUTE_REV IS NOT NULL;

COMMIT;

-- Drop old indexes before dropping column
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

-- Drop old column
ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN ROUTE_REV;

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

-- Add new column
ALTER TABLE STG_WORK_ORDER ADD ROUTING_REVISION VARCHAR2(20);

-- Migrate data from old column to new column
UPDATE STG_WORK_ORDER
SET ROUTING_REVISION = MRP_ROUTE_REV
WHERE MRP_ROUTE_REV IS NOT NULL;

COMMIT;

-- Drop old column
ALTER TABLE STG_WORK_ORDER DROP COLUMN MRP_ROUTE_REV;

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
  DBMS_OUTPUT.PUT_LINE('Work Order tables updated: MRP_ROUTE_REV->ROUTING_REVISION, ROUTE_REV->AUDIT_TRAIL_REVISION');
  DBMS_OUTPUT.PUT_LINE('Indexes recreated: G_WORK_ORDER_OPERATION_STEPS2, G_WORK_ORDER_OPERATION_STEPS6');
END;
/
