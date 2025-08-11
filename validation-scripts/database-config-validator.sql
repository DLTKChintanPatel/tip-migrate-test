-- Database Configuration Validator for NCR(RI) Report Fix
-- Bug 2446589 - NC Report Title/Disposition Display Issue
-- Created by Agent 3 - Report Validation Engineer

-- =============================================================================
-- PRE-FIX VALIDATION QUERIES
-- =============================================================================

-- Query 1: Verify current SUPPLIER report type configuration
SELECT 'PRE-FIX VALIDATION' as validation_phase,
       'SUPPLIER Report Configuration' as test_case,
       NC_RPT_TYPE,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       SHOW_DISPOSITION,
       BUSINESS_UNIT,
       CASE 
         WHEN SHOW_REPORT_TITLE = 'F' AND REPORT_TITLE IS NULL THEN 'ISSUE CONFIRMED'
         ELSE 'CONFIGURATION UNEXPECTED'
       END as validation_result
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD';

-- Query 2: Verify RI to SUPPLIER mapping
SELECT 'PRE-FIX VALIDATION' as validation_phase,
       'RI Type Mapping' as test_case,
       NC_TYPE,
       NC_RPT_TYPE,
       BUSINESS_UNIT,
       CASE 
         WHEN NC_RPT_TYPE = 'SUPPLIER' THEN 'MAPPING CONFIRMED'
         ELSE 'MAPPING UNEXPECTED'
       END as validation_result
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND BUSINESS_UNIT = 'PRD';

-- Query 3: Verify DEFAULT report type remains unchanged
SELECT 'PRE-FIX VALIDATION' as validation_phase,
       'DEFAULT Report Baseline' as test_case,
       NC_RPT_TYPE,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       SHOW_DISPOSITION,
       BUSINESS_UNIT
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'DEFAULT' 
  AND BUSINESS_UNIT = 'PRD';

-- =============================================================================
-- POST-FIX VALIDATION QUERIES
-- =============================================================================

-- Query 4: Validate SUPPLIER report configuration after fix
SELECT 'POST-FIX VALIDATION' as validation_phase,
       'SUPPLIER Report After Fix' as test_case,
       NC_RPT_TYPE,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       SHOW_DISPOSITION,
       BUSINESS_UNIT,
       CASE 
         WHEN SHOW_REPORT_TITLE = 'T' AND REPORT_TITLE IS NOT NULL THEN 'FIX SUCCESS'
         WHEN SHOW_REPORT_TITLE = 'F' AND REPORT_TITLE IS NULL THEN 'FIX NOT APPLIED'
         ELSE 'CONFIGURATION PARTIAL'
       END as validation_result
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD';

-- Query 5: Verify DEFAULT report type still unchanged after fix
SELECT 'POST-FIX VALIDATION' as validation_phase,
       'DEFAULT Report After Fix' as test_case,
       NC_RPT_TYPE,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       SHOW_DISPOSITION,
       BUSINESS_UNIT,
       'NO_CHANGE_EXPECTED' as validation_result
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'DEFAULT' 
  AND BUSINESS_UNIT = 'PRD';

-- =============================================================================
-- COMPREHENSIVE CONFIGURATION AUDIT
-- =============================================================================

-- Query 6: All report types configuration overview
SELECT 'CONFIGURATION AUDIT' as validation_phase,
       'All Report Types' as test_case,
       NC_RPT_TYPE,
       NC_RPT_TYPE_ORDER,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       SHOW_DISPOSITION,
       SHOW_CREATE_PRE,
       SHOW_CLOSURE,
       BUSINESS_UNIT
FROM NC_PROCESS_REPORT 
WHERE BUSINESS_UNIT = 'PRD'
ORDER BY NC_RPT_TYPE_ORDER;

-- Query 7: All NC type to report type mappings
SELECT 'CONFIGURATION AUDIT' as validation_phase,
       'NC Type Mappings' as test_case,
       NC_TYPE,
       NC_RPT_TYPE,
       BUSINESS_UNIT,
       CASE 
         WHEN NC_TYPE = 'RI' AND NC_RPT_TYPE = 'SUPPLIER' THEN 'TARGET MAPPING'
         ELSE 'OTHER MAPPING'
       END as mapping_category
FROM NC_TYPE_RPT_TYPE_REL 
WHERE BUSINESS_UNIT = 'PRD'
ORDER BY NC_TYPE;

-- =============================================================================
-- BUSINESS UNIT CROSS-VALIDATION
-- =============================================================================

