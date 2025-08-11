-- =============================================================================
-- Bug 2446589 Rollback: NCR (RI) Report Title Display Issue
-- Target: SQL Server Database - Rollback to Original Configuration  
-- Description: Restore SUPPLIER report type to original configuration
-- =============================================================================

PRINT 'Bug 2446589 - ROLLBACK SCRIPT'
PRINT 'Restoring original configuration'
PRINT 'Environment: SQL Server'
PRINT 'Date: ' + CONVERT(VARCHAR, GETDATE(), 120)
PRINT '=============================================='

-- Display current configuration before rollback
PRINT 'CURRENT CONFIGURATION (Before Rollback):'

PRINT 'Current SUPPLIER Report Configuration:'
SELECT 
    NC_RPT_TYPE,
    BUSINESS_UNIT,
    SHOW_REPORT_TITLE,
    REPORT_TITLE,
    SHOW_DISPOSITION,
    WHO_MODIFIED,
    DATE_MODIFIED
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

-- Perform rollback - Restore original values based on Default configuration analysis
PRINT 'PERFORMING ROLLBACK...'
PRINT 'Restoring SUPPLIER report type to original values:'
PRINT '  SHOW_REPORT_TITLE: F'
PRINT '  REPORT_TITLE: NULL'

UPDATE NC_PROCESS_REPORT 
SET 
    SHOW_REPORT_TITLE = 'F',               -- Original value from Default/sqlserver/NC_PROCESS_REPORT.sql
    REPORT_TITLE = NULL,                    -- Original value from Default/sqlserver/NC_PROCESS_REPORT.sql  
    DATE_MODIFIED = GETDATE(),
    WHO_MODIFIED = 'BUG_2446589_ROLLBACK'
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

-- Verify rollback was successful
PRINT 'CONFIGURATION AFTER ROLLBACK:'

PRINT 'RESTORED SUPPLIER Report Configuration:'
SELECT 
    NC_RPT_TYPE,
    BUSINESS_UNIT,
    SHOW_REPORT_TITLE,
    REPORT_TITLE,
    SHOW_DISPOSITION,
    WHO_MODIFIED,
    DATE_MODIFIED
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

PRINT '=============================================='
PRINT 'ROLLBACK COMPLETED SUCCESSFULLY!'
PRINT 'SUPPLIER report type restored to original configuration:'
PRINT '- SHOW_REPORT_TITLE: F (title will not display)'
PRINT '- REPORT_TITLE: NULL (no title content)'
PRINT 'NCR (RI) reports will not display titles again.'
PRINT '=============================================='

-- Warning message
PRINT 'WARNING: Original issue has been restored!'
PRINT 'Bug 2446589 symptoms will reappear:'
PRINT '- NCR (RI) reports will not show report title'
PRINT 'To re-apply fix, run the corresponding fix script.'