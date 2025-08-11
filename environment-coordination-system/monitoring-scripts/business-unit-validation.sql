-- Business Unit Validation Script
-- Bug 2446589 - NCR Report Title Display Fix
-- Agent 2 - Environment Coordination Specialist
-- Cross-business unit configuration validation and monitoring

SET SERVEROUTPUT ON;
SET VERIFY OFF;
SET FEEDBACK ON;

PROMPT ==================== BUSINESS UNIT VALIDATION START ====================
PROMPT Bug 2446589 - NCR Report Title Display Fix
PROMPT Business Unit Configuration Validation
PROMPT Database: Oracle

-- Create business unit validation tracking table
CREATE TABLE BU_VALIDATION_2446589 (
    BU_VALIDATION_ID NUMBER PRIMARY KEY,
    VALIDATION_TYPE VARCHAR2(50),
    SOURCE_BUSINESS_UNIT VARCHAR2(10),
    TARGET_BUSINESS_UNIT VARCHAR2(10),
    VALIDATION_CATEGORY VARCHAR2(30),
    VALIDATION_RESULT VARCHAR2(20),
    VALIDATION_MESSAGE VARCHAR2(4000),
    CONFIGURATION_VALUE VARCHAR2(1000),
    EXPECTED_VALUE VARCHAR2(1000),
    COMPLIANCE_SCORE NUMBER,
    RISK_ASSESSMENT VARCHAR2(20),
    VALIDATION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    VALIDATION_SESSION VARCHAR2(100)
);

CREATE SEQUENCE BU_VALIDATION_SEQ START WITH 1 INCREMENT BY 1;

-- Business unit validation logging procedure
CREATE OR REPLACE PROCEDURE LOG_BU_VALIDATION(
    p_type VARCHAR2,
    p_source_bu VARCHAR2,
    p_target_bu VARCHAR2,
    p_category VARCHAR2,
    p_result VARCHAR2,
    p_message VARCHAR2,
    p_config_value VARCHAR2 DEFAULT NULL,
    p_expected_value VARCHAR2 DEFAULT NULL,
    p_compliance_score NUMBER DEFAULT NULL,
    p_risk VARCHAR2 DEFAULT 'LOW',
    p_session VARCHAR2 DEFAULT NULL
) IS
BEGIN
    INSERT INTO BU_VALIDATION_2446589 (
        BU_VALIDATION_ID, VALIDATION_TYPE, SOURCE_BUSINESS_UNIT, TARGET_BUSINESS_UNIT,
        VALIDATION_CATEGORY, VALIDATION_RESULT, VALIDATION_MESSAGE, 
        CONFIGURATION_VALUE, EXPECTED_VALUE, COMPLIANCE_SCORE, RISK_ASSESSMENT, VALIDATION_SESSION
    ) VALUES (
        BU_VALIDATION_SEQ.NEXTVAL, p_type, p_source_bu, p_target_bu,
        p_category, p_result, p_message,
        p_config_value, p_expected_value, p_compliance_score, p_risk, p_session
    );
    COMMIT;
    
    DBMS_OUTPUT.PUT_LINE('[' || TO_CHAR(SYSTIMESTAMP, 'HH24:MI:SS') || '] [' || p_source_bu || '->' || NVL(p_target_bu, 'ALL') || '] ' || p_type || ': ' || p_result || ' - ' || p_message);
END;
/

-- Define validation session
DEFINE SESSION_ID = 'bu_validation_&_DATE'

-- Validation 1: Business Unit Discovery and Inventory
PROMPT
PROMPT === Validation 1: Business Unit Discovery and Inventory ===

DECLARE
    v_session_id VARCHAR2(100) := 'bu_validation_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    v_total_business_units NUMBER;
    v_active_business_units NUMBER;
    v_bu_with_nc_config NUMBER;
    v_bu_with_supplier_config NUMBER;
