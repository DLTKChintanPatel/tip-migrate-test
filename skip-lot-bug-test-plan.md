# Skip Lot Workflow Bug Fixes - Comprehensive Test Plan

## Test Environment Setup
- Database: TIP Quality Database with RI_MASTER, RI_SKIP_LOT_HIST tables
- Application: TIP QA Services with skip lot functionality enabled
- Test Data: Part numbers with skip lot configuration enabled

## Bug 1: Missing RI_SKIP_LOT_HIST Records During Receipt Processing

### Problem Statement
When receipts are processed and inspections completed, RI_MASTER skip lot fields are updated (lotsSkipped, qualLotsCompl, lastInspection) but no corresponding RI_SKIP_LOT_HIST audit trail records are created.

### Root Cause
Receipt processing at lines 6759 and 6772 in ReceivingInspectionService.java calls session.save(riMaster) directly, bypassing the audit trail logic in RiMasterDAO.saveRiMaster().

### Test Cases for Bug 1

#### Test Case 1.1: Skip Lot Reset Scenario (Reject/Scrap)
**Objective:** Verify RI_SKIP_LOT_HIST records are created when receipts trigger skip lot reset

**Pre-conditions:**
- RI_MASTER record exists with skip lot enabled (USE_AS_SKIP_LOT='T')
- LOTS_SKIPPED > 0 (e.g., 5)
- RI_SETUP has skip lot scrap configured (SKIP_LOT_SCRAP='T')

**Test Steps:**
1. Create RI_RECORD with QTY_SCRAP > 0
2. Complete inspection (completeInspection=true)
3. Process receipt through ReceivingInspectionService

**Expected Results:**
- RI_MASTER.LOTS_SKIPPED reset to 0
- RI_MASTER.LAST_INSPECTION updated
- RI_MASTER.SKIP_REV incremented
- NEW RI_SKIP_LOT_HIST record created with:
  - REVISION = incremented SKIP_REV
  - DATE_MODIFIED = current timestamp
  - WHO_MODIFIED = login user
  - LOTS_SKIPPED = 0 (reset value)

**SQL Validation Queries:**
```sql
-- Check RI_MASTER updates
SELECT LOTS_SKIPPED, LAST_INSPECTION, SKIP_REV, SKIP_DATE_MOD, SKIP_WHO_MOD
FROM RI_MASTER WHERE RI_MASTER_PK = ?;

-- Check RI_SKIP_LOT_HIST record creation
SELECT REVISION, DATE_MODIFIED, WHO_MODIFIED, LOTS_SKIPPED 
FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = ? 
ORDER BY REVISION DESC LIMIT 1;
```

#### Test Case 1.2: Qualification Lot Increment Scenario
**Objective:** Verify RI_SKIP_LOT_HIST records are created when receipts increment qualification lots

**Pre-conditions:**
- RI_MASTER record with skip lot enabled
- QUAL_LOTS_COMPL < QUAL_LOTS_REQ (e.g., 2 < 5)
- RI_SETUP has skip lot active (SKIPACTIVE='T')
- RI_RECORD with INSP_ORIGIN='R' (receipt inspection)

**Test Steps:**
1. Create compliant RI_RECORD (inspection passes)
2. Complete inspection (completeInspection=true)
3. Process receipt through ReceivingInspectionService

**Expected Results:**
- RI_MASTER.QUAL_LOTS_COMPL incremented by 1
- RI_MASTER.LAST_INSPECTION updated
- RI_MASTER.SKIP_REV incremented
- NEW RI_SKIP_LOT_HIST record created with:
  - REVISION = incremented SKIP_REV
  - DATE_MODIFIED = current timestamp
  - WHO_MODIFIED = login user
  - QUAL_LOTS_COMPL = incremented value

**SQL Validation Queries:**
```sql
-- Check qualification lot increment
SELECT QUAL_LOTS_COMPL, QUAL_LOTS_REQ, SKIP_REV, SKIP_DATE_MOD, SKIP_WHO_MOD
FROM RI_MASTER WHERE RI_MASTER_PK = ?;

-- Check history record
SELECT REVISION, DATE_MODIFIED, WHO_MODIFIED, QUAL_LOTS_COMPL 
FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = ? 
ORDER BY REVISION DESC LIMIT 1;
```

#### Test Case 1.3: No Skip Lot Changes Scenario
**Objective:** Verify no RI_SKIP_LOT_HIST records created when skip lot fields unchanged

**Pre-conditions:**
- RI_MASTER record with skip lot enabled
- Receipt that doesn't trigger skip lot changes

**Test Steps:**
1. Process normal receipt without scrap/reject
2. Complete inspection

**Expected Results:**
- No new RI_SKIP_LOT_HIST records created
- RI_MASTER.SKIP_REV unchanged
- SKIP_DATE_MOD and SKIP_WHO_MOD unchanged

