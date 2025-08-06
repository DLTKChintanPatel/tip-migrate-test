-- Bug 1 Test Setup: Missing RI_SKIP_LOT_HIST Records During Receipt Processing
-- Creates test data for validating audit trail creation during receipt processing

-- Test setup for Bug 1 validation
-- This script creates the necessary test data to validate that RI_SKIP_LOT_HIST records 
-- are properly created when receipts are processed

-- ==================================================================================
-- TEST DATA SETUP
-- ==================================================================================

-- 1. Create test RI_MASTER record with skip lot enabled
INSERT INTO RI_MASTER (
    RI_MASTER_PK,
    PART_NUMBER,
    PART_REVISION, 
    SUPPLIER,
    SITE_CODE,
    USE_AS_SKIP_LOT,
    LOTS_SKIPPED,
    QUAL_LOTS_COMPL,
    QUAL_LOTS_REQ,
    SKIP_REV,
    SKIP_DATE_MOD,
    SKIP_WHO_MOD,
    LAST_INSPECTION,
    CREATE_DATE,
    MODIFY_DATE
) VALUES (
    999901, -- Test PK
    'TEST-PART-001',
    'Rev-A',
    'TEST-SUPPLIER',
    'TST',
    'T', -- Skip lot enabled
    5,   -- Current lots skipped
    2,   -- Current qualification lots completed
    5,   -- Qualification lots required
    1,   -- Current skip revision
    SYSDATE - 1, -- Last skip modification
    'SETUP-USER',
    SYSDATE - 2, -- Last inspection
    SYSDATE - 7,
    SYSDATE - 7
);

-- 2. Create corresponding RI_SETUP record
INSERT INTO RI_SETUP (
    RI_SETUP_PK,
    PART_NUMBER,
    PART_REVISION,
    SUPPLIER,
    SITE_CODE,
    SKIPACTIVE,
    SKIP_LOT_SCRAP,
    SKIP_LOT_REJECT,
    FIRST_RECEIPT
) VALUES (
    999901,
    'TEST-PART-001', 
    'Rev-A',
    'TEST-SUPPLIER',
    'TST',
    'T', -- Skip lot active
    'T', -- Skip lot on scrap
    'T', -- Skip lot on reject  
    'T'  -- First receipt handling
);

-- 3. Create initial RI_SKIP_LOT_HIST record (simulating existing state)
INSERT INTO RI_SKIP_LOT_HIST (
    RI_SKIP_LOT_HIST_PK,
    RI_MASTER_PK,
    PART_NUMBER,
    PART_REVISION,
    SUPPLIER,
    SITE_CODE,
    LOTS_SKIPPED,
    QUAL_LOTS_COMPL,
    QUAL_LOTS_REQ,
    REVISION,
    DATE_MODIFIED,
    WHO_MODIFIED,
    LAST_INSPECTION
) VALUES (
    999901,
    999901,
    'TEST-PART-001',
    'Rev-A', 
    'TEST-SUPPLIER',
    'TST',
    5, -- Initial lots skipped
    2, -- Initial qual lots completed
    5, -- Qual lots required
    1, -- Initial revision
    SYSDATE - 1,
    'SETUP-USER',
    SYSDATE - 2
);

-- ==================================================================================
-- PRE-TEST VALIDATION QUERIES
-- ==================================================================================

-- Verify test setup
SELECT 'TEST SETUP VALIDATION' as check_type,
       COUNT(*) as record_count,
       CASE WHEN COUNT(*) = 1 THEN 'PASS' ELSE 'FAIL' END as status
FROM RI_MASTER 
WHERE RI_MASTER_PK = 999901 
  AND USE_AS_SKIP_LOT = 'T'
  AND LOTS_SKIPPED = 5;

SELECT 'SETUP RECORD EXISTS' as check_type,
       COUNT(*) as record_count,
       CASE WHEN COUNT(*) = 1 THEN 'PASS' ELSE 'FAIL' END as status
FROM RI_SETUP
WHERE RI_SETUP_PK = 999901
  AND SKIPACTIVE = 'T';

SELECT 'INITIAL HISTORY EXISTS' as check_type,
       COUNT(*) as record_count,
       CASE WHEN COUNT(*) = 1 THEN 'PASS' ELSE 'FAIL' END as status
FROM RI_SKIP_LOT_HIST
WHERE RI_MASTER_PK = 999901
  AND REVISION = 1;

-- ==================================================================================
-- TEST CASE 1.1: SKIP LOT RESET SCENARIO DATA
-- ==================================================================================

-- Create RI_RECORD for scrap scenario that should reset skip lot
INSERT INTO RI_RECORD (
    RI_RECORD_PK,
    RI_MASTER_PK,
    PART_NUMBER,
    PART_REVISION,
    SUPPLIER,
    SITE_CODE,
    QTY_RECEIVED,
    QTY_INSPECTED,
    QTY_SCRAP,
    QTY_ACCEPTED,
    INSP_ORIGIN,
    CREATE_DATE,
    MODIFY_DATE
) VALUES (
    999901,
    999901,
    'TEST-PART-001',
    'Rev-A',
    'TEST-SUPPLIER', 
    'TST',
    100, -- Quantity received
    100, -- Quantity inspected
    10,  -- Quantity scrapped (>0 triggers reset)
    90,  -- Quantity accepted
    'R', -- Receipt inspection
    SYSDATE,
    SYSDATE
);

