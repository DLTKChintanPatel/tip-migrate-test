-- =============================================================================
-- Bug 2446589 Rollback: NCR (RI) Report Title Display Issue
-- Target: Oracle Database - Rollback to Original Configuration
-- Description: Restore SUPPLIER report type to original configuration
-- =============================================================================

SET DEFINE OFF;
SET SERVEROUTPUT ON;
WHENEVER SQLERROR EXIT SQL.SQLCODE;

-- Header information
BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('Bug 2446589 - ROLLBACK SCRIPT');
  DBMS_OUTPUT.PUT_LINE('Restoring original configuration');
  DBMS_OUTPUT.PUT_LINE('Environment: Oracle');
  DBMS_OUTPUT.PUT_LINE('Date: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

-- Display current configuration before rollback
BEGIN
  DBMS_OUTPUT.PUT_LINE('CURRENT CONFIGURATION (Before Rollback):');
END;
/

SELECT 'Current SUPPLIER Report Configuration:' AS INFO FROM DUAL;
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
  AND BUSINESS_UNIT = 'PRD';

-- Perform rollback - Restore original values based on Default configuration analysis
BEGIN
  DBMS_OUTPUT.PUT_LINE('PERFORMING ROLLBACK...');
  DBMS_OUTPUT.PUT_LINE('Restoring SUPPLIER report type to original values:');
  DBMS_OUTPUT.PUT_LINE('  SHOW_REPORT_TITLE: F');
  DBMS_OUTPUT.PUT_LINE('  REPORT_TITLE: NULL');
END;
/

UPDATE NC_PROCESS_REPORT 
SET 
    SHOW_REPORT_TITLE = 'F',               -- Original value from Default/oracle/NC_PROCESS_REPORT.sql line 10
    REPORT_TITLE = NULL,                    -- Original value from Default/oracle/NC_PROCESS_REPORT.sql line 10
    DATE_MODIFIED = SYSDATE,
    WHO_MODIFIED = 'BUG_2446589_ROLLBACK'
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD';

-- Verify rollback was successful
BEGIN
  DBMS_OUTPUT.PUT_LINE('CONFIGURATION AFTER ROLLBACK:');
END;
/

SELECT 'RESTORED SUPPLIER Report Configuration:' AS INFO FROM DUAL;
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
  AND BUSINESS_UNIT = 'PRD';

-- Commit rollback changes
COMMIT;

BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('ROLLBACK COMPLETED SUCCESSFULLY!');
  DBMS_OUTPUT.PUT_LINE('SUPPLIER report type restored to original configuration:');
  DBMS_OUTPUT.PUT_LINE('- SHOW_REPORT_TITLE: F (title will not display)');
  DBMS_OUTPUT.PUT_LINE('- REPORT_TITLE: NULL (no title content)');
  DBMS_OUTPUT.PUT_LINE('NCR (RI) reports will not display titles again.');
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

-- Warning message
BEGIN
  DBMS_OUTPUT.PUT_LINE('WARNING: Original issue has been restored!');
  DBMS_OUTPUT.PUT_LINE('Bug 2446589 symptoms will reappear:');
  DBMS_OUTPUT.PUT_LINE('- NCR (RI) reports will not show report title');
  DBMS_OUTPUT.PUT_LINE('To re-apply fix, run the corresponding fix script.');
END;
/

EXIT;