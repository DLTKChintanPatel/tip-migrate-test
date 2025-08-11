# NCR(RI) Report Generation - Comprehensive Test Scenarios
## Bug 2446589 - NC Report Title/Disposition Display Issue

### Test Environment Setup
- **Database**: Oracle or SQL Server with TipQA schema
- **Report Engine**: Jasper Reports
- **Test Data**: NCR records with RI (Receiving Inspection) type
- **Configuration**: Before and after database fixes

---

## Test Scenario Group 1: Title Display Functionality

### TS-001: Pre-Fix Validation - SUPPLIER Report Type Configuration
**Objective**: Validate current incorrect configuration causing title display issue

**Pre-conditions**:
- NC_PROCESS_REPORT table contains SUPPLIER record with SHOW_REPORT_TITLE = 'F'
- NC_TYPE_RPT_TYPE_REL maps RI type to SUPPLIER report type

**Test Steps**:
1. Query database to verify current configuration:
   ```sql
   SELECT NC_RPT_TYPE, SHOW_REPORT_TITLE, REPORT_TITLE 
   FROM NC_PROCESS_REPORT 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
   ```
2. Generate NCR(RI) report using existing configuration
3. Inspect generated report output (PDF/HTML)

**Expected Results**:
- SHOW_REPORT_TITLE = 'F' in database
- REPORT_TITLE = NULL in database
- Generated report shows NO title section
- Report title area is blank/missing

**Status**: ❌ FAILING (Current Bug)

---

### TS-002: Post-Fix Validation - SUPPLIER Report Type Title Display
**Objective**: Validate title displays correctly after configuration fix

**Pre-conditions**:
- Database configuration updated: SHOW_REPORT_TITLE = 'T', REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'

**Test Steps**:
1. Apply database fix:
   ```sql
   UPDATE NC_PROCESS_REPORT 
   SET SHOW_REPORT_TITLE = 'T', 
       REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)' 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
   ```
2. Generate NCR(RI) report with same test data
3. Verify title display in generated report