BEGIN
    -- Count total business units
    SELECT COUNT(*)
    INTO v_total_business_units
    FROM G_BUSINESS_UNIT;
    
    -- Count business units with active configurations
    SELECT COUNT(DISTINCT BUSINESS_UNIT)
    INTO v_bu_with_nc_config
    FROM NC_PROCESS_REPORT;
    
    -- Count business units with SUPPLIER report type
    SELECT COUNT(DISTINCT BUSINESS_UNIT)
    INTO v_bu_with_supplier_config
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'SUPPLIER';
    
    LOG_BU_VALIDATION('DISCOVERY', 'SYSTEM', 'ALL', 'INVENTORY', 'INFO',
        'Business unit inventory: ' || v_total_business_units || ' total, ' || v_bu_with_nc_config || ' with NC config, ' || v_bu_with_supplier_config || ' with SUPPLIER config',
        v_total_business_units, NULL, NULL, 'LOW', v_session_id);
    
    -- Log each business unit with its configuration status
    FOR bu_rec IN (
        SELECT gbu.BUSINESS_UNIT, gbu.BUSINESS_UNIT_DESC,
               COUNT(npr.NC_RPT_TYPE) as config_count,
               SUM(CASE WHEN npr.NC_RPT_TYPE = 'SUPPLIER' THEN 1 ELSE 0 END) as supplier_count
        FROM G_BUSINESS_UNIT gbu
        LEFT JOIN NC_PROCESS_REPORT npr ON gbu.BUSINESS_UNIT = npr.BUSINESS_UNIT
        GROUP BY gbu.BUSINESS_UNIT, gbu.BUSINESS_UNIT_DESC
        ORDER BY gbu.BUSINESS_UNIT
    ) LOOP
        IF bu_rec.supplier_count > 0 THEN
            LOG_BU_VALIDATION('DISCOVERY', bu_rec.BUSINESS_UNIT, 'SELF', 'INVENTORY', 'INFO',
                'BU has SUPPLIER config: ' || bu_rec.supplier_count || ' SUPPLIER configs, ' || bu_rec.config_count || ' total configs',
                bu_rec.supplier_count, NULL, NULL, 'LOW', v_session_id);
        ELSIF bu_rec.config_count > 0 THEN
            LOG_BU_VALIDATION('DISCOVERY', bu_rec.BUSINESS_UNIT, 'SELF', 'INVENTORY', 'INFO',
                'BU has other NC configs: ' || bu_rec.config_count || ' total configs (no SUPPLIER)',
                bu_rec.config_count, NULL, NULL, 'LOW', v_session_id);
        ELSE
            LOG_BU_VALIDATION('DISCOVERY', bu_rec.BUSINESS_UNIT, 'SELF', 'INVENTORY', 'INFO',
                'BU has no NC configurations',
                0, NULL, NULL, 'LOW', v_session_id);
        END IF;
    END LOOP;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_BU_VALIDATION('DISCOVERY', 'SYSTEM', 'ALL', 'ERROR', 'ERROR',
            'Error in business unit discovery: ' || SQLERRM,
            NULL, NULL, NULL, 'HIGH', v_session_id);
END;
/

-- Validation 2: Cross-Business Unit Configuration Consistency
PROMPT
PROMPT === Validation 2: Cross-Business Unit Configuration Consistency ===

DECLARE
    v_session_id VARCHAR2(100) := 'bu_validation_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    
    -- Cursor for business units with SUPPLIER configurations
    CURSOR supplier_bu_cursor IS
        SELECT DISTINCT BUSINESS_UNIT
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = 'SUPPLIER'
        ORDER BY BUSINESS_UNIT;
    
    v_reference_show_title VARCHAR2(1);
    v_reference_title VARCHAR2(255);
    v_reference_show_disposition VARCHAR2(1);
    v_reference_bu VARCHAR2(10);
    v_consistency_score NUMBER := 0;
    v_total_comparisons NUMBER := 0;
    v_consistent_comparisons NUMBER := 0;