**SQL Validation:**
```sql
-- Verify no new history records
SELECT COUNT(*) FROM RI_SKIP_LOT_HIST 
WHERE RI_MASTER_PK = ? AND DATE_MODIFIED >= ?;
```

## Bug 2: Skip Lot Tab Shows Wrong Revision Value

### Problem Statement
The Skip Lot tab UI displays RI_MASTER.SKIP_REV instead of RI_SKIP_LOT_HIST.REVISION. The UI should show the revision from RI_SKIP_LOT_HIST, which only increments when users manually edit the Skip Lot tab.

### Root Cause
The UI template binds to domain.record.skipRev which comes from RI_MASTER.SKIP_REV. This field increments with every system update, but the UI should display the revision from RI_SKIP_LOT_HIST.

### Test Cases for Bug 2

#### Test Case 2.1: New RI Master Creation
**Objective:** Verify skip lot tab shows revision 1 for new RI Master with skip lot enabled

**Test Steps:**
1. Create new RI_MASTER record with USE_AS_SKIP_LOT='T'
2. Open RI Master Skip Lot tab in UI
3. Check revision field display

**Expected Results:**
- UI revision field shows: 1
- RI_MASTER.SKIP_REV = 1
- RI_SKIP_LOT_HIST.REVISION = 1 (initial record)

**UI Validation:**
- Check input field value: `[ngModel]="domain.record.skipLotHistRevision"`
- Verify field shows 1, not higher value

#### Test Case 2.2: System Updates Don't Change UI Revision
**Objective:** Verify receipt processing doesn't change UI revision display

**Pre-conditions:**
- RI_MASTER with skip lot enabled, UI showing revision 1
- Initial RI_SKIP_LOT_HIST record with REVISION=1

**Test Steps:**
1. Process multiple receipts that trigger skip lot updates
2. Verify RI_MASTER.SKIP_REV increments (e.g., to 3, 4, 5)
3. Open Skip Lot tab in UI
4. Check revision field display

**Expected Results:**
- RI_MASTER.SKIP_REV = 5 (incremented by system)
- RI_SKIP_LOT_HIST max REVISION = 1 (unchanged)
- UI revision field shows: 1 (from history, not master)

#### Test Case 2.3: Manual Edit Increments UI Revision
**Objective:** Verify manual edits to Skip Lot tab increment UI revision

**Pre-conditions:**
- RI_MASTER with skip lot, UI showing revision 1
- System has processed receipts (SKIP_REV = 5)

**Test Steps:**
1. Open Skip Lot tab
2. Manually edit skip lot field (e.g., SKIP_FREQUENCY)
3. Save changes
4. Reopen Skip Lot tab

**Expected Results:**
- New RI_SKIP_LOT_HIST record created with REVISION=2
- UI revision field shows: 2
- RI_MASTER.SKIP_REV remains system-managed

#### Test Case 2.4: Multiple Manual Edits
**Objective:** Verify UI revision continues incrementing with manual edits

**Test Steps:**
1. Make manual edit #1 → UI shows revision 2
2. Process some receipts → UI still shows revision 2
3. Make manual edit #2 → UI shows revision 3
4. Make manual edit #3 → UI shows revision 4

**Expected Results:**
- UI always shows max(RI_SKIP_LOT_HIST.REVISION)
- UI revision independent of RI_MASTER.SKIP_REV

## Bug 3: NULL Revised_By/Date_revised on Initial RI_SKIP_LOT_HIST Insert

### Problem Statement
When new RI_MASTER records are created with skip lot enabled, the initial RI_SKIP_LOT_HIST record has NULL values for DATE_MODIFIED and WHO_MODIFIED fields.

### Root Cause
In RiMasterDAO.saveRiMaster() for new records, lines 143-146 set skipRev=1 and skipHist=true but do NOT set skipDateMod and skipWhoMod fields. When the history record is created (lines 209-210), these NULL values are copied.

### Test Cases for Bug 3

#### Test Case 3.1: New Skip Lot Record Creation
**Objective:** Verify initial RI_SKIP_LOT_HIST record has populated audit fields

**Test Steps:**
1. Create new RI_MASTER record with USE_AS_SKIP_LOT='T'
2. Call RiMasterDAO.saveRiMaster(session, riMaster, "testuser")
3. Verify RI_SKIP_LOT_HIST record creation

**Expected Results:**
- RI_SKIP_LOT_HIST record created with:
  - REVISION = 1
  - DATE_MODIFIED = current timestamp (NOT NULL)
  - WHO_MODIFIED = "testuser" (NOT NULL)
  - All other skip lot fields populated from RI_MASTER

