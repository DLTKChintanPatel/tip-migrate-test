-- Default Environment Validation Script
-- Bug 2446589 - NCR Report Title Display Fix
-- Agent 2 - Environment Coordination Specialist
-- Oracle Database Version

SET SERVEROUTPUT ON;
SET VERIFY OFF;
SET FEEDBACK ON;

PROMPT ==================== DEFAULT ENVIRONMENT VALIDATION START ====================
PROMPT Bug 2446589 - NCR Report Title Display Fix Validation
PROMPT Environment: Default (Development)
PROMPT Database: Oracle

-- Create validation log table if it doesn't exist
CREATE TABLE VALIDATION_LOG_2446589 (
    VALIDATION_ID NUMBER PRIMARY KEY,
    VALIDATION_TYPE VARCHAR2(100),
    VALIDATION_RESULT VARCHAR2(20),
    VALIDATION_MESSAGE VARCHAR2(4000),
    VALIDATION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE SEQUENCE VALIDATION_LOG_SEQ START WITH 1 INCREMENT BY 1;

-- Validation logging procedure
CREATE OR REPLACE PROCEDURE LOG_VALIDATION(
    p_type VARCHAR2,
    p_result VARCHAR2,
    p_message VARCHAR2
) IS
BEGIN
    INSERT INTO VALIDATION_LOG_2446589 (
        VALIDATION_ID, VALIDATION_TYPE, VALIDATION_RESULT, VALIDATION_MESSAGE
    ) VALUES (
        VALIDATION_LOG_SEQ.NEXTVAL, p_type, p_result, p_message
    );
    COMMIT;
    
    DBMS_OUTPUT.PUT_LINE('[' || TO_CHAR(SYSTIMESTAMP, 'YYYY-MM-DD HH24:MI:SS') || '] ' || p_type || ': ' || p_result || ' - ' || p_message);
END;
/

-- Validation 1: Check NC_PROCESS_REPORT configuration
PROMPT
PROMPT === Validation 1: NC_PROCESS_REPORT Configuration ===

DECLARE
    v_show_report_title VARCHAR2(1);
    v_report_title VARCHAR2(255);
    v_show_disposition VARCHAR2(1);
    v_count NUMBER;
BEGIN
    -- Check if SUPPLIER report type exists and has correct configuration
    SELECT COUNT(*)
    INTO v_count
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
    
    IF v_count = 0 THEN
        LOG_VALIDATION('CONFIG_CHECK', 'FAIL', 'SUPPLIER report type not found in NC_PROCESS_REPORT');
        RETURN;
    END IF;
    
    -- Get configuration values
    SELECT SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION
    INTO v_show_report_title, v_report_title, v_show_disposition
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';
    
    -- Validate SHOW_REPORT_TITLE
    IF v_show_report_title = 'T' THEN
        LOG_VALIDATION('SHOW_REPORT_TITLE', 'PASS', 'SHOW_REPORT_TITLE correctly set to ''T''');
    ELSE
        LOG_VALIDATION('SHOW_REPORT_TITLE', 'FAIL', 'SHOW_REPORT_TITLE is ''' || NVL(v_show_report_title, 'NULL') || ''', should be ''T''');
    END IF;
    
    -- Validate REPORT_TITLE
    IF v_report_title IS NOT NULL AND LENGTH(v_report_title) > 0 THEN
        LOG_VALIDATION('REPORT_TITLE', 'PASS', 'REPORT_TITLE set to: ' || v_report_title);
    ELSE
        LOG_VALIDATION('REPORT_TITLE', 'FAIL', 'REPORT_TITLE is NULL or empty, should contain report title');
    END IF;
    
    -- Validate SHOW_DISPOSITION
    IF v_show_disposition = 'T' THEN
        LOG_VALIDATION('SHOW_DISPOSITION', 'PASS', 'SHOW_DISPOSITION correctly set to ''T''');
    ELSE
        LOG_VALIDATION('SHOW_DISPOSITION', 'WARN', 'SHOW_DISPOSITION is ''' || NVL(v_show_disposition, 'NULL') || ''', may affect disposition display');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_VALIDATION('CONFIG_CHECK', 'ERROR', 'Error checking NC_PROCESS_REPORT: ' || SQLERRM);
END;
/

-- Validation 2: Check NC_TYPE_RPT_TYPE_REL mapping
PROMPT
PROMPT === Validation 2: NC_TYPE_RPT_TYPE_REL Mapping ===

DECLARE
    v_count NUMBER;
    v_nc_rpt_type VARCHAR2(50);
BEGIN
    -- Check if RI NC Type maps to SUPPLIER report type
    SELECT COUNT(*)
    INTO v_count
    FROM NC_TYPE_RPT_TYPE_REL
    WHERE NC_TYPE = 'RI' AND BUSINESS_UNIT = 'PRD';
    
    IF v_count = 0 THEN
        LOG_VALIDATION('MAPPING_CHECK', 'FAIL', 'RI NC Type mapping not found in NC_TYPE_RPT_TYPE_REL');
        RETURN;
    END IF;
    
    -- Get the mapped report type
    SELECT NC_RPT_TYPE
    INTO v_nc_rpt_type
    FROM NC_TYPE_RPT_TYPE_REL
    WHERE NC_TYPE = 'RI' AND BUSINESS_UNIT = 'PRD';
    
    IF v_nc_rpt_type = 'SUPPLIER' THEN
        LOG_VALIDATION('MAPPING_CHECK', 'PASS', 'RI NC Type correctly maps to SUPPLIER report type');
    ELSE
        LOG_VALIDATION('MAPPING_CHECK', 'WARN', 'RI NC Type maps to ''' || v_nc_rpt_type || ''' instead of SUPPLIER');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_VALIDATION('MAPPING_CHECK', 'ERROR', 'Error checking NC_TYPE_RPT_TYPE_REL: ' || SQLERRM);
END;
/

-- Validation 3: Check business unit configuration
PROMPT
PROMPT === Validation 3: Business Unit Configuration ===

DECLARE
    v_count NUMBER;
BEGIN
    -- Check if PRD business unit exists in G_BUSINESS_UNIT
    SELECT COUNT(*)
    INTO v_count
    FROM G_BUSINESS_UNIT
    WHERE BUSINESS_UNIT = 'PRD';
    
    IF v_count > 0 THEN
        LOG_VALIDATION('BUSINESS_UNIT', 'PASS', 'PRD business unit exists in G_BUSINESS_UNIT');
    ELSE
        LOG_VALIDATION('BUSINESS_UNIT', 'WARN', 'PRD business unit not found in G_BUSINESS_UNIT');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_VALIDATION('BUSINESS_UNIT', 'ERROR', 'Error checking business unit: ' || SQLERRM);
END;
/

-- Validation 4: Check data consistency
PROMPT
PROMPT === Validation 4: Data Consistency Check ===

DECLARE
    v_nc_process_count NUMBER;
    v_nc_type_rel_count NUMBER;
BEGIN
    -- Count configurations in both tables
    SELECT COUNT(*)
    INTO v_nc_process_count
    FROM NC_PROCESS_REPORT
    WHERE BUSINESS_UNIT = 'PRD';
    
    SELECT COUNT(*)
    INTO v_nc_type_rel_count
    FROM NC_TYPE_RPT_TYPE_REL
    WHERE BUSINESS_UNIT = 'PRD';
    
    LOG_VALIDATION('DATA_CONSISTENCY', 'INFO', 'NC_PROCESS_REPORT records for PRD: ' || v_nc_process_count);
    LOG_VALIDATION('DATA_CONSISTENCY', 'INFO', 'NC_TYPE_RPT_TYPE_REL records for PRD: ' || v_nc_type_rel_count);
    
    IF v_nc_process_count > 0 AND v_nc_type_rel_count > 0 THEN
        LOG_VALIDATION('DATA_CONSISTENCY', 'PASS', 'Both configuration tables have PRD business unit data');
    ELSE
        LOG_VALIDATION('DATA_CONSISTENCY', 'WARN', 'Data consistency issue detected');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_VALIDATION('DATA_CONSISTENCY', 'ERROR', 'Error checking data consistency: ' || SQLERRM);
END;
/

-- Validation 5: Database integrity check
PROMPT
PROMPT === Validation 5: Database Integrity Check ===

DECLARE
    v_error_count NUMBER := 0;
    v_constraint_count NUMBER;
BEGIN
    -- Check for constraint violations (simplified check)
    SELECT COUNT(*)
    INTO v_constraint_count
    FROM USER_CONSTRAINTS
    WHERE CONSTRAINT_NAME LIKE '%NC_PROCESS_REPORT%' AND STATUS != 'ENABLED';
    
    IF v_constraint_count = 0 THEN
        LOG_VALIDATION('DB_INTEGRITY', 'PASS', 'No disabled constraints detected for NC_PROCESS_REPORT');
    ELSE
        LOG_VALIDATION('DB_INTEGRITY', 'WARN', 'Found ' || v_constraint_count || ' disabled constraints');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_VALIDATION('DB_INTEGRITY', 'ERROR', 'Error checking database integrity: ' || SQLERRM);
END;
/

-- Generate validation summary
PROMPT
PROMPT === Validation Summary ===

DECLARE
    v_pass_count NUMBER;
    v_fail_count NUMBER;
    v_warn_count NUMBER;
    v_error_count NUMBER;
    v_total_count NUMBER;
BEGIN
    -- Count validation results
    SELECT 
        SUM(CASE WHEN VALIDATION_RESULT = 'PASS' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'FAIL' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'WARN' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'ERROR' THEN 1 ELSE 0 END),
        COUNT(*)
    INTO v_pass_count, v_fail_count, v_warn_count, v_error_count, v_total_count
    FROM VALIDATION_LOG_2446589
    WHERE VALIDATION_TYPE != 'DATA_CONSISTENCY' OR VALIDATION_RESULT != 'INFO';
    
    DBMS_OUTPUT.PUT_LINE('==================== VALIDATION SUMMARY ====================');
    DBMS_OUTPUT.PUT_LINE('Total Validations: ' || v_total_count);
    DBMS_OUTPUT.PUT_LINE('PASSED: ' || v_pass_count);
    DBMS_OUTPUT.PUT_LINE('FAILED: ' || v_fail_count);
    DBMS_OUTPUT.PUT_LINE('WARNINGS: ' || v_warn_count);
    DBMS_OUTPUT.PUT_LINE('ERRORS: ' || v_error_count);
    
    IF v_fail_count = 0 AND v_error_count = 0 THEN
        DBMS_OUTPUT.PUT_LINE('Overall Result: VALIDATION SUCCESSFUL');
        IF v_warn_count > 0 THEN
            DBMS_OUTPUT.PUT_LINE('Note: ' || v_warn_count || ' warnings detected - please review');
        END IF;
    ELSE
        DBMS_OUTPUT.PUT_LINE('Overall Result: VALIDATION FAILED');
        DBMS_OUTPUT.PUT_LINE('Please address failures and errors before proceeding');
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('=========================================================');
END;
/

-- Display detailed validation log
PROMPT
PROMPT === Detailed Validation Log ===

SELECT 
    TO_CHAR(VALIDATION_TIMESTAMP, 'YYYY-MM-DD HH24:MI:SS') AS TIMESTAMP,
    VALIDATION_TYPE,
    VALIDATION_RESULT,
    VALIDATION_MESSAGE
FROM VALIDATION_LOG_2446589
ORDER BY VALIDATION_ID;

PROMPT
PROMPT ==================== DEFAULT ENVIRONMENT VALIDATION END ====================

-- Clean up validation log table (comment out if you want to keep logs)
-- DROP TABLE VALIDATION_LOG_2446589;
-- DROP SEQUENCE VALIDATION_LOG_SEQ;

EXIT;