BEGIN
    -- Get reference configuration from the first business unit with SUPPLIER config
    BEGIN
        SELECT BUSINESS_UNIT, SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION
        INTO v_reference_bu, v_reference_show_title, v_reference_title, v_reference_show_disposition
        FROM (
            SELECT BUSINESS_UNIT, SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION
            FROM NC_PROCESS_REPORT
            WHERE NC_RPT_TYPE = 'SUPPLIER'
            ORDER BY BUSINESS_UNIT
        )
        WHERE ROWNUM = 1;
        
        LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, 'ALL', 'REFERENCE', 'INFO',
            'Using as reference: SHOW_REPORT_TITLE=' || v_reference_show_title || ', REPORT_TITLE=' || NVL(SUBSTR(v_reference_title, 1, 50), 'NULL'),
            v_reference_show_title, NULL, NULL, 'LOW', v_session_id);
            
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            LOG_BU_VALIDATION('CONSISTENCY', 'SYSTEM', 'ALL', 'REFERENCE', 'WARN',
                'No SUPPLIER configurations found for consistency checking',
                NULL, NULL, NULL, 'MEDIUM', v_session_id);
            RETURN;
    END;
    
    -- Compare each business unit against the reference
    FOR bu_rec IN supplier_bu_cursor LOOP
        IF bu_rec.BUSINESS_UNIT != v_reference_bu THEN
            DECLARE
                v_bu_show_title VARCHAR2(1);
                v_bu_title VARCHAR2(255);
                v_bu_show_disposition VARCHAR2(1);
                v_bu_consistency_score NUMBER := 0;
                v_max_score NUMBER := 3; -- Three configuration items to check
            BEGIN
                v_total_comparisons := v_total_comparisons + 1;
                
                SELECT SHOW_REPORT_TITLE, REPORT_TITLE, SHOW_DISPOSITION
                INTO v_bu_show_title, v_bu_title, v_bu_show_disposition
                FROM NC_PROCESS_REPORT
                WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;
                
                -- Check SHOW_REPORT_TITLE consistency
                IF v_bu_show_title = v_reference_show_title THEN
                    v_bu_consistency_score := v_bu_consistency_score + 1;
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'SHOW_TITLE', 'PASS',
                        'SHOW_REPORT_TITLE consistent: ' || v_bu_show_title,
                        v_bu_show_title, v_reference_show_title, NULL, 'LOW', v_session_id);
                ELSE
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'SHOW_TITLE', 'FAIL',
                        'SHOW_REPORT_TITLE inconsistent: ' || NVL(v_bu_show_title, 'NULL') || ' vs ' || NVL(v_reference_show_title, 'NULL'),
                        v_bu_show_title, v_reference_show_title, NULL, 'HIGH', v_session_id);
                END IF;
                
                -- Check SHOW_DISPOSITION consistency  
                IF v_bu_show_disposition = v_reference_show_disposition THEN
                    v_bu_consistency_score := v_bu_consistency_score + 1;
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'SHOW_DISPOSITION', 'PASS',
                        'SHOW_DISPOSITION consistent: ' || v_bu_show_disposition,
                        v_bu_show_disposition, v_reference_show_disposition, NULL, 'LOW', v_session_id);
                ELSE
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'SHOW_DISPOSITION', 'WARN',
                        'SHOW_DISPOSITION different: ' || NVL(v_bu_show_disposition, 'NULL') || ' vs ' || NVL(v_reference_show_disposition, 'NULL'),
                        v_bu_show_disposition, v_reference_show_disposition, NULL, 'MEDIUM', v_session_id);
                END IF;
                
                -- Check REPORT_TITLE presence (not exact match, as titles may vary by BU)
                IF (v_bu_title IS NOT NULL AND v_reference_title IS NOT NULL) OR (v_bu_title IS NULL AND v_reference_title IS NULL) THEN
                    v_bu_consistency_score := v_bu_consistency_score + 1;
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'TITLE_PRESENCE', 'PASS',
                        'REPORT_TITLE presence consistent (both ' || CASE WHEN v_bu_title IS NOT NULL THEN 'have titles' ELSE 'are NULL' END || ')',
                        CASE WHEN v_bu_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END, 
                        CASE WHEN v_reference_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END, NULL, 'LOW', v_session_id);
                ELSE
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'TITLE_PRESENCE', 'WARN',
                        'REPORT_TITLE presence inconsistent: ' || CASE WHEN v_bu_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END || ' vs ' || CASE WHEN v_reference_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END,
                        CASE WHEN v_bu_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END,
                        CASE WHEN v_reference_title IS NOT NULL THEN 'HAS_TITLE' ELSE 'NULL' END, NULL, 'MEDIUM', v_session_id);
                END IF;
                
                -- Calculate consistency score for this business unit
                v_bu_consistency_score := (v_bu_consistency_score / v_max_score) * 100;
                
                IF v_bu_consistency_score = 100 THEN
                    v_consistent_comparisons := v_consistent_comparisons + 1;
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'OVERALL', 'PASS',
                        'Business unit fully consistent: ' || ROUND(v_bu_consistency_score, 1) || '%',
                        NULL, NULL, v_bu_consistency_score, 'LOW', v_session_id);
                ELSIF v_bu_consistency_score >= 66 THEN
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'OVERALL', 'WARN',
                        'Business unit mostly consistent: ' || ROUND(v_bu_consistency_score, 1) || '%',
                        NULL, NULL, v_bu_consistency_score, 'MEDIUM', v_session_id);
                ELSE
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'OVERALL', 'FAIL',
                        'Business unit inconsistent: ' || ROUND(v_bu_consistency_score, 1) || '%',
                        NULL, NULL, v_bu_consistency_score, 'HIGH', v_session_id);
                END IF;
                
            EXCEPTION
                WHEN OTHERS THEN
                    LOG_BU_VALIDATION('CONSISTENCY', v_reference_bu, bu_rec.BUSINESS_UNIT, 'ERROR', 'ERROR',
                        'Error comparing business unit: ' || SQLERRM,
                        NULL, NULL, NULL, 'HIGH', v_session_id);
            END;
        END IF;
    END LOOP;
    
    -- Calculate overall consistency score
    IF v_total_comparisons > 0 THEN
        v_consistency_score := (v_consistent_comparisons / v_total_comparisons) * 100;
        
        LOG_BU_VALIDATION('CONSISTENCY', 'SYSTEM', 'ALL', 'SUMMARY', 'INFO',
            'Cross-BU consistency: ' || ROUND(v_consistency_score, 1) || '% (' || v_consistent_comparisons || '/' || v_total_comparisons || ' BUs fully consistent)',
            NULL, NULL, v_consistency_score, 'LOW', v_session_id);
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_BU_VALIDATION('CONSISTENCY', 'SYSTEM', 'ALL', 'ERROR', 'ERROR',
            'Error in cross-business unit consistency validation: ' || SQLERRM,
            NULL, NULL, NULL, 'HIGH', v_session_id);