**SQL Validation:**
```sql
-- Verify initial history record has audit fields
SELECT REVISION, DATE_MODIFIED, WHO_MODIFIED, SKIP_REV
FROM RI_SKIP_LOT_HIST 
WHERE RI_MASTER_PK = ? AND REVISION = 1;

-- Verify fields are NOT NULL
SELECT CASE 
  WHEN DATE_MODIFIED IS NULL THEN 'FAIL: DATE_MODIFIED is NULL'
  WHEN WHO_MODIFIED IS NULL THEN 'FAIL: WHO_MODIFIED is NULL'
  ELSE 'PASS: Audit fields populated'
END as validation_result
FROM RI_SKIP_LOT_HIST 
WHERE RI_MASTER_PK = ? AND REVISION = 1;
```

#### Test Case 3.2: Compare with First Receipt Logic
**Objective:** Verify skip lot audit fields follow same pattern as first receipt

**Test Steps:**
1. Create RI_MASTER with both first receipt and skip lot enabled
2. Save through RiMasterDAO.saveRiMaster()
3. Compare RI_FIRST_RCPT_HIST vs RI_SKIP_LOT_HIST records

**Expected Results:**
Both history tables should have:
- DATE_MODIFIED = same timestamp
- WHO_MODIFIED = same user
- REVISION = 1

**SQL Validation:**
```sql
-- Compare audit fields between history tables
SELECT 
  'FIRST_RCPT' as table_name,
  DATE_MODIFIED, WHO_MODIFIED, REVISION
FROM RI_FIRST_RCPT_HIST WHERE RI_MASTER_PK = ?
UNION ALL
SELECT 
  'SKIP_LOT' as table_name,
  DATE_MODIFIED, WHO_MODIFIED, REVISION  
FROM RI_SKIP_LOT_HIST WHERE RI_MASTER_PK = ?;
```

#### Test Case 3.3: Audit Trail Display Verification
**Objective:** Verify audit trail displays correct user and timestamp for initial record

**Test Steps:**
1. Create new skip lot record
2. Access audit trail via UI or query
3. Verify initial record shows proper creation info

**Expected Results:**
- Audit trail shows creation timestamp
- Audit trail shows creating user
- No "unknown user" or blank timestamps

## End-to-End Workflow Test Scenarios

### E2E Test 1: Complete Skip Lot Lifecycle
**Objective:** Test all three bugs together in realistic workflow

**Test Steps:**
1. Create new RI_MASTER with skip lot enabled (Bug 3 test)
2. Verify initial UI shows revision 1 (Bug 2 test)
3. Process receipts that increment quals (Bug 1 test)
4. Verify UI still shows revision 1 (Bug 2 validation)
5. Process receipt with scrap to reset skip lot (Bug 1 test)
6. Verify UI still shows revision 1 (Bug 2 validation)
7. Manually edit skip lot tab (Bug 2 test)
8. Verify UI shows revision 2 (Bug 2 validation)

**Expected Results:**
- All audit trail records properly created
- UI consistently shows correct revision
- Complete audit history available

### E2E Test 2: Multiple User Workflow
**Objective:** Test audit trail with multiple users

**Test Steps:**
1. User A creates skip lot record
2. System processes receipts (automated)
3. User B manually edits skip lot
4. User C manually edits skip lot
5. Review complete audit trail

**Expected Results:**
- Each manual edit shows correct user
- System updates don't interfere with UI
- Complete audit history maintained

## Test Data Requirements

### Database Tables
- RI_MASTER: Skip lot enabled records
- RI_SKIP_LOT_HIST: History tracking
- RI_SETUP: Skip lot configuration
- RI_RECORD: Receipt/inspection data

### Test Users
- testuser1: For creation operations  
- testuser2: For manual edits
- testuser3: For validation operations

### Configuration Requirements
- Skip lot functionality enabled in setup
- Audit trail permissions configured
- Proper database sequences for PKs

## Success Criteria

### Bug 1 Success Criteria
- [ ] RI_SKIP_LOT_HIST records created for all skip lot changes
- [ ] Audit fields properly populated (DATE_MODIFIED, WHO_MODIFIED)
- [ ] REVISION numbers increment correctly
- [ ] No gaps in audit trail

### Bug 2 Success Criteria  
- [ ] UI shows RI_SKIP_LOT_HIST.REVISION, not RI_MASTER.SKIP_REV
- [ ] System updates don't change UI revision display
- [ ] Manual edits increment UI revision appropriately
- [ ] Backend provides correct revision to UI

### Bug 3 Success Criteria
- [ ] Initial RI_SKIP_LOT_HIST records have populated DATE_MODIFIED
- [ ] Initial RI_SKIP_LOT_HIST records have populated WHO_MODIFIED  
- [ ] Audit fields match those used for first receipt logic
- [ ] No NULL audit fields in history tables

### Overall Success Criteria
- [ ] Complete audit trail functionality for skip lot changes
- [ ] Proper separation between system updates and user edits
- [ ] Consistent audit field population across all scenarios
- [ ] UI displays correct revision information throughout workflow