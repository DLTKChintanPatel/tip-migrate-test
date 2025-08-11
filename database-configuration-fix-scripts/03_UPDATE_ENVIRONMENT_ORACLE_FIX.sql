-- =============================================================================
-- Bug 2446589 Fix: NCR (RI) Report Title Display Issue
-- Target: Oracle Database - Update Environment (Existing Installations)
-- Description: Update script for existing installations to fix SUPPLIER report type
-- =============================================================================

SET DEFINE OFF;
SET SERVEROUTPUT ON;
WHENEVER SQLERROR EXIT SQL.SQLCODE;

-- This script should be named following the existing Update environment pattern
-- Suggested filename: o250811a.sql (based on date pattern in Update folder)

BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('TipQA Update Script: o250811a.sql');
  DBMS_OUTPUT.PUT_LINE('Bug Fix: 2446589 - NC Report Title Display');
  DBMS_OUTPUT.PUT_LINE('Description: Fix SUPPLIER report configuration');
  DBMS_OUTPUT.PUT_LINE('Date: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

-- Check if fix is needed (avoid duplicate application)
DECLARE
  v_count NUMBER := 0;
  v_current_title VARCHAR2(500);
  v_current_show_title CHAR(1);
BEGIN
  SELECT COUNT(*), 
         MAX(REPORT_TITLE),
         MAX(SHOW_REPORT_TITLE)
  INTO v_count, v_current_title, v_current_show_title
  FROM NC_PROCESS_REPORT 
  WHERE NC_RPT_TYPE = 'SUPPLIER' 
    AND BUSINESS_UNIT = 'PRD';
  
  IF v_count = 0 THEN
    DBMS_OUTPUT.PUT_LINE('WARNING: SUPPLIER report type not found. Creating entry...');
    
    -- Insert SUPPLIER report type if it doesn't exist
    INSERT INTO NC_PROCESS_REPORT (
      NC_RPT_TYPE,NC_RPT_TYPE_ORDER,SHOW_CREATE_PRE,SHOW_CAUSE_CA,
      SHOW_DISPOSITION,SHOW_APPROVALS,SHOW_CLOSURE,SHOW_ACTION_HIST,
      SHOW_PART_COST,DFLT_LINES_HEADER,DFLT_LINES_BODY,DFLT_LINES_FOOTER,
      REPORT_STYLE,ATTENTION,SHOW_ATTENTION,NC_RPT_INT_EXT,
      REPORT_TITLE,SHOW_REPORT_TITLE,INTRO_MTSN,SHOW_INTRO_MTSN,
      CLOSE_MTSN,SHOW_CLOSE_MTSN,AUTHOR,SHOW_AUTHOR,AUTH_TITLE,
      SHOW_AUTH_TILE,BUSINESS_UNIT,SHOW_BLANK_WCL,SHOW_BLANK_WA,
      SHOW_BLANK_WD,SHOW_BLANK_WCA,NC_HEADER_FROM,NC_HEADER_SUBJECT,
      NC_HEADER_CC,NC_HEADER_MESSAGE,NC_FOOTER_MESSAGE,MASS_EMAIL_SELECTION,
      NC_ENABLE_SUP_EMAIL_DEST,NC_HEADER_REPLY_TO,PAGE_HEADER_MTSN,
      PAGE_FOOTER_MTSN,ADD_PAGE_HEADER,ADD_PAGE_FOOTER,SHOW_IDENTIFICATION,
      REPORT_ID_TYPE,ALLOW_REPORT_NEW,ALLOW_REPORT_SPR,ALLOW_REPORT_WPD,
      ALLOW_REPORT_WCA,ALLOW_REPORT_WD,ALLOW_REPORT_WA,ALLOW_REPORT_WCL,
      ALLOW_REPORT_CLS,ALLOW_REPORT_VD,DEFAULT_POPUP_CHECKBOX,
      SHOW_INVESTIGATION_TEXT,EXCLUDE_PROCESSING_DATES,PRINT_TASK_PLAN_END,
      SUPPRESS_SUBASSY,GROUP_REPORT_BY,WHO_MODIFIED,DATE_MODIFIED
    ) VALUES (
      'SUPPLIER',2,'T','F','T','F','T','F','F',null,null,null,'N',null,'F','I',
      'Nonconformance Report (Receiving Inspection)','T',0,'F',0,'F',null,'F',null,'F','PRD',
      'F','F','F','F',null,null,null,null,null,'Q','T',null,0,0,'F','F','T','F',
      'T','T','T','T','T','T','T','T','T','F','F','T','F','T','L',
      'BUG_2446589_FIX',SYSDATE
    );
    
    DBMS_OUTPUT.PUT_LINE('SUPPLIER report type created with correct configuration.');
    
  ELSIF v_current_show_title = 'T' AND v_current_title IS NOT NULL THEN
    DBMS_OUTPUT.PUT_LINE('INFO: Fix already applied. Current configuration:');
    DBMS_OUTPUT.PUT_LINE('  SHOW_REPORT_TITLE: ' || v_current_show_title);
    DBMS_OUTPUT.PUT_LINE('  REPORT_TITLE: ' || NVL(v_current_title, 'NULL'));
    DBMS_OUTPUT.PUT_LINE('No action required.');
    
  ELSE
    DBMS_OUTPUT.PUT_LINE('INFO: Applying fix to existing SUPPLIER report type...');
    
    -- Update existing SUPPLIER report type
    UPDATE NC_PROCESS_REPORT 
    SET 
        SHOW_REPORT_TITLE = 'T',
        REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)',
        WHO_MODIFIED = 'BUG_2446589_FIX',
        DATE_MODIFIED = SYSDATE
    WHERE NC_RPT_TYPE = 'SUPPLIER' 
      AND BUSINESS_UNIT = 'PRD';
    
    DBMS_OUTPUT.PUT_LINE('SUPPLIER report type updated successfully.');
  END IF;