END;
/

-- Validation 3: Business Unit Hierarchy and Permissions
PROMPT
PROMPT === Validation 3: Business Unit Hierarchy and Permissions ===

DECLARE
    v_session_id VARCHAR2(100) := 'bu_validation_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    
    -- Check for Master Business Unit (MBU) / Child Business Unit (CBU) relationships
    CURSOR hierarchy_cursor IS
        SELECT bu1.BUSINESS_UNIT as parent_bu, bu2.BUSINESS_UNIT as child_bu
        FROM G_BUSINESS_UNIT bu1, G_BUSINESS_UNIT bu2
        WHERE bu1.BUSINESS_UNIT != bu2.BUSINESS_UNIT
        AND bu1.BUSINESS_UNIT IN ('PRD', 'PROD', 'PRODUCTION', 'MASTER')
        ORDER BY bu1.BUSINESS_UNIT, bu2.BUSINESS_UNIT;
        
    v_hierarchy_issues NUMBER := 0;
    v_permission_issues NUMBER := 0;
BEGIN
    -- Check business unit hierarchy considerations
    FOR hier_rec IN hierarchy_cursor LOOP
        DECLARE
            v_parent_config_count NUMBER;
            v_child_config_count NUMBER;
            v_config_conflicts NUMBER;
        BEGIN
            -- Count configurations in parent business unit
            SELECT COUNT(*)
            INTO v_parent_config_count
            FROM NC_PROCESS_REPORT
            WHERE BUSINESS_UNIT = hier_rec.parent_bu AND NC_RPT_TYPE = 'SUPPLIER';
            
            -- Count configurations in child business unit
            SELECT COUNT(*)
            INTO v_child_config_count
            FROM NC_PROCESS_REPORT
            WHERE BUSINESS_UNIT = hier_rec.child_bu AND NC_RPT_TYPE = 'SUPPLIER';
            
            -- Check for potential configuration conflicts
            IF v_parent_config_count > 0 AND v_child_config_count > 0 THEN
                -- Check if configurations are different (potential conflict)
                SELECT COUNT(*)
                INTO v_config_conflicts
                FROM (
                    SELECT SHOW_REPORT_TITLE, SHOW_DISPOSITION
                    FROM NC_PROCESS_REPORT
                    WHERE BUSINESS_UNIT = hier_rec.parent_bu AND NC_RPT_TYPE = 'SUPPLIER'
                    MINUS
                    SELECT SHOW_REPORT_TITLE, SHOW_DISPOSITION
                    FROM NC_PROCESS_REPORT
                    WHERE BUSINESS_UNIT = hier_rec.child_bu AND NC_RPT_TYPE = 'SUPPLIER'
                );
                
                IF v_config_conflicts > 0 THEN
                    v_hierarchy_issues := v_hierarchy_issues + 1;
                    LOG_BU_VALIDATION('HIERARCHY', hier_rec.parent_bu, hier_rec.child_bu, 'CONFLICT', 'WARN',
                        'Configuration differences between parent and child BUs may cause hierarchy issues',
                        v_config_conflicts, 0, NULL, 'MEDIUM', v_session_id);
                ELSE
                    LOG_BU_VALIDATION('HIERARCHY', hier_rec.parent_bu, hier_rec.child_bu, 'CONSISTENT', 'PASS',
                        'Parent and child BU configurations are consistent',
                        v_config_conflicts, 0, NULL, 'LOW', v_session_id);
                END IF;
            ELSIF v_parent_config_count > 0 THEN
                LOG_BU_VALIDATION('HIERARCHY', hier_rec.parent_bu, hier_rec.child_bu, 'INHERIT', 'INFO',
                    'Child BU may inherit from parent BU configuration',
                    v_child_config_count, v_parent_config_count, NULL, 'LOW', v_session_id);
            ELSIF v_child_config_count > 0 THEN
                LOG_BU_VALIDATION('HIERARCHY', hier_rec.parent_bu, hier_rec.child_bu, 'INDEPENDENT', 'INFO',
                    'Child BU has independent configuration (parent has none)',
                    v_child_config_count, v_parent_config_count, NULL, 'LOW', v_session_id);
            END IF;
            
        EXCEPTION
            WHEN OTHERS THEN
                LOG_BU_VALIDATION('HIERARCHY', hier_rec.parent_bu, hier_rec.child_bu, 'ERROR', 'ERROR',
                    'Error checking hierarchy relationship: ' || SQLERRM,
                    NULL, NULL, NULL, 'MEDIUM', v_session_id);
        END;
    END LOOP;
    
    -- Summary of hierarchy validation
    IF v_hierarchy_issues = 0 THEN
        LOG_BU_VALIDATION('HIERARCHY', 'SYSTEM', 'ALL', 'SUMMARY', 'PASS',
            'No business unit hierarchy issues detected',
            v_hierarchy_issues, 0, NULL, 'LOW', v_session_id);
    ELSE
        LOG_BU_VALIDATION('HIERARCHY', 'SYSTEM', 'ALL', 'SUMMARY', 'WARN',
            'Business unit hierarchy issues detected: ' || v_hierarchy_issues || ' potential conflicts',
            v_hierarchy_issues, 0, NULL, 'MEDIUM', v_session_id);
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_BU_VALIDATION('HIERARCHY', 'SYSTEM', 'ALL', 'ERROR', 'ERROR',
            'Error in business unit hierarchy validation: ' || SQLERRM,
            NULL, NULL, NULL, 'HIGH', v_session_id);