-- Query 8: Verify fix applied to all relevant business units
SELECT 'BUSINESS UNIT VALIDATION' as validation_phase,
       'SUPPLIER Config All BUs' as test_case,
       BUSINESS_UNIT,
       SHOW_REPORT_TITLE,
       REPORT_TITLE,
       CASE 
         WHEN SHOW_REPORT_TITLE = 'T' AND REPORT_TITLE IS NOT NULL THEN 'CONFIGURED'
         ELSE 'NEEDS_FIX'
       END as bu_status
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER'
ORDER BY BUSINESS_UNIT;

-- =============================================================================
-- DATA INTEGRITY CHECKS
-- =============================================================================

-- Query 9: Check for orphaned configurations
SELECT 'DATA INTEGRITY' as validation_phase,
       'Orphaned Configurations' as test_case,
       npr.NC_RPT_TYPE,
       npr.BUSINESS_UNIT,
       COUNT(ntr.NC_TYPE) as mapped_nc_types
FROM NC_PROCESS_REPORT npr
LEFT JOIN NC_TYPE_RPT_TYPE_REL ntr ON npr.NC_RPT_TYPE = ntr.NC_RPT_TYPE 
  AND npr.BUSINESS_UNIT = ntr.BUSINESS_UNIT
GROUP BY npr.NC_RPT_TYPE, npr.BUSINESS_UNIT
HAVING COUNT(ntr.NC_TYPE) = 0;

-- Query 10: Validate consistency of boolean flags
SELECT 'DATA INTEGRITY' as validation_phase,
       'Boolean Flag Consistency' as test_case,
       NC_RPT_TYPE,
       BUSINESS_UNIT,
       SHOW_REPORT_TITLE,
       SHOW_DISPOSITION,
       SHOW_CREATE_PRE,
       SHOW_CLOSURE,
       CASE 
         WHEN SHOW_REPORT_TITLE NOT IN ('T', 'F') THEN 'INVALID_SHOW_TITLE'
         WHEN SHOW_DISPOSITION NOT IN ('T', 'F') THEN 'INVALID_SHOW_DISPOSITION'
         WHEN SHOW_CREATE_PRE NOT IN ('T', 'F') THEN 'INVALID_SHOW_CREATE'
         WHEN SHOW_CLOSURE NOT IN ('T', 'F') THEN 'INVALID_SHOW_CLOSURE'
         ELSE 'VALID_FLAGS'
       END as flag_validation
FROM NC_PROCESS_REPORT
WHERE flag_validation != 'VALID_FLAGS';

-- =============================================================================
-- PERFORMANCE MONITORING QUERIES
-- =============================================================================

-- Query 11: Report generation performance baseline
SELECT 'PERFORMANCE MONITORING' as validation_phase,
       'Report Config Query Performance' as test_case,
       COUNT(*) as total_configs,
       COUNT(CASE WHEN SHOW_REPORT_TITLE = 'T' THEN 1 END) as title_enabled_count,
       COUNT(CASE WHEN SHOW_DISPOSITION = 'T' THEN 1 END) as disposition_enabled_count,
       ROUND(AVG(LENGTH(REPORT_TITLE)), 2) as avg_title_length
FROM NC_PROCESS_REPORT;

-- =============================================================================
-- EXECUTION INSTRUCTIONS
-- =============================================================================

/*
VALIDATION SCRIPT EXECUTION GUIDE:

1. PRE-FIX VALIDATION:
   - Execute queries 1-3 before applying database fix
   - Save results for comparison
   - Confirm issue exists before proceeding

2. APPLY DATABASE FIX:
   UPDATE NC_PROCESS_REPORT 
   SET SHOW_REPORT_TITLE = 'T', 
       REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)' 
   WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';

3. POST-FIX VALIDATION:
   - Execute queries 4-5 after applying fix
   - Verify fix was applied correctly
   - Confirm no unintended changes to other configurations

4. COMPREHENSIVE AUDIT:
   - Execute queries 6-11 for complete validation
   - Review all results for anomalies
   - Document any unexpected configurations

5. REPORTING:
   - Save all query results
   - Compare pre-fix and post-fix states
   - Generate validation report

EXPECTED RESULTS:
- Query 1: Should show SHOW_REPORT_TITLE = 'F', REPORT_TITLE = NULL
- Query 4: Should show SHOW_REPORT_TITLE = 'T', REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'
- All other queries: Should show stable configurations
*/