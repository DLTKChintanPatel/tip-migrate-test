-- =============================================================================
-- Script: o260220a.sql
-- Issue: 2407204 - Multi-User Concurrent Editing Fix
-- Phase: Phase 2 - Optimistic Locking Implementation
-- Database: Oracle
-- Description: Add VERSION column to all major record tables for optimistic locking
-- Author: TIP Development Team
-- Date: 2026-02-20
-- =============================================================================

-- Purpose:
-- This script adds a VERSION column to 14 core tables to enable optimistic locking.
-- Optimistic locking prevents concurrent modification conflicts by detecting when
-- a record has been modified by another user since it was loaded.
--
-- How it works:
-- 1. VERSION starts at 1 when record is created
-- 2. VERSION increments by 1 on every UPDATE
-- 3. UPDATE statement includes "WHERE VERSION = :expectedVersion"
-- 4. If versions don't match, UPDATE affects 0 rows -> OptimisticLockException
--
-- Tables Updated:
-- - NC_RECORD (Nonconformance)
-- - CA_RECORD (Corrective Action)
-- - IP_RECORD (In-Process Inspection)
-- - RI_RECORD (Receiving Inspection)
-- - APQ_RECORD (Advanced Product Quality)
-- - AM_RECORD (Audit Management)
-- - CM_RECORD (Complaint Management)
-- - CH_RECORD (Change Management)
-- - DM_RECORD (Document Management)
-- - FME_RECORD (FMEA)
-- - GT_RECORD (Gage Tracking)
-- - RSK_RECORD (Risk Management)
-- - SFE_RECORD (Shop Floor Execution)
-- - SN_RECORD (Serial Number Tracking)

PROMPT ====================================================================
PROMPT Adding VERSION column for optimistic locking - Issue 2407204
PROMPT ====================================================================

-- =============================================================================
-- 1. NC_RECORD (Nonconformance)
-- =============================================================================
PROMPT Adding VERSION to NC_RECORD...
ALTER TABLE NC_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN NC_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

-- Initialize existing records to version 1
UPDATE NC_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 2. CA_RECORD (Corrective Action)
-- =============================================================================
PROMPT Adding VERSION to CA_RECORD...
ALTER TABLE CA_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN CA_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE CA_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 3. IP_RECORD (In-Process Inspection)
-- =============================================================================
PROMPT Adding VERSION to IP_RECORD...
ALTER TABLE IP_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN IP_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE IP_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 4. RI_RECORD (Receiving Inspection)
-- =============================================================================
PROMPT Adding VERSION to RI_RECORD...
ALTER TABLE RI_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN RI_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE RI_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 5. APQ_RECORD (Advanced Product Quality)
-- =============================================================================
PROMPT Adding VERSION to APQ_RECORD...
ALTER TABLE APQ_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN APQ_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE APQ_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 6. AM_RECORD (Audit Management)
-- =============================================================================
PROMPT Adding VERSION to AM_RECORD...
ALTER TABLE AM_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN AM_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE AM_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 7. CM_RECORD (Complaint Management)
-- =============================================================================
PROMPT Adding VERSION to CM_RECORD...
ALTER TABLE CM_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN CM_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE CM_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 8. CH_RECORD (Change Management)
-- =============================================================================
PROMPT Adding VERSION to CH_RECORD...
ALTER TABLE CH_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN CH_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE CH_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 9. DM_RECORD (Document Management)
-- =============================================================================
PROMPT Adding VERSION to DM_RECORD...
ALTER TABLE DM_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN DM_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE DM_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 10. FME_RECORD (FMEA)
-- =============================================================================
PROMPT Adding VERSION to FME_RECORD...
ALTER TABLE FME_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN FME_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE FME_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 11. GT_RECORD (Gage Tracking)
-- =============================================================================
PROMPT Adding VERSION to GT_RECORD...
ALTER TABLE GT_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN GT_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE GT_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 12. RSK_RECORD (Risk Management)
-- =============================================================================
PROMPT Adding VERSION to RSK_RECORD...
ALTER TABLE RSK_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN RSK_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE RSK_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 13. SFE_RECORD (Shop Floor Execution)
-- =============================================================================
PROMPT Adding VERSION to SFE_RECORD...
ALTER TABLE SFE_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN SFE_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE SFE_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- 14. SN_RECORD (Serial Number Tracking)
-- =============================================================================
PROMPT Adding VERSION to SN_RECORD...
ALTER TABLE SN_RECORD ADD VERSION NUMBER(19,0) DEFAULT 1 NOT NULL;

COMMENT ON COLUMN SN_RECORD.VERSION IS
'Optimistic locking version number. Incremented on every UPDATE to detect concurrent modifications.';

UPDATE SN_RECORD SET VERSION = 1 WHERE VERSION IS NULL;
COMMIT;

-- =============================================================================
-- Verification
-- =============================================================================
PROMPT ====================================================================
PROMPT Verifying VERSION column added to all tables...
PROMPT ====================================================================

SELECT 'NC_RECORD' AS TABLE_NAME, COUNT(*) AS COLUMN_EXISTS
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'NC_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'CA_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'CA_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'IP_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'IP_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'RI_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'RI_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'APQ_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'APQ_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'AM_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'AM_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'CM_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'CM_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'CH_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'CH_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'DM_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'DM_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'FME_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'FME_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'GT_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'GT_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'RSK_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'RSK_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'SFE_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'SFE_RECORD' AND COLUMN_NAME = 'VERSION'
UNION ALL
SELECT 'SN_RECORD', COUNT(*)
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'SN_RECORD' AND COLUMN_NAME = 'VERSION';

PROMPT ====================================================================
PROMPT All tables should show COLUMN_EXISTS = 1
PROMPT Script o260220a.sql completed successfully.
PROMPT ====================================================================