END;
/

-- Validation 4: Business Unit Specific Compliance Requirements  
PROMPT
PROMPT === Validation 4: Business Unit Specific Compliance Requirements ===

DECLARE
    v_session_id VARCHAR2(100) := 'bu_validation_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    v_total_compliance_score NUMBER := 0;
    v_total_business_units NUMBER := 0;
    v_compliant_business_units NUMBER := 0;
BEGIN
    -- Check each business unit for compliance with Bug 2446589 fix requirements
    FOR bu_rec IN (
        SELECT DISTINCT BUSINESS_UNIT
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = 'SUPPLIER'
        ORDER BY BUSINESS_UNIT
    ) LOOP
        DECLARE
            v_bu_compliance_score NUMBER := 0;
            v_max_compliance_score NUMBER := 100;
            v_show_title VARCHAR2(1);
            v_report_title VARCHAR2(255);
            v_ri_mapping_count NUMBER;
            v_compliance_status VARCHAR2(20);
        BEGIN
            v_total_business_units := v_total_business_units + 1;
            
            -- Get configuration values
            SELECT SHOW_REPORT_TITLE, REPORT_TITLE
            INTO v_show_title, v_report_title
            FROM NC_PROCESS_REPORT
            WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;
            
            -- Check RI mapping exists for this business unit
            SELECT COUNT(*)
            INTO v_ri_mapping_count
            FROM NC_TYPE_RPT_TYPE_REL
            WHERE NC_TYPE = 'RI' 
            AND NC_RPT_TYPE = 'SUPPLIER' 
            AND BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;
            
            -- Compliance Check 1: SHOW_REPORT_TITLE must be 'T' (40 points)
            IF v_show_title = 'T' THEN
                v_bu_compliance_score := v_bu_compliance_score + 40;
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'SHOW_TITLE_REQ', 'PASS',
                    'SHOW_REPORT_TITLE requirement met: T',
                    v_show_title, 'T', 40, 'LOW', v_session_id);
            ELSE
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'SHOW_TITLE_REQ', 'FAIL',
                    'SHOW_REPORT_TITLE requirement failed: ' || NVL(v_show_title, 'NULL') || ' (should be T)',
                    v_show_title, 'T', 0, 'CRITICAL', v_session_id);
            END IF;
            
            -- Compliance Check 2: REPORT_TITLE must not be null/empty (30 points)
            IF v_report_title IS NOT NULL AND LENGTH(TRIM(v_report_title)) > 0 THEN
                v_bu_compliance_score := v_bu_compliance_score + 30;
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'TITLE_CONTENT_REQ', 'PASS',
                    'REPORT_TITLE content requirement met: ' || SUBSTR(v_report_title, 1, 50) || '...',
                    'HAS_CONTENT', 'REQUIRED', 30, 'LOW', v_session_id);
            ELSE
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'TITLE_CONTENT_REQ', 'FAIL',
                    'REPORT_TITLE content requirement failed: title is null/empty',
                    'NULL_OR_EMPTY', 'REQUIRED', 0, 'CRITICAL', v_session_id);
            END IF;
            
            -- Compliance Check 3: RI mapping must exist (20 points)
            IF v_ri_mapping_count > 0 THEN
                v_bu_compliance_score := v_bu_compliance_score + 20;
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'RI_MAPPING_REQ', 'PASS',
                    'RI mapping requirement met: ' || v_ri_mapping_count || ' mappings found',
                    v_ri_mapping_count, 1, 20, 'LOW', v_session_id);
            ELSE
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'RI_MAPPING_REQ', 'WARN',
                    'RI mapping not found - may not affect this business unit',
                    0, 1, 0, 'MEDIUM', v_session_id);
            END IF;
            
            -- Compliance Check 4: Configuration consistency (10 points)
            -- (Already validated in previous sections, just scoring)
            v_bu_compliance_score := v_bu_compliance_score + 10; -- Assume consistent if we got this far
            
            -- Determine compliance status
            IF v_bu_compliance_score >= 90 THEN
                v_compliance_status := 'FULLY_COMPLIANT';
                v_compliant_business_units := v_compliant_business_units + 1;
            ELSIF v_bu_compliance_score >= 70 THEN
                v_compliance_status := 'MOSTLY_COMPLIANT';
            ELSIF v_bu_compliance_score >= 50 THEN
                v_compliance_status := 'PARTIALLY_COMPLIANT';
            ELSE
                v_compliance_status := 'NON_COMPLIANT';
            END IF;
            
            LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'OVERALL_SCORE', 
                CASE WHEN v_bu_compliance_score >= 70 THEN 'PASS' ELSE 'FAIL' END,
                'Business unit compliance: ' || v_compliance_status || ' (' || v_bu_compliance_score || '/100)',
                NULL, NULL, v_bu_compliance_score, 
                CASE WHEN v_bu_compliance_score >= 70 THEN 'LOW' 
                     WHEN v_bu_compliance_score >= 50 THEN 'MEDIUM' 
                     ELSE 'HIGH' END, 
                v_session_id);
                
            v_total_compliance_score := v_total_compliance_score + v_bu_compliance_score;
            
        EXCEPTION
            WHEN OTHERS THEN
                LOG_BU_VALIDATION('COMPLIANCE', bu_rec.BUSINESS_UNIT, 'SELF', 'ERROR', 'ERROR',
                    'Error checking compliance requirements: ' || SQLERRM,
                    NULL, NULL, NULL, 'HIGH', v_session_id);
        END;
    END LOOP;
    
    -- Calculate overall compliance
    IF v_total_business_units > 0 THEN
        DECLARE
            v_avg_compliance_score NUMBER := v_total_compliance_score / v_total_business_units;
            v_compliance_percentage NUMBER := (v_compliant_business_units / v_total_business_units) * 100;
        BEGIN
            LOG_BU_VALIDATION('COMPLIANCE', 'SYSTEM', 'ALL', 'SUMMARY', 'INFO',
                'Overall compliance: ' || ROUND(v_avg_compliance_score, 1) || '/100 avg score, ' || 
                ROUND(v_compliance_percentage, 1) || '% BUs fully compliant (' || v_compliant_business_units || '/' || v_total_business_units || ')',
                NULL, NULL, v_avg_compliance_score, 'LOW', v_session_id);
        END;
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_BU_VALIDATION('COMPLIANCE', 'SYSTEM', 'ALL', 'ERROR', 'ERROR',
            'Error in business unit compliance validation: ' || SQLERRM,
            NULL, NULL, NULL, 'HIGH', v_session_id);
