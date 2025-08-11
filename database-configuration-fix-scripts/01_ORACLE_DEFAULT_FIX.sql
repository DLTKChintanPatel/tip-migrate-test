-- =============================================================================
-- Bug 2446589 Fix: NCR (RI) Report Title Display Issue
-- Target: Oracle Database - Default Environment Configuration
-- Description: Fix SUPPLIER report type configuration to display report title
-- =============================================================================

SET DEFINE OFF;
SET SERVEROUTPUT ON;
WHENEVER SQLERROR EXIT SQL.SQLCODE;

-- Header information
BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('Bug 2446589 - NC Report Title Display Fix');
  DBMS_OUTPUT.PUT_LINE('Environment: Default (Oracle)');
  DBMS_OUTPUT.PUT_LINE('Date: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

-- Verify current configuration before applying fix
BEGIN
  DBMS_OUTPUT.PUT_LINE('CURRENT CONFIGURATION (Before Fix):');
END;
/

SELECT 'SUPPLIER Report Configuration:' AS INFO FROM DUAL;
SELECT 
    NC_RPT_TYPE,
    BUSINESS_UNIT,
    SHOW_REPORT_TITLE,
    REPORT_TITLE,
    SHOW_DISPOSITION
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD';

-- Verify NC Type to Report Type mapping
SELECT 'NC Type to Report Type Mapping:' AS INFO FROM DUAL;
SELECT 
    NC_TYPE,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND BUSINESS_UNIT = 'PRD';

-- Apply the fix - Update SUPPLIER report type configuration
BEGIN
  DBMS_OUTPUT.PUT_LINE('APPLYING FIX...');
END;
/

UPDATE NC_PROCESS_REPORT 
SET 
    SHOW_REPORT_TITLE = 'T',
    REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)',
    DATE_MODIFIED = SYSDATE,
    WHO_MODIFIED = 'BUG_2446589_FIX'
WHERE NC_RPT_TYPE = 'SUPPLIER' 
  AND BUSINESS_UNIT = 'PRD';

-- Verify the fix was applied
BEGIN
  DBMS_OUTPUT.PUT_LINE('CONFIGURATION AFTER FIX:');
END;
/

SELECT 'UPDATED SUPPLIER Report Configuration:' AS INFO FROM DUAL;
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

-- Commit changes
COMMIT;

BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('Fix applied successfully!');
  DBMS_OUTPUT.PUT_LINE('- SHOW_REPORT_TITLE changed from F to T');
  DBMS_OUTPUT.PUT_LINE('- REPORT_TITLE set to meaningful value');
  DBMS_OUTPUT.PUT_LINE('Changes committed to database.');
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

EXIT;