**Expected Results**:
- SHOW_REPORT_TITLE = 'T' in database
- REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)' in database
- Generated report displays title prominently
- Title appears with gray background (#A1A1A1) and bold font
- Title text is centered and properly formatted

**Status**: ✅ EXPECTED TO PASS (After Fix)

---

### TS-003: Title Template Logic Validation
**Objective**: Verify JRXML template processes showReportTitle flag correctly

**Test Steps**:
1. Review ncProcessReport.jrxml lines 94-101
2. Verify printWhenExpression logic: `new Boolean("T".equals($F{showReportTitle}))`
3. Test with showReportTitle = 'T' and showReportTitle = 'F'
4. Validate textFieldExpression displays $F{reportTitle} content

**Expected Results**:
- Template logic correctly evaluates boolean condition
- Title section renders only when showReportTitle = 'T'
- Title content displays from reportTitle field
- Visual formatting matches specifications (gray background, bold, centered)

**Status**: ✅ TEMPLATE LOGIC CORRECT

---

## Test Scenario Group 2: Disposition Information Display

### TS-004: Disposition Display with Various NC Statuses
**Objective**: Validate disposition information shows correctly across different NC statuses

**Test Data Variations**:
1. NC Status: NEW (no disposition data)
2. NC Status: WORK_IN_PROGRESS (partial disposition)
3. NC Status: WAITING_DISPOSITION (full disposition data)
4. NC Status: CLOSED (complete disposition with approvals)

**Test Steps**:
1. Create NC records with each status variation
2. Generate NCR(RI) reports for each
3. Verify disposition section visibility and content

**Expected Results**:
- NEW: Disposition section hidden or shows "No disposition available"
- WORK_IN_PROGRESS: Shows partial disposition data
- WAITING_DISPOSITION: Shows complete disposition information
- CLOSED: Shows final disposition with approval signatures

**Status**: 🔄 TO BE VALIDATED

---

### TS-005: Disposition Template Logic Validation
**Objective**: Verify disposition display conditions in JRXML template

**Test Steps**:
1. Review ncProcessReport.jrxml lines 263-295
2. Validate printWhenExpression: `new Boolean("T".equals($F{showDisposition}) && $P{ncDispositionDataSource} != null)`
3. Test with showDisposition = 'T'/'F' and null/populated ncDispositionDataSource
4. Verify data source expression: `$P{ncDispositionDataSource}`

**Expected Results**:
- Disposition section shows only when showDisposition = 'T' AND ncDispositionDataSource != null
- Template correctly handles null data source scenarios
- Disposition data renders from ncDispositionDataSource parameter

**Status**: ✅ TEMPLATE LOGIC CORRECT

---

## Test Scenario Group 3: Cross-Report Type Regression Testing

### TS-006: DEFAULT Report Type - No Impact Validation
**Objective**: Ensure DEFAULT report type remains unaffected by SUPPLIER fixes

**Test Steps**:
1. Verify DEFAULT report type configuration unchanged
2. Generate DEFAULT reports before and after SUPPLIER fix
3. Compare reports for any unintended changes
4. Validate DEFAULT report title functionality (if configured)

**Expected Results**:
- DEFAULT report type configuration unchanged
- Generated DEFAULT reports identical before/after fix
- No performance or formatting degradation
- DEFAULT report features function normally

**Status**: 🔄 TO BE VALIDATED

---

### TS-007: Custom Report Types - Configuration Integrity
**Objective**: Validate other custom report types remain unaffected

**Test Steps**:
1. Identify all NC_RPT_TYPE values in NC_PROCESS_REPORT table
2. Generate reports for each type (if test data available)
3. Verify no cross-contamination of configuration changes
4. Validate report-specific features function correctly

**Expected Results**:
- All custom report types maintain their configurations
- Report generation successful for all types
- Type-specific features work as designed
- No configuration conflicts introduced

**Status**: 🔄 TO BE VALIDATED

---

## Test Scenario Group 4: Data Integration and Service Layer

### TS-008: NonconformanceReportService Integration
**Objective**: Validate service layer correctly retrieves and processes report configuration

**Test Steps**:
1. Review NonconformanceReportService.fillJasperReportFromUI() method
2. Verify ncProcessReportDAO.getNcProcessReportRecordData() call
3. Test service method with updated configuration
4. Validate parameter population for Jasper report

**Expected Results**:
- Service correctly retrieves updated SUPPLIER configuration
- showReportTitle parameter set to 'T'
- reportTitle parameter populated with correct value
- All report parameters properly mapped

**Status**: 🔄 TO BE VALIDATED

---

### TS-009: Data Access Layer Validation
**Objective**: Verify DAO layer correctly retrieves configuration from database

**Test Steps**:
1. Review NcProcessReportDAO.getNcProcessReportRecordData() method
2. Execute direct database queries to verify data retrieval
3. Test with updated SUPPLIER configuration
4. Validate SQL query logic and result mapping

**Expected Results**:
- DAO returns correct configuration for SUPPLIER report type
- All database fields properly mapped to result objects
- Updated configuration values reflected in DAO response
- No caching issues preventing configuration updates

**Status**: 🔄 TO BE VALIDATED

---

## Test Scenario Group 5: End-to-End Integration Testing

### TS-010: Complete NCR(RI) Report Generation Workflow
**Objective**: Validate entire workflow from UI request to PDF generation

**Test Steps**:
1. Access NCR module in UI
2. Select NCR record with RI type
3. Generate report using "Print Report" functionality
4. Verify PDF generation with correct title and disposition
5. Test with different user permissions and business units

**Expected Results**:
- Report generation completes successfully
- PDF contains properly formatted title
- Disposition information displays correctly (when available)
- No errors in application logs
- Performance within acceptable limits

**Status**: 🔄 TO BE VALIDATED

---

### TS-011: Multi-Business Unit Configuration
**Objective**: Validate fix works across different business units

**Test Steps**:
1. Apply configuration fix to multiple business units
2. Generate NCR(RI) reports for different business units
3. Verify title display consistency across business units
4. Test cross-business unit report generation scenarios

**Expected Results**:
- Configuration fix applied correctly to all business units
- Title displays consistently across business units
- No business unit-specific configuration conflicts
- Cross-BU scenarios work as expected

**Status**: 🔄 TO BE VALIDATED

---

## Test Data Requirements

### Sample NC Records for Testing
```sql
-- Test Data: NCR(RI) Records with varying disposition status
-- Record 1: NEW status (no disposition)
-- Record 2: WAITING_DISPOSITION (has disposition data)
-- Record 3: CLOSED (complete with approvals)
```

### Database Configuration States
- **Before Fix**: SHOW_REPORT_TITLE = 'F', REPORT_TITLE = NULL
- **After Fix**: SHOW_REPORT_TITLE = 'T', REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'

---

## Success Criteria
1. ✅ All title display tests pass after configuration fix
2. ✅ Disposition information displays correctly based on data availability
3. ✅ No regression in other report types
4. ✅ Performance remains within acceptable limits
5. ✅ End-to-end workflow functions correctly
6. ✅ Multi-business unit support maintained

---

## Risk Mitigation
- **Rollback Plan**: Maintain backup of original configuration
- **Testing Environment**: Test all scenarios in non-production environment first
- **Validation Scripts**: Automated scripts for continuous validation
- **Performance Monitoring**: Monitor report generation times before/after fix

---

*Created by Agent 3 - Report Validation Engineer*
*Date: 2025-08-11*
*Bug Reference: 2446589*