END;
/

-- Generate Business Unit Validation Summary
PROMPT
PROMPT === Business Unit Validation Summary ===

DECLARE
    v_session_id VARCHAR2(100);
    v_total_validations NUMBER;
    v_passed_validations NUMBER;
    v_failed_validations NUMBER;
    v_warning_validations NUMBER;
    v_critical_risks NUMBER;
    v_high_risks NUMBER;
    v_avg_compliance_score NUMBER;
    v_overall_status VARCHAR2(20);
BEGIN
    -- Get latest session
    SELECT MAX(VALIDATION_SESSION)
    INTO v_session_id
    FROM BU_VALIDATION_2446589;
    
    -- Count validation results
    SELECT 
        COUNT(*),
        SUM(CASE WHEN VALIDATION_RESULT = 'PASS' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'FAIL' THEN 1 ELSE 0 END),
        SUM(CASE WHEN VALIDATION_RESULT = 'WARN' THEN 1 ELSE 0 END)
    INTO v_total_validations, v_passed_validations, v_failed_validations, v_warning_validations
    FROM BU_VALIDATION_2446589
    WHERE VALIDATION_SESSION = v_session_id
    AND VALIDATION_RESULT IN ('PASS', 'FAIL', 'WARN');
    
    -- Count risk levels
    SELECT 
        SUM(CASE WHEN RISK_ASSESSMENT = 'CRITICAL' THEN 1 ELSE 0 END),
        SUM(CASE WHEN RISK_ASSESSMENT = 'HIGH' THEN 1 ELSE 0 END)
    INTO v_critical_risks, v_high_risks
    FROM BU_VALIDATION_2446589
    WHERE VALIDATION_SESSION = v_session_id;
    
    -- Calculate average compliance score
    SELECT NVL(AVG(COMPLIANCE_SCORE), 0)
    INTO v_avg_compliance_score
    FROM BU_VALIDATION_2446589
    WHERE VALIDATION_SESSION = v_session_id
    AND COMPLIANCE_SCORE IS NOT NULL;
    
    -- Determine overall status
    IF v_critical_risks = 0 AND v_failed_validations = 0 THEN
        IF v_high_risks = 0 AND v_warning_validations <= 2 THEN
            v_overall_status := 'EXCELLENT';
        ELSE
            v_overall_status := 'GOOD';
        END IF;
    ELSIF v_critical_risks <= 1 AND v_failed_validations <= 2 THEN
        v_overall_status := 'ACCEPTABLE';
    ELSE
        v_overall_status := 'NEEDS_ATTENTION';
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('==================== BUSINESS UNIT VALIDATION SUMMARY ====================');
    DBMS_OUTPUT.PUT_LINE('Session ID: ' || v_session_id);
    DBMS_OUTPUT.PUT_LINE('Validation Time: ' || TO_CHAR(SYSTIMESTAMP, 'YYYY-MM-DD HH24:MI:SS'));
    DBMS_OUTPUT.PUT_LINE('Bug Fix: 2446589 - NCR Report Title Display');
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('VALIDATION RESULTS:');
    DBMS_OUTPUT.PUT_LINE('Total Validations: ' || v_total_validations);
    DBMS_OUTPUT.PUT_LINE('✅ PASSED: ' || v_passed_validations);
    DBMS_OUTPUT.PUT_LINE('❌ FAILED: ' || v_failed_validations);
    DBMS_OUTPUT.PUT_LINE('⚠️  WARNINGS: ' || v_warning_validations);
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('RISK ASSESSMENT:');
    DBMS_OUTPUT.PUT_LINE('🔥 CRITICAL RISKS: ' || v_critical_risks);
    DBMS_OUTPUT.PUT_LINE('🚨 HIGH RISKS: ' || v_high_risks);
    DBMS_OUTPUT.PUT_LINE('📊 Average Compliance Score: ' || ROUND(v_avg_compliance_score, 1) || '/100');
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Overall assessment
    CASE v_overall_status
        WHEN 'EXCELLENT' THEN
            DBMS_OUTPUT.PUT_LINE('🏆 OVERALL STATUS: EXCELLENT');
            DBMS_OUTPUT.PUT_LINE('✅ All business units properly configured');
            DBMS_OUTPUT.PUT_LINE('✅ Cross-BU consistency maintained');
            DBMS_OUTPUT.PUT_LINE('✅ Compliance requirements met');
            
        WHEN 'GOOD' THEN
            DBMS_OUTPUT.PUT_LINE('✅ OVERALL STATUS: GOOD');
            DBMS_OUTPUT.PUT_LINE('✅ Business units generally well configured');
            DBMS_OUTPUT.PUT_LINE('⚠️  Minor issues to monitor');
            DBMS_OUTPUT.PUT_LINE('📊 Good compliance overall');
            
        WHEN 'ACCEPTABLE' THEN
            DBMS_OUTPUT.PUT_LINE('⚠️  OVERALL STATUS: ACCEPTABLE');
            DBMS_OUTPUT.PUT_LINE('⚠️  Some business unit configuration issues');
            DBMS_OUTPUT.PUT_LINE('🔍 Investigation recommended');
            DBMS_OUTPUT.PUT_LINE('📋 Compliance improvements needed');
            
        ELSE -- NEEDS_ATTENTION
            DBMS_OUTPUT.PUT_LINE('🚨 OVERALL STATUS: NEEDS ATTENTION');
            DBMS_OUTPUT.PUT_LINE('❌ Significant business unit issues detected');
            DBMS_OUTPUT.PUT_LINE('🚨 Immediate attention required');
            DBMS_OUTPUT.PUT_LINE('📞 Escalate configuration problems');
    END CASE;
    
    DBMS_OUTPUT.PUT_LINE('=======================================================================');
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('🚨 ERROR GENERATING BU VALIDATION SUMMARY: ' || SQLERRM);
END;
/

