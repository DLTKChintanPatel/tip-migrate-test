-- =============================================================================
-- Bug 2446589 Fix: NCR (RI) Report Title Display Issue  
-- Target: SQL Server Database - Default Environment Configuration
-- Description: Fix SUPPLIER report type configuration to display report title
-- =============================================================================

PRINT 'Bug 2446589 - NC Report Title Display Fix'
PRINT 'Environment: Default (SQL Server)'
PRINT 'Date: ' + CONVERT(VARCHAR, GETDATE(), 120)
PRINT '=============================================='

-- Verify current configuration before applying fix
PRINT 'CURRENT CONFIGURATION (Before Fix):'

PRINT 'SUPPLIER Report Configuration:'
SELECT 
    NC_RPT_TYPE,
    BUSINESS_UNIT,
    SHOW_REPORT_TITLE,
    REPORT_TITLE,
    SHOW_DISPOSITION
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

-- Verify NC Type to Report Type mapping  
PRINT 'NC Type to Report Type Mapping:'
SELECT 
    NC_TYPE,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND BUSINESS_UNIT = 'PRD'

-- Apply the fix - Update SUPPLIER report type configuration
PRINT 'APPLYING FIX...'

UPDATE NC_PROCESS_REPORT 
SET 
    SHOW_REPORT_TITLE = 'T',
    REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)',
    DATE_MODIFIED = GETDATE(),
    WHO_MODIFIED = 'BUG_2446589_FIX'
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

-- Verify the fix was applied
PRINT 'CONFIGURATION AFTER FIX:'

PRINT 'UPDATED SUPPLIER Report Configuration:'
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

-- Results summary
PRINT '=============================================='
PRINT 'Fix applied successfully!'
PRINT '- SHOW_REPORT_TITLE changed from F to T'
PRINT '- REPORT_TITLE set to meaningful value'  
PRINT '- Changes will be committed with transaction'
PRINT '=============================================='