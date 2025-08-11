-- =============================================================================
-- Bug 2446589 Fix: NCR (RI) Report Title Display Issue
-- Target: SQL Server Database - Update Environment (Existing Installations)  
-- Description: Update script for existing installations to fix SUPPLIER report type
-- =============================================================================

-- This script should be named following the existing Update environment pattern
-- Suggested filename: m250811a.sql (based on date pattern in Update folder)

PRINT 'TipQA Update Script: m250811a.sql'
PRINT 'Bug Fix: 2446589 - NC Report Title Display'
PRINT 'Description: Fix SUPPLIER report configuration'
PRINT 'Date: ' + CONVERT(VARCHAR, GETDATE(), 120)
PRINT '=============================================='

-- Check if fix is needed (avoid duplicate application)
DECLARE @count INT = 0
DECLARE @current_title NVARCHAR(500)
DECLARE @current_show_title NCHAR(1)

SELECT @count = COUNT(*), 
       @current_title = MAX(REPORT_TITLE),
       @current_show_title = MAX(SHOW_REPORT_TITLE)
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD'

IF @count = 0
BEGIN
    PRINT 'WARNING: SUPPLIER report type not found. Creating entry...'
    
    -- Get next primary key value (assuming identity or manual increment)
    DECLARE @next_pk INT
    SELECT @next_pk = ISNULL(MAX(NC_PROCESS_REPORT_PK), 0) + 1 FROM NC_PROCESS_REPORT
    
    -- Insert SUPPLIER report type if it doesn't exist
    SET IDENTITY_INSERT NC_PROCESS_REPORT ON
    
    INSERT INTO NC_PROCESS_REPORT (
        NC_PROCESS_REPORT_PK,NC_RPT_TYPE,NC_RPT_TYPE_ORDER,SHOW_CREATE_PRE,
        SHOW_CAUSE_CA,SHOW_DISPOSITION,SHOW_APPROVALS,SHOW_CLOSURE,
        SHOW_ACTION_HIST,SHOW_PART_COST,DFLT_LINES_HEADER,DFLT_LINES_BODY,
        DFLT_LINES_FOOTER,REPORT_STYLE,ATTENTION,SHOW_ATTENTION,
        NC_RPT_INT_EXT,REPORT_TITLE,SHOW_REPORT_TITLE,INTRO_MTSN,
        SHOW_INTRO_MTSN,CLOSE_MTSN,SHOW_CLOSE_MTSN,AUTHOR,SHOW_AUTHOR,
        AUTH_TITLE,SHOW_AUTH_TILE,BUSINESS_UNIT,SHOW_BLANK_WCL,
        SHOW_BLANK_WA,SHOW_BLANK_WD,SHOW_BLANK_WCA,NC_HEADER_FROM,
        NC_HEADER_SUBJECT,NC_HEADER_CC,NC_HEADER_MESSAGE,NC_FOOTER_MESSAGE,
        MASS_EMAIL_SELECTION,NC_ENABLE_SUP_EMAIL_DEST,NC_HEADER_REPLY_TO,
        PAGE_HEADER_MTSN,PAGE_FOOTER_MTSN,ADD_PAGE_HEADER,ADD_PAGE_FOOTER,
        SHOW_IDENTIFICATION,REPORT_ID_TYPE,ALLOW_REPORT_NEW,ALLOW_REPORT_SPR,
        ALLOW_REPORT_WPD,ALLOW_REPORT_WCA,ALLOW_REPORT_WD,ALLOW_REPORT_WA,
        ALLOW_REPORT_WCL,ALLOW_REPORT_CLS,ALLOW_REPORT_VD,
        DEFAULT_POPUP_CHECKBOX,SHOW_INVESTIGATION_TEXT,EXCLUDE_PROCESSING_DATES,
        PRINT_TASK_PLAN_END,SUPPRESS_SUBASSY,GROUP_REPORT_BY,WHO_MODIFIED,DATE_MODIFIED
    ) VALUES (
        @next_pk,N'SUPPLIER',CAST(2 AS Numeric(10,0)),N'T',N'F',N'T',N'F',N'T',
        N'F',N'F',NULL,NULL,NULL,N'N',NULL,N'F',N'I',
        N'Nonconformance Report (Receiving Inspection)',N'T',CAST(0 AS Numeric(10,0)),
        N'F',CAST(0 AS Numeric(10,0)),N'F',NULL,N'F',NULL,N'F',N'PRD',N'F',N'F',
        N'F',N'F',NULL,NULL,NULL,NULL,NULL,N'Q',N'T',NULL,CAST(0 AS Numeric(10,0)),
        CAST(0 AS Numeric(10,0)),N'F',N'F',N'T',N'F',N'T',N'T',N'T',N'T',N'T',
        N'T',N'T',N'T',N'T',N'F',N'F',N'T',N'F',N'T',N'L',N'BUG_2446589_FIX',GETDATE()
    )
    
    SET IDENTITY_INSERT NC_PROCESS_REPORT OFF
    
    PRINT 'SUPPLIER report type created with correct configuration.'
END
ELSE IF @current_show_title = 'T' AND @current_title IS NOT NULL
BEGIN
    PRINT 'INFO: Fix already applied. Current configuration:'
    PRINT '  SHOW_REPORT_TITLE: ' + @current_show_title
    PRINT '  REPORT_TITLE: ' + ISNULL(@current_title, 'NULL')
    PRINT 'No action required.'
END
ELSE
BEGIN
    PRINT 'INFO: Applying fix to existing SUPPLIER report type...'
    
    -- Update existing SUPPLIER report type
    UPDATE NC_PROCESS_REPORT 
    SET 
        SHOW_REPORT_TITLE = 'T',
        REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)',
        WHO_MODIFIED = 'BUG_2446589_FIX',
        DATE_MODIFIED = GETDATE()
    WHERE NC_RPT_TYPE = 'SUPPLIER' 
      AND BUSINESS_UNIT = 'PRD'
    
    PRINT 'SUPPLIER report type updated successfully.'
END

-- Verify NC_TYPE_RPT_TYPE_REL mapping exists
DECLARE @mapping_count INT = 0

SELECT @mapping_count = COUNT(*) 
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND NC_RPT_TYPE = 'SUPPLIER'
  AND BUSINESS_UNIT = 'PRD'

IF @mapping_count = 0
BEGIN
    PRINT 'WARNING: NC Type mapping not found. Creating mapping...'
    
    INSERT INTO NC_TYPE_RPT_TYPE_REL (
        NC_TYPE,NC_RPT_TYPE,BUSINESS_UNIT,WHO_MODIFIED,DATE_MODIFIED
    ) VALUES (
        N'RI',N'SUPPLIER',N'PRD',N'BUG_2446589_FIX',GETDATE()
    )
    
    PRINT 'NC Type to Report Type mapping created.'
END
ELSE
BEGIN
    PRINT 'INFO: NC Type mapping already exists - no action required.'
END

-- Final verification
PRINT 'FINAL CONFIGURATION VERIFICATION:'

PRINT 'Final SUPPLIER Report Configuration:'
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

PRINT 'NC Type Mapping Verification:'
SELECT 
    NC_TYPE,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND BUSINESS_UNIT = 'PRD'

PRINT '=============================================='
PRINT 'Update Script m250811a.sql completed successfully!'
PRINT 'Bug 2446589 fix applied.'
PRINT '=============================================='