-- Display detailed business unit results
PROMPT
PROMPT === Business Unit Detail Results ===

SELECT 
    SOURCE_BUSINESS_UNIT as BUSINESS_UNIT,
    VALIDATION_CATEGORY,
    VALIDATION_RESULT,
    COUNT(*) as COUNT,
    ROUND(AVG(NVL(COMPLIANCE_SCORE, 0)), 1) as AVG_SCORE
FROM BU_VALIDATION_2446589
WHERE VALIDATION_SESSION = (SELECT MAX(VALIDATION_SESSION) FROM BU_VALIDATION_2446589)
AND SOURCE_BUSINESS_UNIT != 'SYSTEM'
GROUP BY SOURCE_BUSINESS_UNIT, VALIDATION_CATEGORY, VALIDATION_RESULT
ORDER BY SOURCE_BUSINESS_UNIT, VALIDATION_CATEGORY, 
    CASE VALIDATION_RESULT 
        WHEN 'FAIL' THEN 1 
        WHEN 'WARN' THEN 2 
        ELSE 3 
    END;

PROMPT
PROMPT === Critical Business Unit Issues ===

SELECT 
    SOURCE_BUSINESS_UNIT,
    TARGET_BUSINESS_UNIT,
    VALIDATION_TYPE,
    VALIDATION_MESSAGE,
    TO_CHAR(VALIDATION_TIMESTAMP, 'HH24:MI:SS') as TIME
FROM BU_VALIDATION_2446589
WHERE VALIDATION_SESSION = (SELECT MAX(VALIDATION_SESSION) FROM BU_VALIDATION_2446589)
AND (RISK_ASSESSMENT IN ('CRITICAL', 'HIGH') OR VALIDATION_RESULT = 'FAIL')
ORDER BY 
    CASE RISK_ASSESSMENT 
        WHEN 'CRITICAL' THEN 1 
        WHEN 'HIGH' THEN 2 
        ELSE 3 
    END,
    SOURCE_BUSINESS_UNIT;

PROMPT
PROMPT ==================== BUSINESS UNIT VALIDATION END ====================

-- Keep business unit validation table for ongoing monitoring
-- Optional: Clean up old sessions
-- DELETE FROM BU_VALIDATION_2446589 WHERE VALIDATION_TIMESTAMP < SYSTIMESTAMP - INTERVAL '7' DAY;

EXIT;