END;
/

-- Verify NC_TYPE_RPT_TYPE_REL mapping exists
DECLARE
  v_count NUMBER := 0;
BEGIN
  SELECT COUNT(*) INTO v_count
  FROM NC_TYPE_RPT_TYPE_REL 
  WHERE NC_TYPE = 'RI' 
    AND NC_RPT_TYPE = 'SUPPLIER'
    AND BUSINESS_UNIT = 'PRD';
  
  IF v_count = 0 THEN
    DBMS_OUTPUT.PUT_LINE('WARNING: NC Type mapping not found. Creating mapping...');
    
    INSERT INTO NC_TYPE_RPT_TYPE_REL (
      NC_TYPE,NC_RPT_TYPE,BUSINESS_UNIT,WHO_MODIFIED,DATE_MODIFIED
    ) VALUES (
      'RI','SUPPLIER','PRD','BUG_2446589_FIX',SYSDATE
    );
    
    DBMS_OUTPUT.PUT_LINE('NC Type to Report Type mapping created.');
  ELSE
    DBMS_OUTPUT.PUT_LINE('INFO: NC Type mapping already exists - no action required.');
  END IF;
END;
/

-- Final verification
BEGIN
  DBMS_OUTPUT.PUT_LINE('FINAL CONFIGURATION VERIFICATION:');
END;
/

SELECT 'Final SUPPLIER Report Configuration:' AS INFO FROM DUAL;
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

SELECT 'NC Type Mapping Verification:' AS INFO FROM DUAL;  
SELECT 
    NC_TYPE,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' 
  AND BUSINESS_UNIT = 'PRD';

COMMIT;

BEGIN
  DBMS_OUTPUT.PUT_LINE('==============================================');
  DBMS_OUTPUT.PUT_LINE('Update Script o250811a.sql completed successfully!');
  DBMS_OUTPUT.PUT_LINE('Bug 2446589 fix applied.');
  DBMS_OUTPUT.PUT_LINE('==============================================');
END;
/

EXIT;