-- ==================================================================================
-- TEST CASE 1.2: QUALIFICATION LOT INCREMENT DATA  
-- ==================================================================================

-- Create RI_RECORD for qualification lot increment scenario
INSERT INTO RI_RECORD (
    RI_RECORD_PK,
    RI_MASTER_PK,
    PART_NUMBER,
    PART_REVISION,
    SUPPLIER,
    SITE_CODE,
    QTY_RECEIVED,
    QTY_INSPECTED,
    QTY_SCRAP,
    QTY_ACCEPTED,
    INSP_ORIGIN,
    CREATE_DATE,
    MODIFY_DATE
) VALUES (
    999902,
    999901,
    'TEST-PART-001',
    'Rev-A',
    'TEST-SUPPLIER',
    'TST', 
    100, -- Quantity received
    100, -- Quantity inspected
    0,   -- No scrap (clean inspection)
    100, -- All quantity accepted
    'R', -- Receipt inspection
    SYSDATE,
    SYSDATE
);

-- ==================================================================================
-- BASELINE QUERIES (Run BEFORE testing the fixes)
-- ==================================================================================

-- Capture current state before testing
SELECT 'BEFORE TEST - RI_MASTER STATE' as snapshot_type,
       RI_MASTER_PK,
       LOTS_SKIPPED,
       QUAL_LOTS_COMPL, 
       SKIP_REV,
       SKIP_DATE_MOD,
       SKIP_WHO_MOD,
       LAST_INSPECTION
FROM RI_MASTER
WHERE RI_MASTER_PK = 999901;

SELECT 'BEFORE TEST - HISTORY COUNT' as snapshot_type,
       COUNT(*) as history_record_count,
       MAX(REVISION) as max_revision
FROM RI_SKIP_LOT_HIST
WHERE RI_MASTER_PK = 999901;

-- ==================================================================================
-- POST-TEST VALIDATION QUERIES  
-- ==================================================================================
-- Run these queries AFTER processing receipts through ReceivingInspectionService

-- Bug 1.1 Validation: Skip Lot Reset
-- Expected: LOTS_SKIPPED=0, SKIP_REV=2, new history record with REVISION=2
/*
SELECT 'BUG 1.1 - SKIP LOT RESET' as test_case,
       CASE 
         WHEN LOTS_SKIPPED = 0 AND SKIP_REV = 2 THEN 'PASS - Master Updated'
         ELSE 'FAIL - Master Not Updated Properly'
       END as master_validation,
       LOTS_SKIPPED,
       SKIP_REV,
       SKIP_DATE_MOD,
       SKIP_WHO_MOD
FROM RI_MASTER 
WHERE RI_MASTER_PK = 999901;

SELECT 'BUG 1.1 - HISTORY CREATION' as test_case,
       CASE 
         WHEN COUNT(*) >= 2 THEN 'PASS - History Record Created'
         ELSE 'FAIL - No History Record Created'  
       END as history_validation,
       COUNT(*) as total_history_records,
       MAX(REVISION) as max_revision
FROM RI_SKIP_LOT_HIST
WHERE RI_MASTER_PK = 999901;

SELECT 'BUG 1.1 - LATEST HISTORY DETAILS' as test_case,
       REVISION,
       DATE_MODIFIED,
       WHO_MODIFIED,
       LOTS_SKIPPED,
       CASE 
         WHEN DATE_MODIFIED IS NOT NULL AND WHO_MODIFIED IS NOT NULL 
         THEN 'PASS - Audit Fields Populated'
         ELSE 'FAIL - Missing Audit Fields'
       END as audit_validation
FROM RI_SKIP_LOT_HIST 
WHERE RI_MASTER_PK = 999901
  AND REVISION = (SELECT MAX(REVISION) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = 999901);
*/

-- Bug 1.2 Validation: Qualification Lot Increment  
-- Expected: QUAL_LOTS_COMPL=3, SKIP_REV incremented, new history record
/*
SELECT 'BUG 1.2 - QUAL LOT INCREMENT' as test_case,
       CASE 
         WHEN QUAL_LOTS_COMPL = 3 THEN 'PASS - Qualification Lots Incremented'
         ELSE 'FAIL - Qualification Lots Not Incremented'
       END as master_validation,
       QUAL_LOTS_COMPL,
       SKIP_REV,
       SKIP_DATE_MOD,
       SKIP_WHO_MOD
FROM RI_MASTER
WHERE RI_MASTER_PK = 999901;
*/

-- ==================================================================================
-- CLEANUP SCRIPT (Run after testing)
-- ==================================================================================
/*
DELETE FROM RI_RECORD WHERE RI_RECORD_PK IN (999901, 999902);
DELETE FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = 999901;
DELETE FROM RI_SETUP WHERE RI_SETUP_PK = 999901;  
DELETE FROM RI_MASTER WHERE RI_MASTER_PK = 999901;
*/

COMMIT;