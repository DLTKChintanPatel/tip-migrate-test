# Manual Test Execution Guide - NCR(RI) Report Validation
## Bug 2446589 - NC Report Title/Disposition Display Issue

### Pre-Test Setup Checklist

#### Environment Requirements
- [ ] **Database Access**: Oracle or SQL Server with TipQA schema
- [ ] **Application Access**: TipQA web application
- [ ] **Test Data**: NC records with RI (Receiving Inspection) type
- [ ] **User Permissions**: NCR report generation permissions
- [ ] **Browser**: For report viewing/validation

#### Preparation Steps
1. **Backup Current Configuration** (CRITICAL)
   ```sql
   -- Create backup of current configuration
   CREATE TABLE NC_PROCESS_REPORT_BACKUP AS 
   SELECT * FROM NC_PROCESS_REPORT WHERE NC_RPT_TYPE = 'SUPPLIER';
   ```

2. **Verify Current Issue** (Baseline)
   ```sql
   -- Check current SUPPLIER configuration
   SELECT NC_RPT_TYPE, SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION 
   FROM NC_PROCESS_REPORT 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
   
   -- Expected: SHOW_REPORT_TITLE = 'F', REPORT_TITLE = NULL
   ```

3. **Identify Test NC Records**
   ```sql
   -- Find existing RI type NC records for testing
   SELECT NC_NUMBER, NC_STATUS, BUSINESS_UNIT 
   FROM NC_HEADER 
   WHERE NC_TYPE = 'RI' 
   AND BUSINESS_UNIT = 'PRD' 
   ORDER BY NC_NUMBER DESC 
   LIMIT 5;
   ```

---

## Test Phase 1: Pre-Fix Validation (Issue Confirmation)

### Test 1.1: Verify Current Title Display Issue

**Objective**: Confirm that NCR(RI) reports do not display titles

**Steps**:
1. Login to TipQA application
2. Navigate to Nonconformance module
3. Open an existing NC record with type 'RI'
4. Generate report (Print > Report)
5. Review generated PDF/report

**Expected Result**: 
- ❌ **Report title section is missing/blank**
- ❌ **No title displayed in report header area**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

### Test 1.2: Verify Disposition Display (Baseline)

**Objective**: Establish baseline for disposition information display

**Steps**:
1. Using same NC record from Test 1.1
2. Check if NC record has disposition data in NCLINE_D table
3. Generate report and review disposition section
4. Note current disposition display behavior

**Expected Result**: 
- 🔍 **Disposition section should show if data exists** (SHOW_DISPOSITION = 'T' for SUPPLIER)
- 📝 **Document current disposition display behavior**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

## Test Phase 2: Apply Database Fix

### Test 2.1: Database Configuration Update

**Objective**: Apply the database fix for SUPPLIER report type

**Steps**:
1. **Apply the Fix**:
   ```sql
   UPDATE NC_PROCESS_REPORT 
   SET SHOW_REPORT_TITLE = 'T', 
       REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)' 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
   COMMIT;
   ```

2. **Verify Fix Applied**:
   ```sql
   SELECT NC_RPT_TYPE, SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION 
   FROM NC_PROCESS_REPORT 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
   ```

**Expected Result**: 
- ✅ **SHOW_REPORT_TITLE = 'T'**
- ✅ **REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'**
- ✅ **SHOW_DISPOSITION = 'T' (unchanged)**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

## Test Phase 3: Post-Fix Validation

### Test 3.1: Verify Title Display After Fix

**Objective**: Confirm that NCR(RI) reports now display titles correctly

**Steps**:
1. Using same NC record from previous tests
2. Generate new report after configuration fix
3. Compare with pre-fix report
4. Verify title formatting and content

