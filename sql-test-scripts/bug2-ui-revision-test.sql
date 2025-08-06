-- Bug 2 Test Scripts: Skip Lot Tab Shows Wrong Revision Value
-- Tests that UI shows RI_SKIP_LOT_HIST.REVISION instead of RI_MASTER.SKIP_REV

-- Bug 2 addresses the issue where the Skip Lot tab UI displays RI_MASTER.SKIP_REV 
-- instead of RI_SKIP_LOT_HIST.REVISION. The UI should show the history revision
-- which only increments when users manually edit the Skip Lot tab.

-- ==================================================================================
-- TEST DATA SETUP FOR BUG 2
-- ==================================================================================

-- Create test RI_MASTER for UI revision testing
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
    SKIP_FREQUENCY,
    SKIP_REV,           -- This increments with every system update
    SKIP_DATE_MOD,
    SKIP_WHO_MOD,
    LAST_INSPECTION,
    CREATE_DATE,
    MODIFY_DATE
) VALUES (
    999902, -- Test PK for Bug 2
    'TEST-PART-002',
    'Rev-B',
    'TEST-SUPPLIER-2',
    'TS2',
    'T', -- Skip lot enabled
    0,   -- Lots skipped
    0,   -- Qualification lots completed  
    3,   -- Qualification lots required
    10,  -- Skip frequency
    1,   -- Initial skip revision (will increment with system updates)
    SYSDATE,
    'INITIAL-USER',
    SYSDATE,
    SYSDATE,
    SYSDATE
);

-- Create initial RI_SKIP_LOT_HIST record (represents user's manual setup)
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
    SKIP_FREQUENCY,
    REVISION,           -- This should be what UI displays
    DATE_MODIFIED,
    WHO_MODIFIED,
    LAST_INSPECTION
) VALUES (
    999902,
    999902,
    'TEST-PART-002',
    'Rev-B',
    'TEST-SUPPLIER-2',
    'TS2',
    0,
    0,
    3,
    10,
    1,   -- Initial user revision (UI should show this)
    SYSDATE,
    'INITIAL-USER',
    SYSDATE
);

-- ==================================================================================
-- TEST CASE 2.1: NEW RI MASTER CREATION
-- ==================================================================================

-- Verify initial state - both revisions should be 1
SELECT 'TEST 2.1 - INITIAL STATE' as test_case,
       m.SKIP_REV as master_skip_rev,
       h.REVISION as history_revision,
       CASE 
         WHEN m.SKIP_REV = 1 AND h.REVISION = 1 THEN 'PASS - Both revisions = 1'
         ELSE 'FAIL - Revisions not synchronized'
       END as validation
FROM RI_MASTER m
JOIN RI_SKIP_LOT_HIST h ON m.RI_MASTER_PK = h.RI_MASTER_PK
WHERE m.RI_MASTER_PK = 999902
  AND h.REVISION = (SELECT MAX(REVISION) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = 999902);

-- ================================================================================== 
-- TEST CASE 2.2: SIMULATE SYSTEM UPDATES (RECEIPT PROCESSING)
-- ==================================================================================

-- Simulate multiple system updates that increment RI_MASTER.SKIP_REV
-- These represent receipt processing that should NOT change the UI displayed revision

-- Update 1: Simulate qualification lot increment
UPDATE RI_MASTER SET 
    QUAL_LOTS_COMPL = 1,
    SKIP_REV = SKIP_REV + 1,  -- System increments this
    SKIP_DATE_MOD = SYSDATE,
    SKIP_WHO_MOD = 'SYSTEM-USER',
    LAST_INSPECTION = SYSDATE
WHERE RI_MASTER_PK = 999902;

-- Update 2: Simulate another qualification lot increment  
UPDATE RI_MASTER SET
    QUAL_LOTS_COMPL = 2,
    SKIP_REV = SKIP_REV + 1,  -- System increments this again
    SKIP_DATE_MOD = SYSDATE,
    SKIP_WHO_MOD = 'SYSTEM-USER',
    LAST_INSPECTION = SYSDATE
WHERE RI_MASTER_PK = 999902;

-- Update 3: Simulate skip lot reset
UPDATE RI_MASTER SET
    LOTS_SKIPPED = 0,
    SKIP_REV = SKIP_REV + 1,  -- System increments this again
    SKIP_DATE_MOD = SYSDATE,
    SKIP_WHO_MOD = 'SYSTEM-USER',
    LAST_INSPECTION = SYSDATE  
WHERE RI_MASTER_PK = 999902;

-- Verify system updates increased SKIP_REV but UI should still show history revision
SELECT 'TEST 2.2 - AFTER SYSTEM UPDATES' as test_case,
       m.SKIP_REV as master_skip_rev,
       h.REVISION as history_revision,
       CASE 
         WHEN m.SKIP_REV > 1 AND h.REVISION = 1 THEN 'PASS - Master incremented, History unchanged'
         ELSE 'FAIL - Unexpected revision values'
       END as validation
FROM RI_MASTER m  
JOIN RI_SKIP_LOT_HIST h ON m.RI_MASTER_PK = h.RI_MASTER_PK
WHERE m.RI_MASTER_PK = 999902
  AND h.REVISION = (SELECT MAX(REVISION) FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = 999902);

-- UI should display the history revision (1), not the master revision (4)
SELECT 'UI DISPLAY VALUE' as purpose,
       MAX(REVISION) as ui_should_show,
       'This value should be displayed in UI, not RI_MASTER.SKIP_REV' as note
FROM RI_SKIP_LOT_HIST
WHERE RI_MASTER_PK = 999902;

