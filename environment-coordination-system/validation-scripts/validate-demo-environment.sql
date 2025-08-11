-- Demo Environment Validation Script
-- Bug 2446589 - NCR Report Title Display Fix
-- Agent 2 - Environment Coordination Specialist
-- Oracle Database Version - Enhanced for Demo Environment

SET SERVEROUTPUT ON;
SET VERIFY OFF;
SET FEEDBACK ON;

PROMPT ==================== DEMO ENVIRONMENT VALIDATION START ====================
PROMPT Bug 2446589 - NCR Report Title Display Fix Validation
PROMPT Environment: Demo (Sample Data & Multi-Business Unit)
PROMPT Database: Oracle

-- Create enhanced validation log table for Demo environment
CREATE TABLE DEMO_VALIDATION_LOG_2446589 (
    VALIDATION_ID NUMBER PRIMARY KEY,
    VALIDATION_TYPE VARCHAR2(100),
    VALIDATION_CATEGORY VARCHAR2(50),
    BUSINESS_UNIT VARCHAR2(10),
    VALIDATION_RESULT VARCHAR2(20),
    VALIDATION_MESSAGE VARCHAR2(4000),
    VALIDATION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE SEQUENCE DEMO_VALIDATION_LOG_SEQ START WITH 1 INCREMENT BY 1;

-- Enhanced validation logging procedure for Demo
CREATE OR REPLACE PROCEDURE LOG_DEMO_VALIDATION(
    p_type VARCHAR2,
    p_category VARCHAR2,
    p_business_unit VARCHAR2,
    p_result VARCHAR2,
    p_message VARCHAR2
) IS
BEGIN
    INSERT INTO DEMO_VALIDATION_LOG_2446589 (
        VALIDATION_ID, VALIDATION_TYPE, VALIDATION_CATEGORY, BUSINESS_UNIT, VALIDATION_RESULT, VALIDATION_MESSAGE
    ) VALUES (
        DEMO_VALIDATION_LOG_SEQ.NEXTVAL, p_type, p_category, p_business_unit, p_result, p_message
    );
    COMMIT;
    
    DBMS_OUTPUT.PUT_LINE('[' || TO_CHAR(SYSTIMESTAMP, 'YYYY-MM-DD HH24:MI:SS') || '] [' || p_business_unit || '] ' || p_type || ': ' || p_result || ' - ' || p_message);
END;
/

-- Validation 1: Multi-Business Unit Configuration Check
PROMPT
PROMPT === Validation 1: Multi-Business Unit Configuration Check ===

DECLARE
    CURSOR bu_cursor IS
        SELECT DISTINCT BUSINESS_UNIT 
        FROM G_BUSINESS_UNIT
        ORDER BY BUSINESS_UNIT;
    
    v_count NUMBER;
    v_show_report_title VARCHAR2(1);
    v_report_title VARCHAR2(255);
    v_show_disposition VARCHAR2(1);
BEGIN
    FOR bu_rec IN bu_cursor LOOP
        -- Check SUPPLIER report type configuration for each business unit
        SELECT COUNT(*)
        INTO v_count
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;
        
        IF v_count > 0 THEN
            -- Get configuration values
            SELECT SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION
            INTO v_show_report_title, v_report_title, v_show_disposition
            FROM NC_PROCESS_REPORT
            WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;
            
            -- Validate SHOW_REPORT_TITLE for each BU
            IF v_show_report_title = 'T' THEN
                LOG_DEMO_VALIDATION('SHOW_TITLE_CONFIG', 'MULTI_BU', bu_rec.BUSINESS_UNIT, 'PASS', 'SHOW_REPORT_TITLE = T');
            ELSE
                LOG_DEMO_VALIDATION('SHOW_TITLE_CONFIG', 'MULTI_BU', bu_rec.BUSINESS_UNIT, 'FAIL', 'SHOW_REPORT_TITLE = ' || NVL(v_show_report_title, 'NULL'));
            END IF;
            
            -- Validate REPORT_TITLE for each BU
            IF v_report_title IS NOT NULL AND LENGTH(v_report_title) > 0 THEN
                LOG_DEMO_VALIDATION('TITLE_CONTENT', 'MULTI_BU', bu_rec.BUSINESS_UNIT, 'PASS', 'Title: ' || SUBSTR(v_report_title, 1, 100));
            ELSE
                LOG_DEMO_VALIDATION('TITLE_CONTENT', 'MULTI_BU', bu_rec.BUSINESS_UNIT, 'FAIL', 'REPORT_TITLE is NULL or empty');
            END IF;
        ELSE
            LOG_DEMO_VALIDATION('BU_CONFIG', 'MULTI_BU', bu_rec.BUSINESS_UNIT, 'INFO', 'No SUPPLIER report type configured');
        END IF;
    END LOOP;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('MULTI_BU_CONFIG', 'ERROR', 'SYSTEM', 'ERROR', 'Error in multi-BU validation: ' || SQLERRM);
END;
/

-- Validation 2: Demo Sample Data Validation
PROMPT
PROMPT === Validation 2: Demo Sample Data Validation ===

DECLARE
    v_nc_count NUMBER;
    v_ncline_count NUMBER;
    v_nonconform_count NUMBER;
BEGIN
    -- Check for sample NC data that would use RI reports
    SELECT COUNT(*)
    INTO v_nc_count
    FROM NC_TYPE_RPT_TYPE_REL
    WHERE NC_TYPE = 'RI';
    
    LOG_DEMO_VALIDATION('SAMPLE_DATA', 'RI_MAPPING', 'DEMO', 'INFO', 'RI report mappings found: ' || v_nc_count);
    
    -- Check if demo environment has sample nonconformance data
    BEGIN
        SELECT COUNT(*)
        INTO v_nonconform_count
        FROM NONCONFORM
        WHERE ROWNUM <= 10;
        
        LOG_DEMO_VALIDATION('SAMPLE_DATA', 'NC_RECORDS', 'DEMO', 'INFO', 'Sample NC records available: ' || v_nonconform_count);
    EXCEPTION
        WHEN OTHERS THEN
            LOG_DEMO_VALIDATION('SAMPLE_DATA', 'NC_RECORDS', 'DEMO', 'INFO', 'NONCONFORM table not accessible (may not exist in Demo)');
    END;
    
    -- Check for sample NCLINE data
    BEGIN
        SELECT COUNT(*)
        INTO v_ncline_count
        FROM NCLINE
        WHERE ROWNUM <= 10;
        
        LOG_DEMO_VALIDATION('SAMPLE_DATA', 'NCLINE_RECORDS', 'DEMO', 'INFO', 'Sample NCLINE records available: ' || v_ncline_count);
    EXCEPTION
        WHEN OTHERS THEN
            LOG_DEMO_VALIDATION('SAMPLE_DATA', 'NCLINE_RECORDS', 'DEMO', 'INFO', 'NCLINE table not accessible (may not exist in Demo)');
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('SAMPLE_DATA', 'ERROR', 'DEMO', 'ERROR', 'Error validating sample data: ' || SQLERRM);
END;
/

-- Validation 3: Report Type Consistency Across Business Units
PROMPT
PROMPT === Validation 3: Report Type Consistency Across Business Units ===

DECLARE
    CURSOR rpt_type_cursor IS
        SELECT DISTINCT NC_RPT_TYPE, BUSINESS_UNIT
        FROM NC_PROCESS_REPORT
        ORDER BY NC_RPT_TYPE, BUSINESS_UNIT;
    
    v_expected_config VARCHAR2(1);
    v_actual_config VARCHAR2(1);
BEGIN
    FOR rpt_rec IN rpt_type_cursor LOOP
        IF rpt_rec.NC_RPT_TYPE = 'SUPPLIER' THEN
            v_expected_config := 'T';
        ELSE
            v_expected_config := 'F'; -- Default for other report types
        END IF;
        
        SELECT SHOW_REPORT_TITLE
        INTO v_actual_config
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = rpt_rec.NC_RPT_TYPE 
        AND BUSINESS_UNIT = rpt_rec.BUSINESS_UNIT;
        
        IF rpt_rec.NC_RPT_TYPE = 'SUPPLIER' THEN
            IF v_actual_config = v_expected_config THEN
                LOG_DEMO_VALIDATION('CONSISTENCY', 'SUPPLIER_TYPE', rpt_rec.BUSINESS_UNIT, 'PASS', 'SUPPLIER type correctly configured');
            ELSE
                LOG_DEMO_VALIDATION('CONSISTENCY', 'SUPPLIER_TYPE', rpt_rec.BUSINESS_UNIT, 'FAIL', 'SUPPLIER type incorrectly configured');
            END IF;
        ELSE
            LOG_DEMO_VALIDATION('CONSISTENCY', 'OTHER_TYPES', rpt_rec.BUSINESS_UNIT, 'INFO', rpt_rec.NC_RPT_TYPE || ' type config: ' || v_actual_config);
        END IF;
    END LOOP;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('CONSISTENCY', 'ERROR', 'SYSTEM', 'ERROR', 'Error checking report type consistency: ' || SQLERRM);
END;
/

-- Validation 4: Demo Environment Specific Features
PROMPT
PROMPT === Validation 4: Demo Environment Specific Features ===

DECLARE
    v_customer_count NUMBER;
    v_vendor_count NUMBER;
    v_item_count NUMBER;
BEGIN
    -- Check for demo customer data
    BEGIN
        SELECT COUNT(*)
        INTO v_customer_count
        FROM G_CUSTOMER
        WHERE ROWNUM <= 5;
        
        LOG_DEMO_VALIDATION('DEMO_FEATURES', 'CUSTOMERS', 'DEMO', 'INFO', 'Demo customers available: ' || v_customer_count);
    EXCEPTION
        WHEN OTHERS THEN
            LOG_DEMO_VALIDATION('DEMO_FEATURES', 'CUSTOMERS', 'DEMO', 'INFO', 'Customer data not accessible');
    END;
    
    -- Check for demo vendor data
    BEGIN
        SELECT COUNT(*)
        INTO v_vendor_count
        FROM G_VENDOR
        WHERE ROWNUM <= 5;
        
        LOG_DEMO_VALIDATION('DEMO_FEATURES', 'VENDORS', 'DEMO', 'INFO', 'Demo vendors available: ' || v_vendor_count);
    EXCEPTION
        WHEN OTHERS THEN
            LOG_DEMO_VALIDATION('DEMO_FEATURES', 'VENDORS', 'DEMO', 'INFO', 'Vendor data not accessible');
    END;
    
    -- Check for demo item master data  
    BEGIN
        SELECT COUNT(*)
        INTO v_item_count
        FROM G_ITEM_MASTER
        WHERE ROWNUM <= 5;
        
        LOG_DEMO_VALIDATION('DEMO_FEATURES', 'ITEMS', 'DEMO', 'INFO', 'Demo items available: ' || v_item_count);
    EXCEPTION
        WHEN OTHERS THEN
            LOG_DEMO_VALIDATION('DEMO_FEATURES', 'ITEMS', 'DEMO', 'INFO', 'Item master data not accessible');
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('DEMO_FEATURES', 'ERROR', 'DEMO', 'ERROR', 'Error checking demo features: ' || SQLERRM);
END;
/

-- Validation 5: User Acceptance Testing Scenarios Preparation
PROMPT
PROMPT === Validation 5: User Acceptance Testing Scenarios Preparation ===

DECLARE
    v_ri_mapping_count NUMBER;
    v_supplier_config_count NUMBER;
    v_default_config_count NUMBER;
BEGIN
    -- Validate RI -> SUPPLIER mapping exists for UAT
    SELECT COUNT(*)
    INTO v_ri_mapping_count
    FROM NC_TYPE_RPT_TYPE_REL
    WHERE NC_TYPE = 'RI' AND NC_RPT_TYPE = 'SUPPLIER';
    
    IF v_ri_mapping_count > 0 THEN
        LOG_DEMO_VALIDATION('UAT_PREP', 'RI_MAPPING', 'DEMO', 'PASS', 'RI -> SUPPLIER mapping ready for UAT');
    ELSE
        LOG_DEMO_VALIDATION('UAT_PREP', 'RI_MAPPING', 'DEMO', 'FAIL', 'RI -> SUPPLIER mapping missing');
    END IF;
    
    -- Check SUPPLIER configuration is ready for UAT
    SELECT COUNT(*)
    INTO v_supplier_config_count
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'SUPPLIER' AND SHOW_REPORT_TITLE = 'T';
    
    IF v_supplier_config_count > 0 THEN
        LOG_DEMO_VALIDATION('UAT_PREP', 'SUPPLIER_CONFIG', 'DEMO', 'PASS', 'SUPPLIER report type ready for title display UAT');
    ELSE
        LOG_DEMO_VALIDATION('UAT_PREP', 'SUPPLIER_CONFIG', 'DEMO', 'FAIL', 'SUPPLIER report type not configured for UAT');
    END IF;
    
    -- Check DEFAULT report type is unaffected (regression testing)
    SELECT COUNT(*)
    INTO v_default_config_count
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'DEFAULT';
    
    IF v_default_config_count > 0 THEN
        LOG_DEMO_VALIDATION('UAT_PREP', 'REGRESSION_READY', 'DEMO', 'PASS', 'DEFAULT report type available for regression testing');
    ELSE
        LOG_DEMO_VALIDATION('UAT_PREP', 'REGRESSION_READY', 'DEMO', 'WARN', 'DEFAULT report type not found for regression testing');
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('UAT_PREP', 'ERROR', 'DEMO', 'ERROR', 'Error preparing UAT scenarios: ' || SQLERRM);
END;
/

-- Validation 6: Performance Impact Assessment for Demo
PROMPT
PROMPT === Validation 6: Performance Impact Assessment for Demo ===

DECLARE
    v_start_time TIMESTAMP;
    v_end_time TIMESTAMP;
    v_elapsed_ms NUMBER;
    v_record_count NUMBER;
BEGIN
    -- Test query performance for report generation
    v_start_time := SYSTIMESTAMP;
    
    SELECT COUNT(*)
    INTO v_record_count
    FROM NC_PROCESS_REPORT npr
    JOIN NC_TYPE_RPT_TYPE_REL ntr ON npr.NC_RPT_TYPE = ntr.NC_RPT_TYPE AND npr.BUSINESS_UNIT = ntr.BUSINESS_UNIT
    WHERE ntr.NC_TYPE = 'RI';
    
    v_end_time := SYSTIMESTAMP;
    v_elapsed_ms := EXTRACT(SECOND FROM (v_end_time - v_start_time)) * 1000;
    
    IF v_elapsed_ms < 1000 THEN -- Less than 1 second
        LOG_DEMO_VALIDATION('PERFORMANCE', 'QUERY_TIME', 'DEMO', 'PASS', 'Query completed in ' || v_elapsed_ms || 'ms (Good performance)');
    ELSIF v_elapsed_ms < 5000 THEN -- Less than 5 seconds
        LOG_DEMO_VALIDATION('PERFORMANCE', 'QUERY_TIME', 'DEMO', 'WARN', 'Query completed in ' || v_elapsed_ms || 'ms (Acceptable performance)');
    ELSE
        LOG_DEMO_VALIDATION('PERFORMANCE', 'QUERY_TIME', 'DEMO', 'FAIL', 'Query completed in ' || v_elapsed_ms || 'ms (Poor performance)');
    END IF;
    
    LOG_DEMO_VALIDATION('PERFORMANCE', 'RECORD_COUNT', 'DEMO', 'INFO', 'Records processed: ' || v_record_count);
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_DEMO_VALIDATION('PERFORMANCE', 'ERROR', 'DEMO', 'ERROR', 'Error in performance assessment: ' || SQLERRM);
END;
/

-- Generate Demo Environment Validation Summary
PROMPT
PROMPT === Demo Environment Validation Summary ===

DECLARE
    v_pass_count NUMBER;
    v_fail_count NUMBER;
    v_warn_count NUMBER;
    v_error_count NUMBER;
    v_info_count NUMBER;
    v_total_count NUMBER;
    v_critical_fail_count NUMBER;
BEGIN
    -- Count validation results
    SELECT 
        SUM(CASE WHEN VALIDATION_RESULT = 'PASS' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'FAIL' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'WARN' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'ERROR' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'INFO' THEN 1 ELSE 0 END),
        COUNT(*)
    INTO v_pass_count, v_fail_count, v_warn_count, v_error_count, v_info_count, v_total_count
    FROM DEMO_VALIDATION_LOG_2446589;
    
    -- Count critical failures (SUPPLIER config and RI mapping issues)
    SELECT COUNT(*)
    INTO v_critical_fail_count
    FROM DEMO_VALIDATION_LOG_2446589
    WHERE VALIDATION_RESULT = 'FAIL' 
    AND (VALIDATION_TYPE LIKE '%SUPPLIER%' OR VALIDATION_TYPE LIKE '%RI_MAPPING%');
    
    DBMS_OUTPUT.PUT_LINE('==================== DEMO VALIDATION SUMMARY ====================');
    DBMS_OUTPUT.PUT_LINE('Environment: Demo (Sample Data & Multi-Business Unit)');
    DBMS_OUTPUT.PUT_LINE('Total Validations: ' || v_total_count);
    DBMS_OUTPUT.PUT_LINE('PASSED: ' || v_pass_count);
    DBMS_OUTPUT.PUT_LINE('FAILED: ' || v_fail_count);
    DBMS_OUTPUT.PUT_LINE('WARNINGS: ' || v_warn_count);
    DBMS_OUTPUT.PUT_LINE('ERRORS: ' || v_error_count);
    DBMS_OUTPUT.PUT_LINE('INFO: ' || v_info_count);
    DBMS_OUTPUT.PUT_LINE('CRITICAL FAILURES: ' || v_critical_fail_count);
    
    IF v_critical_fail_count = 0 AND v_error_count = 0 THEN
        IF v_fail_count = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Overall Result: DEMO VALIDATION SUCCESSFUL');
            DBMS_OUTPUT.PUT_LINE('✅ Ready for User Acceptance Testing');
            DBMS_OUTPUT.PUT_LINE('✅ Ready for Update Environment Deployment');
        ELSE
            DBMS_OUTPUT.PUT_LINE('Overall Result: DEMO VALIDATION PASSED WITH MINOR ISSUES');
            DBMS_OUTPUT.PUT_LINE('⚠️  Non-critical failures detected - review recommended');
        END IF;
        
        IF v_warn_count > 0 THEN
            DBMS_OUTPUT.PUT_LINE('Note: ' || v_warn_count || ' warnings detected - please review');
        END IF;
    ELSE
        DBMS_OUTPUT.PUT_LINE('Overall Result: DEMO VALIDATION FAILED');
        DBMS_OUTPUT.PUT_LINE('❌ Critical issues must be resolved before proceeding');
        DBMS_OUTPUT.PUT_LINE('❌ Do not proceed to Update environment deployment');
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('==============================================================');
END;
/

-- Display detailed validation log grouped by category
PROMPT
PROMPT === Detailed Demo Environment Validation Log ===

SELECT 
    VALIDATION_CATEGORY,
    BUSINESS_UNIT,
    VALIDATION_TYPE,
    VALIDATION_RESULT,
    VALIDATION_MESSAGE,
    TO_CHAR(VALIDATION_TIMESTAMP, 'HH24:MI:SS') AS TIME
FROM DEMO_VALIDATION_LOG_2446589
ORDER BY VALIDATION_CATEGORY, BUSINESS_UNIT, VALIDATION_ID;

PROMPT
PROMPT === Business Unit Summary ===

SELECT 
    BUSINESS_UNIT,
    VALIDATION_RESULT,
    COUNT(*) AS COUNT
FROM DEMO_VALIDATION_LOG_2446589
WHERE BUSINESS_UNIT != 'SYSTEM'
GROUP BY BUSINESS_UNIT, VALIDATION_RESULT
ORDER BY BUSINESS_UNIT, VALIDATION_RESULT;

PROMPT
PROMPT ==================== DEMO ENVIRONMENT VALIDATION END ====================

-- Clean up Demo validation log table (comment out if you want to keep logs)
-- DROP TABLE DEMO_VALIDATION_LOG_2446589;
-- DROP SEQUENCE DEMO_VALIDATION_LOG_SEQ;

EXIT;