**Expected Result**: 
- ✅ **Report displays title: "Nonconformance Report (Receiving Inspection)"**
- ✅ **Title appears with gray background (#A1A1A1)**
- ✅ **Title is centered and bold formatted**
- ✅ **Title positioned correctly in report header**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

### Test 3.2: Verify Disposition Display Still Works

**Objective**: Confirm disposition information still displays correctly

**Test Scenarios**:

#### Scenario A: NC with Disposition Data
**Steps**:
1. Select NC record with existing disposition data
2. Generate report
3. Verify disposition section displays

**Expected Result**: 
- ✅ **Disposition section shows with "Disposition" header**
- ✅ **Disposition data displays correctly**
- ✅ **Disposition subreport renders properly**

**Actual Result**: ________________

#### Scenario B: NC without Disposition Data
**Steps**:
1. Select NC record without disposition data (e.g., NEW status)
2. Generate report
3. Verify disposition section behavior

**Expected Result**: 
- ✅ **Disposition section hidden or shows empty**
- ✅ **No errors in report generation**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

## Test Phase 4: Different NC Statuses

### Test 4.1: Multi-Status Disposition Testing

**Objective**: Verify disposition display across various NC statuses

#### Test 4.1.1: NEW Status NC
- **NC Number**: ________________
- **Status**: NEW
- **Has Disposition**: No
- **Expected**: No disposition section
- **Actual**: ________________
- **Result**: [ ] PASS [ ] FAIL

#### Test 4.1.2: WAITING_DISPOSITION Status NC
- **NC Number**: ________________
- **Status**: WAITING_DISPOSITION
- **Has Disposition**: Yes
- **Expected**: Full disposition section
- **Actual**: ________________
- **Result**: [ ] PASS [ ] FAIL

#### Test 4.1.3: CLOSED Status NC
- **NC Number**: ________________
- **Status**: CLOSED
- **Has Disposition**: Yes
- **Expected**: Complete disposition with approvals
- **Actual**: ________________
- **Result**: [ ] PASS [ ] FAIL

---

## Test Phase 5: Regression Testing

### Test 5.1: DEFAULT Report Type Unchanged

**Objective**: Verify DEFAULT report type functionality not affected

**Steps**:
1. Find NC record that uses DEFAULT report type
2. Generate DEFAULT report
3. Compare with baseline DEFAULT report (if available)
4. Verify DEFAULT report characteristics

**Expected Result**: 
- ✅ **DEFAULT report generates successfully**
- ✅ **DEFAULT report shows no title** (SHOW_REPORT_TITLE = 'F')
- ✅ **DEFAULT report format unchanged**
- ✅ **No errors or performance issues**

**Actual Result**: ________________

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

### Test 5.2: Other Report Types Impact Assessment

**Objective**: Verify other custom report types unaffected

**Steps**:
1. Identify other NC report types in system:
   ```sql
   SELECT DISTINCT NC_RPT_TYPE, COUNT(*) as usage_count
   FROM NC_PROCESS_REPORT 
   GROUP BY NC_RPT_TYPE 
   ORDER BY NC_RPT_TYPE;
   ```

2. Test each report type (if test data available)

#### Report Type: ________________
- **Configuration**: ________________
- **Test Result**: ________________
- **Status**: [ ] PASS [ ] FAIL [ ] N/A

#### Report Type: ________________
- **Configuration**: ________________
- **Test Result**: ________________
- **Status**: [ ] PASS [ ] FAIL [ ] N/A

---

## Test Phase 6: Performance and Integration

### Test 6.1: Performance Impact Assessment

**Objective**: Verify no performance degradation

**Metrics to Track**:
- **Report Generation Time (Before Fix)**: _______ seconds
- **Report Generation Time (After Fix)**: _______ seconds  
- **Performance Change**: _______% 
- **Memory Usage**: No significant change expected
- **Database Query Performance**: No change expected

**Status**: [ ] PASS [ ] FAIL [ ] N/A

---

### Test 6.2: Multi-Business Unit Testing

**Objective**: Verify fix works across business units (if applicable)

**Steps**:
1. Check if multiple business units exist
2. Apply fix to other business units if needed
3. Test report generation for different business units

**Business Units Tested**:
- **PRD**: [ ] PASS [ ] FAIL [ ] N/A
- **_______**: [ ] PASS [ ] FAIL [ ] N/A  
- **_______**: [ ] PASS [ ] FAIL [ ] N/A

---

## Test Phase 7: Edge Cases and Error Handling

### Test 7.1: Data Validation Edge Cases

#### Test 7.1.1: Long Title Handling
- **Setup**: Create configuration with very long report title
- **Expected**: Title truncates or wraps gracefully
- **Actual**: ________________
- **Status**: [ ] PASS [ ] FAIL [ ] N/A

#### Test 7.1.2: Special Characters in Title
- **Setup**: Test title with special characters
- **Expected**: Characters display correctly in PDF
- **Actual**: ________________
- **Status**: [ ] PASS [ ] FAIL [ ] N/A

#### Test 7.1.3: NULL Disposition Data Handling
- **Setup**: Force NULL ncDispositionDataSource parameter
- **Expected**: Disposition section hidden gracefully
- **Actual**: ________________
- **Status**: [ ] PASS [ ] FAIL [ ] N/A

---

## Final Validation Summary

### Overall Test Results

| Test Phase | Total Tests | Passed | Failed | N/A |
|------------|-------------|--------|--------|-----|
| Pre-Fix Validation | 2 | ___ | ___ | ___ |
| Apply Fix | 1 | ___ | ___ | ___ |
| Post-Fix Validation | 2 | ___ | ___ | ___ |
| Multi-Status Testing | 3 | ___ | ___ | ___ |
| Regression Testing | 2 | ___ | ___ | ___ |
| Performance & Integration | 2 | ___ | ___ | ___ |
| Edge Cases | 3 | ___ | ___ | ___ |
| **TOTAL** | **15** | **___** | **___** | **___** |

### Success Criteria Checklist

- [ ] ✅ **NCR(RI) reports display title correctly**
- [ ] ✅ **Title formatting matches specifications** 
- [ ] ✅ **Disposition information displays based on data availability**
- [ ] ✅ **No regression in other report types**
- [ ] ✅ **Performance impact within acceptable limits**
- [ ] ✅ **Multi-business unit support maintained**
- [ ] ✅ **Edge cases handled gracefully**

### Final Recommendation

**Overall Status**: [ ] ✅ READY FOR PRODUCTION [ ] ❌ ISSUES FOUND [ ] ⚠️ CONDITIONAL APPROVAL

**Notes**: 
_________________________________________________
_________________________________________________
_________________________________________________

### Rollback Plan (If Needed)

```sql
-- Restore original configuration
UPDATE NC_PROCESS_REPORT 
SET SHOW_REPORT_TITLE = 'F', 
    REPORT_TITLE = NULL 
WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
COMMIT;
```

---

**Test Executed By**: ________________  
**Date**: ________________  
**Environment**: ________________  
**Bug Reference**: 2446589  
**Agent**: Agent 3 - Report Validation Engineer