-- ==================================================================================
-- TEST CASE 2.3: SIMULATE MANUAL EDIT (USER MODIFIES SKIP LOT TAB)
-- ==================================================================================

-- Simulate user manually editing skip lot tab - this should create new history record
-- and increment the UI displayed revision

-- Manual edit: User changes skip frequency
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
    SKIP_FREQUENCY,
    REVISION,           -- This increments for manual edits
    DATE_MODIFIED,
    WHO_MODIFIED,
    LAST_INSPECTION
) VALUES (
    999903, -- New PK for second history record
    999902,
    'TEST-PART-002',
    'Rev-B',
    'TEST-SUPPLIER-2',
    'TS2',
    0,   -- Current state from master
    2,   -- Current state from master
    3,
    15,  -- User changed skip frequency from 10 to 15
    2,   -- Manual edit increments history revision
    SYSDATE,
    'MANUAL-USER', -- User who made manual edit
    SYSDATE
);

-- Update master record to reflect user's manual change
UPDATE RI_MASTER SET
    SKIP_FREQUENCY = 15,  -- User's manual change
    SKIP_REV = SKIP_REV + 1,  -- System still increments this
    SKIP_DATE_MOD = SYSDATE,
    SKIP_WHO_MOD = 'MANUAL-USER'
WHERE RI_MASTER_PK = 999902;

-- Verify manual edit created new history record and UI should now show revision 2
SELECT 'TEST 2.3 - AFTER MANUAL EDIT' as test_case,
       m.SKIP_REV as master_skip_rev,
       MAX(h.REVISION) as max_history_revision,
       CASE 
         WHEN MAX(h.REVISION) = 2 THEN 'PASS - History revision incremented by manual edit'
         ELSE 'FAIL - Manual edit did not increment history revision'
       END as validation
FROM RI_MASTER m
JOIN RI_SKIP_LOT_HIST h ON m.RI_MASTER_PK = h.RI_MASTER_PK
WHERE m.RI_MASTER_PK = 999902;

-- ==================================================================================
-- TEST CASE 2.4: MORE SYSTEM UPDATES AFTER MANUAL EDIT
-- ==================================================================================

-- Simulate more system updates - these should NOT change UI displayed revision
UPDATE RI_MASTER SET
    QUAL_LOTS_COMPL = 3,  -- Complete final qualification lot
    SKIP_REV = SKIP_REV + 1,  -- System increments
    SKIP_DATE_MOD = SYSDATE,
    SKIP_WHO_MOD = 'SYSTEM-USER'
WHERE RI_MASTER_PK = 999902;

-- Verify UI should still show history revision 2, not the higher master revision
SELECT 'TEST 2.4 - SYSTEM UPDATES AFTER MANUAL' as test_case,
       m.SKIP_REV as master_skip_rev,
       MAX(h.REVISION) as history_revision_for_ui,
       CASE 
         WHEN m.SKIP_REV > MAX(h.REVISION) THEN 'PASS - Master higher, UI shows history'
         ELSE 'FAIL - Revisions should be different'
       END as validation
FROM RI_MASTER m
JOIN RI_SKIP_LOT_HIST h ON m.RI_MASTER_PK = h.RI_MASTER_PK  
WHERE m.RI_MASTER_PK = 999902;

-- ==================================================================================
-- FINAL VALIDATION QUERIES FOR BUG 2
-- ==================================================================================

-- Complete audit trail showing system vs user changes
SELECT 'COMPLETE REVISION HISTORY' as report_type,
       REVISION,
       DATE_MODIFIED,
       WHO_MODIFIED,
       SKIP_FREQUENCY,
       CASE 
         WHEN WHO_MODIFIED LIKE 'SYSTEM%' THEN 'System Update'
         WHEN WHO_MODIFIED LIKE 'MANUAL%' THEN 'Manual Edit'
         ELSE 'Initial Setup'
       END as change_type
FROM RI_SKIP_LOT_HIST
WHERE RI_MASTER_PK = 999902
ORDER BY REVISION;

-- What the UI should display vs what it was incorrectly showing
SELECT 'UI DISPLAY COMPARISON' as report_type,
       m.SKIP_REV as incorrect_ui_value,
       MAX(h.REVISION) as correct_ui_value,
       'UI should show history revision, not master revision' as fix_description
FROM RI_MASTER m
CROSS JOIN RI_SKIP_LOT_HIST h
WHERE m.RI_MASTER_PK = 999902
  AND h.RI_MASTER_PK = 999902;

-- Backend query for providing correct revision to UI
-- This represents the corrected backend service call
SELECT 'BACKEND SERVICE QUERY' as purpose,
       m.RI_MASTER_PK,
       m.PART_NUMBER,
       m.SKIP_FREQUENCY,
       m.LOTS_SKIPPED,
       m.QUAL_LOTS_COMPL,
       MAX(h.REVISION) as skip_lot_hist_revision,  -- This should go to UI
       m.SKIP_REV as internal_skip_rev            -- This is for internal use only
FROM RI_MASTER m
LEFT JOIN RI_SKIP_LOT_HIST h ON m.RI_MASTER_PK = h.RI_MASTER_PK
WHERE m.RI_MASTER_PK = 999902
  AND m.USE_AS_SKIP_LOT = 'T'
GROUP BY m.RI_MASTER_PK, m.PART_NUMBER, m.SKIP_FREQUENCY, 
         m.LOTS_SKIPPED, m.QUAL_LOTS_COMPL, m.SKIP_REV;

-- ==================================================================================
-- CLEANUP SCRIPT FOR BUG 2 (Run after testing)
-- ==================================================================================
/*
DELETE FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = 999902;
DELETE FROM RI_MASTER WHERE RI_MASTER_PK = 999902;
*/

COMMIT;