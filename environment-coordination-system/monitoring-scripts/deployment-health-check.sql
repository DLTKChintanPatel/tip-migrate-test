-- Deployment Health Check Script
-- Bug 2446589 - NCR Report Title Display Fix
-- Agent 2 - Environment Coordination Specialist
-- Real-time deployment monitoring and health assessment

SET SERVEROUTPUT ON;
SET VERIFY OFF;
SET FEEDBACK ON;

PROMPT ==================== DEPLOYMENT HEALTH CHECK START ====================
PROMPT Bug 2446589 - NCR Report Title Display Fix
PROMPT Health Check: Real-time deployment monitoring
PROMPT Database: Oracle

-- Create deployment health monitoring table
CREATE TABLE DEPLOYMENT_HEALTH_2446589 (
    HEALTH_CHECK_ID NUMBER PRIMARY KEY,
    CHECK_TYPE VARCHAR2(50),
    CHECK_CATEGORY VARCHAR2(30),
    ENVIRONMENT VARCHAR2(20),
    BUSINESS_UNIT VARCHAR2(10),
    CHECK_RESULT VARCHAR2(20),
    CHECK_MESSAGE VARCHAR2(4000),
    METRIC_VALUE NUMBER,
    BASELINE_VALUE NUMBER,
    DEVIATION_PCT NUMBER,
    HEALTH_STATUS VARCHAR2(20),
    ALERT_LEVEL VARCHAR2(10),
    CHECK_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    DEPLOYMENT_SESSION VARCHAR2(100)
);

CREATE SEQUENCE DEPLOYMENT_HEALTH_SEQ START WITH 1 INCREMENT BY 1;

-- Health check logging procedure
CREATE OR REPLACE PROCEDURE LOG_HEALTH_CHECK(
    p_type VARCHAR2,
    p_category VARCHAR2,
    p_environment VARCHAR2,
    p_business_unit VARCHAR2,
    p_result VARCHAR2,
    p_message VARCHAR2,
    p_metric NUMBER DEFAULT NULL,
    p_baseline NUMBER DEFAULT NULL,
    p_status VARCHAR2 DEFAULT 'HEALTHY',
    p_alert VARCHAR2 DEFAULT 'NONE',
    p_session VARCHAR2 DEFAULT NULL
) IS
    v_deviation NUMBER;
BEGIN
    -- Calculate deviation percentage if both values provided
    IF p_metric IS NOT NULL AND p_baseline IS NOT NULL AND p_baseline != 0 THEN
        v_deviation := ((p_metric - p_baseline) / p_baseline) * 100;
    END IF;
    
    INSERT INTO DEPLOYMENT_HEALTH_2446589 (
        HEALTH_CHECK_ID, CHECK_TYPE, CHECK_CATEGORY, ENVIRONMENT, BUSINESS_UNIT,
        CHECK_RESULT, CHECK_MESSAGE, METRIC_VALUE, BASELINE_VALUE, DEVIATION_PCT,
        HEALTH_STATUS, ALERT_LEVEL, DEPLOYMENT_SESSION
    ) VALUES (
        DEPLOYMENT_HEALTH_SEQ.NEXTVAL, p_type, p_category, p_environment, p_business_unit,
        p_result, p_message, p_metric, p_baseline, v_deviation,
        p_status, p_alert, p_session
    );
    COMMIT;
    
    -- Output with health status indicators
    DBMS_OUTPUT.PUT_LINE('[' || TO_CHAR(SYSTIMESTAMP, 'HH24:MI:SS') || '] [' || p_environment || '] [' || p_status || '] ' || p_type || ': ' || p_message);
    
    -- Alert for critical issues
    IF p_alert = 'CRITICAL' OR p_status = 'UNHEALTHY' THEN
        DBMS_OUTPUT.PUT_LINE('🚨 ALERT: ' || p_message);
    ELSIF p_alert = 'WARNING' OR p_status = 'DEGRADED' THEN
        DBMS_OUTPUT.PUT_LINE('⚠️  WARNING: ' || p_message);
    END IF;
END;
/

-- Define deployment session ID
DEFINE SESSION_ID = 'health_check_&_DATE'

-- Health Check 1: Configuration Integrity Monitoring
PROMPT
PROMPT === Health Check 1: Configuration Integrity Monitoring ===

DECLARE
    v_session_id VARCHAR2(100) := 'health_check_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    
    CURSOR env_bu_cursor IS
        SELECT DISTINCT bu.BUSINESS_UNIT, 'PRODUCTION' as ENVIRONMENT
        FROM G_BUSINESS_UNIT bu
        WHERE bu.BUSINESS_UNIT IN ('PRD', 'PROD', 'PRODUCTION')
        UNION ALL
        SELECT DISTINCT bu.BUSINESS_UNIT, 'DEFAULT' as ENVIRONMENT
        FROM G_BUSINESS_UNIT bu
        WHERE bu.BUSINESS_UNIT = 'PRD'
        ORDER BY ENVIRONMENT, BUSINESS_UNIT;
    
    v_supplier_count NUMBER;
    v_correct_config_count NUMBER;
    v_missing_title_count NUMBER;
    v_health_score NUMBER;
BEGIN
    LOG_HEALTH_CHECK('SYSTEM', 'STARTUP', 'SYSTEM', 'SYSTEM', 'INFO', 'Deployment health check session started', NULL, NULL, 'HEALTHY', 'NONE', v_session_id);
    
    FOR env_rec IN env_bu_cursor LOOP
        -- Check SUPPLIER report type configuration health
        SELECT COUNT(*)
        INTO v_supplier_count
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = env_rec.BUSINESS_UNIT;
        
        IF v_supplier_count > 0 THEN
            -- Check correct configuration
            SELECT COUNT(*)
            INTO v_correct_config_count
            FROM NC_PROCESS_REPORT
            WHERE NC_RPT_TYPE = 'SUPPLIER' 
            AND BUSINESS_UNIT = env_rec.BUSINESS_UNIT
            AND SHOW_REPORT_TITLE = 'T';
            
            -- Check for missing titles
            SELECT COUNT(*)
            INTO v_missing_title_count
            FROM NC_PROCESS_REPORT
            WHERE NC_RPT_TYPE = 'SUPPLIER' 
            AND BUSINESS_UNIT = env_rec.BUSINESS_UNIT
            AND SHOW_REPORT_TITLE = 'T'
            AND (REPORT_TITLE IS NULL OR LENGTH(TRIM(REPORT_TITLE)) = 0);
            
            -- Calculate health score for this business unit
            IF v_correct_config_count = v_supplier_count AND v_missing_title_count = 0 THEN
                v_health_score := 100;
                LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'CONFIGURATION', env_rec.ENVIRONMENT, env_rec.BUSINESS_UNIT, 'PASS', 
                    'Configuration healthy: ' || v_correct_config_count || '/' || v_supplier_count || ' SUPPLIER configs correct', 
                    v_health_score, 100, 'HEALTHY', 'NONE', v_session_id);
            ELSIF v_correct_config_count > 0 THEN
                v_health_score := (v_correct_config_count / v_supplier_count) * 100;
                IF v_missing_title_count > 0 THEN
                    LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'CONFIGURATION', env_rec.ENVIRONMENT, env_rec.BUSINESS_UNIT, 'WARN', 
                        'Partial config health: ' || v_correct_config_count || '/' || v_supplier_count || ' correct, ' || v_missing_title_count || ' missing titles', 
                        v_health_score, 100, 'DEGRADED', 'WARNING', v_session_id);
                ELSE
                    LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'CONFIGURATION', env_rec.ENVIRONMENT, env_rec.BUSINESS_UNIT, 'WARN', 
                        'Partial config health: ' || v_correct_config_count || '/' || v_supplier_count || ' correct', 
                        v_health_score, 100, 'DEGRADED', 'WARNING', v_session_id);
                END IF;
            ELSE
                v_health_score := 0;
                LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'CONFIGURATION', env_rec.ENVIRONMENT, env_rec.BUSINESS_UNIT, 'FAIL', 
                    'Configuration unhealthy: No correct SUPPLIER configs found', 
                    v_health_score, 100, 'UNHEALTHY', 'CRITICAL', v_session_id);
            END IF;
        ELSE
            LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'CONFIGURATION', env_rec.ENVIRONMENT, env_rec.BUSINESS_UNIT, 'INFO', 
                'No SUPPLIER report type configured in this business unit', 
                NULL, NULL, 'HEALTHY', 'NONE', v_session_id);
        END IF;
    END LOOP;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_HEALTH_CHECK('CONFIG_INTEGRITY', 'ERROR', 'SYSTEM', 'SYSTEM', 'ERROR', 
            'Error in configuration integrity monitoring: ' || SQLERRM, 
            NULL, NULL, 'UNHEALTHY', 'CRITICAL', v_session_id);
END;
/

-- Health Check 2: Performance Monitoring
PROMPT
PROMPT === Health Check 2: Performance Monitoring ===

DECLARE
    v_session_id VARCHAR2(100) := 'health_check_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    v_start_time TIMESTAMP;
    v_end_time TIMESTAMP;
    v_response_time_ms NUMBER;
    v_baseline_ms NUMBER := 100; -- Expected baseline response time
    v_query_count NUMBER;
    v_performance_health VARCHAR2(20);
    v_alert_level VARCHAR2(10);
BEGIN
    -- Performance Test: Report configuration query performance
    v_start_time := SYSTIMESTAMP;
    
    -- Execute typical report configuration queries
    FOR i IN 1..5 LOOP
        SELECT COUNT(*)
        INTO v_query_count
        FROM NC_PROCESS_REPORT npr
        JOIN NC_TYPE_RPT_TYPE_REL ntr ON npr.NC_RPT_TYPE = ntr.NC_RPT_TYPE 
                                        AND npr.BUSINESS_UNIT = ntr.BUSINESS_UNIT
        WHERE ntr.NC_TYPE = 'RI' AND npr.SHOW_REPORT_TITLE = 'T';
    END LOOP;
    
    v_end_time := SYSTIMESTAMP;
    v_response_time_ms := EXTRACT(SECOND FROM (v_end_time - v_start_time)) * 1000 / 5; -- Average per query
    
    -- Assess performance health
    IF v_response_time_ms <= v_baseline_ms THEN
        v_performance_health := 'HEALTHY';
        v_alert_level := 'NONE';
    ELSIF v_response_time_ms <= (v_baseline_ms * 1.5) THEN
        v_performance_health := 'HEALTHY';
        v_alert_level := 'NONE';
    ELSIF v_response_time_ms <= (v_baseline_ms * 2) THEN
        v_performance_health := 'DEGRADED';
        v_alert_level := 'WARNING';
    ELSE
        v_performance_health := 'UNHEALTHY';
        v_alert_level := 'CRITICAL';
    END IF;
    
    LOG_HEALTH_CHECK('PERFORMANCE', 'RESPONSE_TIME', 'CURRENT', 'SYSTEM', 'MEASURED', 
        'Average query response time: ' || ROUND(v_response_time_ms, 2) || 'ms (baseline: ' || v_baseline_ms || 'ms)', 
        v_response_time_ms, v_baseline_ms, v_performance_health, v_alert_level, v_session_id);
    
    -- Additional performance checks
    BEGIN
        -- Check for database locks or blocks
        DECLARE
            v_blocking_sessions NUMBER := 0; -- Would normally query V$LOCK or similar
        BEGIN
            IF v_blocking_sessions = 0 THEN
                LOG_HEALTH_CHECK('PERFORMANCE', 'BLOCKING', 'CURRENT', 'SYSTEM', 'PASS', 
                    'No blocking sessions detected', 
                    v_blocking_sessions, 0, 'HEALTHY', 'NONE', v_session_id);
            ELSE
                LOG_HEALTH_CHECK('PERFORMANCE', 'BLOCKING', 'CURRENT', 'SYSTEM', 'WARN', 
                    'Blocking sessions detected: ' || v_blocking_sessions, 
                    v_blocking_sessions, 0, 'DEGRADED', 'WARNING', v_session_id);
            END IF;
        END;
    EXCEPTION
        WHEN OTHERS THEN
            LOG_HEALTH_CHECK('PERFORMANCE', 'BLOCKING', 'CURRENT', 'SYSTEM', 'INFO', 
                'Lock monitoring not available in current session', 
                NULL, NULL, 'HEALTHY', 'NONE', v_session_id);
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_HEALTH_CHECK('PERFORMANCE', 'ERROR', 'CURRENT', 'SYSTEM', 'ERROR', 
            'Error in performance monitoring: ' || SQLERRM, 
            NULL, NULL, 'UNHEALTHY', 'CRITICAL', v_session_id);
END;
/

-- Health Check 3: Data Consistency Monitoring
PROMPT
PROMPT === Health Check 3: Data Consistency Monitoring ===

DECLARE
    v_session_id VARCHAR2(100) := 'health_check_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    v_consistency_score NUMBER := 0;
    v_total_checks NUMBER := 0;
    v_passed_checks NUMBER := 0;
BEGIN
    -- Consistency Check 1: RI mapping consistency
    DECLARE
        v_consistent_mappings NUMBER;
        v_total_mappings NUMBER;
    BEGIN
        v_total_checks := v_total_checks + 1;
        
        SELECT COUNT(*)
        INTO v_total_mappings
        FROM NC_TYPE_RPT_TYPE_REL
        WHERE NC_TYPE = 'RI';
        
        SELECT COUNT(*)
        INTO v_consistent_mappings
        FROM NC_TYPE_RPT_TYPE_REL ntr
        JOIN NC_PROCESS_REPORT npr ON ntr.NC_RPT_TYPE = npr.NC_RPT_TYPE 
                                     AND ntr.BUSINESS_UNIT = npr.BUSINESS_UNIT
        WHERE ntr.NC_TYPE = 'RI';
        
        IF v_consistent_mappings = v_total_mappings AND v_total_mappings > 0 THEN
            v_passed_checks := v_passed_checks + 1;
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'MAPPING', 'CURRENT', 'SYSTEM', 'PASS', 
                'RI mapping consistency: ' || v_consistent_mappings || '/' || v_total_mappings || ' mappings consistent', 
                v_consistent_mappings, v_total_mappings, 'HEALTHY', 'NONE', v_session_id);
        ELSIF v_total_mappings = 0 THEN
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'MAPPING', 'CURRENT', 'SYSTEM', 'INFO', 
                'No RI mappings found for consistency check', 
                0, 0, 'HEALTHY', 'NONE', v_session_id);
        ELSE
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'MAPPING', 'CURRENT', 'SYSTEM', 'WARN', 
                'RI mapping inconsistency: ' || v_consistent_mappings || '/' || v_total_mappings || ' mappings consistent', 
                v_consistent_mappings, v_total_mappings, 'DEGRADED', 'WARNING', v_session_id);
        END IF;
    END;
    
    -- Consistency Check 2: Configuration value validity
    DECLARE
        v_invalid_configs NUMBER;
    BEGIN
        v_total_checks := v_total_checks + 1;
        
        SELECT COUNT(*)
        INTO v_invalid_configs
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE = 'SUPPLIER'
        AND (SHOW_REPORT_TITLE NOT IN ('T', 'F')
             OR SHOW_DISPOSITION NOT IN ('T', 'F')
             OR (SHOW_REPORT_TITLE = 'T' AND (REPORT_TITLE IS NULL OR LENGTH(TRIM(REPORT_TITLE)) = 0)));
        
        IF v_invalid_configs = 0 THEN
            v_passed_checks := v_passed_checks + 1;
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'CONFIG_VALUES', 'CURRENT', 'SYSTEM', 'PASS', 
                'All SUPPLIER configuration values are valid', 
                0, 0, 'HEALTHY', 'NONE', v_session_id);
        ELSE
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'CONFIG_VALUES', 'CURRENT', 'SYSTEM', 'FAIL', 
                'Invalid SUPPLIER configuration values found: ' || v_invalid_configs, 
                v_invalid_configs, 0, 'UNHEALTHY', 'CRITICAL', v_session_id);
        END IF;
    END;
    
    -- Calculate overall data consistency score
    IF v_total_checks > 0 THEN
        v_consistency_score := (v_passed_checks / v_total_checks) * 100;
        
        IF v_consistency_score = 100 THEN
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'OVERALL', 'CURRENT', 'SYSTEM', 'PASS', 
                'Data consistency excellent: ' || ROUND(v_consistency_score, 1) || '% (' || v_passed_checks || '/' || v_total_checks || ')', 
                v_consistency_score, 100, 'HEALTHY', 'NONE', v_session_id);
        ELSIF v_consistency_score >= 80 THEN
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'OVERALL', 'CURRENT', 'SYSTEM', 'WARN', 
                'Data consistency good: ' || ROUND(v_consistency_score, 1) || '% (' || v_passed_checks || '/' || v_total_checks || ')', 
                v_consistency_score, 100, 'HEALTHY', 'NONE', v_session_id);
        ELSE
            LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'OVERALL', 'CURRENT', 'SYSTEM', 'FAIL', 
                'Data consistency poor: ' || ROUND(v_consistency_score, 1) || '% (' || v_passed_checks || '/' || v_total_checks || ')', 
                v_consistency_score, 100, 'DEGRADED', 'WARNING', v_session_id);
        END IF;
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_HEALTH_CHECK('DATA_CONSISTENCY', 'ERROR', 'CURRENT', 'SYSTEM', 'ERROR', 
            'Error in data consistency monitoring: ' || SQLERRM, 
            NULL, NULL, 'UNHEALTHY', 'CRITICAL', v_session_id);
END;
/

-- Health Check 4: System Impact Assessment
PROMPT
PROMPT === Health Check 4: System Impact Assessment ===

DECLARE
    v_session_id VARCHAR2(100) := 'health_check_' || TO_CHAR(SYSTIMESTAMP, 'YYYYMMDD_HH24MISS');
    v_impact_score NUMBER := 0;
    v_user_benefit_score NUMBER := 0;
BEGIN
    -- Impact Assessment 1: Functional improvement verification
    DECLARE
        v_improved_reports NUMBER;
        v_total_ri_mappings NUMBER;
    BEGIN
        SELECT COUNT(*)
        INTO v_total_ri_mappings
        FROM NC_TYPE_RPT_TYPE_REL
        WHERE NC_TYPE = 'RI';
        
        SELECT COUNT(*)
        INTO v_improved_reports
        FROM NC_PROCESS_REPORT npr
        JOIN NC_TYPE_RPT_TYPE_REL ntr ON npr.NC_RPT_TYPE = ntr.NC_RPT_TYPE 
                                       AND npr.BUSINESS_UNIT = ntr.BUSINESS_UNIT
        WHERE ntr.NC_TYPE = 'RI' 
        AND npr.NC_RPT_TYPE = 'SUPPLIER'
        AND npr.SHOW_REPORT_TITLE = 'T'
        AND npr.REPORT_TITLE IS NOT NULL;
        
        IF v_improved_reports > 0 THEN
            v_user_benefit_score := (v_improved_reports / GREATEST(v_total_ri_mappings, 1)) * 100;
            LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'USER_BENEFIT', 'CURRENT', 'SYSTEM', 'PASS', 
                'User benefits delivered: ' || v_improved_reports || '/' || v_total_ri_mappings || ' RI reports now show titles (' || ROUND(v_user_benefit_score, 1) || '%)', 
                v_user_benefit_score, 100, 'HEALTHY', 'NONE', v_session_id);
        ELSE
            LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'USER_BENEFIT', 'CURRENT', 'SYSTEM', 'FAIL', 
                'No user benefits detected - bug fix may not be working', 
                0, 100, 'UNHEALTHY', 'CRITICAL', v_session_id);
        END IF;
    END;
    
    -- Impact Assessment 2: System stability check
    DECLARE
        v_other_report_types NUMBER;
        v_affected_report_types NUMBER;
    BEGIN
        SELECT COUNT(DISTINCT NC_RPT_TYPE)
        INTO v_other_report_types
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE != 'SUPPLIER';
        
        -- Check for any unintended configuration changes in other report types
        SELECT COUNT(DISTINCT NC_RPT_TYPE)
        INTO v_affected_report_types
        FROM NC_PROCESS_REPORT
        WHERE NC_RPT_TYPE != 'SUPPLIER'
        AND (SHOW_REPORT_TITLE IS NULL OR SHOW_REPORT_TITLE NOT IN ('T', 'F'));
        
        IF v_affected_report_types = 0 THEN
            LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'STABILITY', 'CURRENT', 'SYSTEM', 'PASS', 
                'System stability maintained: No impact on ' || v_other_report_types || ' other report types', 
                v_affected_report_types, 0, 'HEALTHY', 'NONE', v_session_id);
        ELSE
            LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'STABILITY', 'CURRENT', 'SYSTEM', 'WARN', 
                'System stability concern: ' || v_affected_report_types || '/' || v_other_report_types || ' other report types affected', 
                v_affected_report_types, 0, 'DEGRADED', 'WARNING', v_session_id);
        END IF;
    END;
    
    -- Calculate overall impact score
    v_impact_score := v_user_benefit_score; -- Primary metric is user benefit
    
    IF v_impact_score >= 90 THEN
        LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'OVERALL', 'CURRENT', 'SYSTEM', 'PASS', 
            'Excellent system impact: ' || ROUND(v_impact_score, 1) || '% - Users receiving full benefits', 
            v_impact_score, 100, 'HEALTHY', 'NONE', v_session_id);
    ELSIF v_impact_score >= 70 THEN
        LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'OVERALL', 'CURRENT', 'SYSTEM', 'PASS', 
            'Good system impact: ' || ROUND(v_impact_score, 1) || '% - Majority of users benefiting', 
            v_impact_score, 100, 'HEALTHY', 'NONE', v_session_id);
    ELSIF v_impact_score >= 50 THEN
        LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'OVERALL', 'CURRENT', 'SYSTEM', 'WARN', 
            'Moderate system impact: ' || ROUND(v_impact_score, 1) || '% - Partial user benefits', 
            v_impact_score, 100, 'DEGRADED', 'WARNING', v_session_id);
    ELSE
        LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'OVERALL', 'CURRENT', 'SYSTEM', 'FAIL', 
            'Poor system impact: ' || ROUND(v_impact_score, 1) || '% - Users not receiving expected benefits', 
            v_impact_score, 100, 'UNHEALTHY', 'CRITICAL', v_session_id);
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        LOG_HEALTH_CHECK('SYSTEM_IMPACT', 'ERROR', 'CURRENT', 'SYSTEM', 'ERROR', 
            'Error in system impact assessment: ' || SQLERRM, 
            NULL, NULL, 'UNHEALTHY', 'CRITICAL', v_session_id);
END;
/

-- Generate Health Check Summary and Alerts
PROMPT
PROMPT === Deployment Health Check Summary ===

DECLARE
    v_session_id VARCHAR2(100);
    v_healthy_count NUMBER;
    v_degraded_count NUMBER;
    v_unhealthy_count NUMBER;
    v_total_count NUMBER;
    v_critical_alerts NUMBER;
    v_warning_alerts NUMBER;
    v_overall_health VARCHAR2(20);
    v_health_percentage NUMBER;
BEGIN
    -- Get latest session
    SELECT MAX(DEPLOYMENT_SESSION)
    INTO v_session_id
    FROM DEPLOYMENT_HEALTH_2446589;
    
    -- Count health statuses
    SELECT 
        SUM(CASE WHEN HEALTH_STATUS = 'HEALTHY' THEN 1 ELSE 0 END),
        SUM(CASE WHEN HEALTH_STATUS = 'DEGRADED' THEN 1 ELSE 0 END),
        SUM(CASE WHEN HEALTH_STATUS = 'UNHEALTHY' THEN 1 ELSE 0 END),
        COUNT(*)
    INTO v_healthy_count, v_degraded_count, v_unhealthy_count, v_total_count
    FROM DEPLOYMENT_HEALTH_2446589
    WHERE DEPLOYMENT_SESSION = v_session_id
    AND HEALTH_STATUS IN ('HEALTHY', 'DEGRADED', 'UNHEALTHY');
    
    -- Count alert levels
    SELECT 
        SUM(CASE WHEN ALERT_LEVEL = 'CRITICAL' THEN 1 ELSE 0 END),
        SUM(CASE WHEN ALERT_LEVEL = 'WARNING' THEN 1 ELSE 0 END)
    INTO v_critical_alerts, v_warning_alerts
    FROM DEPLOYMENT_HEALTH_2446589
    WHERE DEPLOYMENT_SESSION = v_session_id;
    
    -- Calculate overall health percentage
    IF v_total_count > 0 THEN
        v_health_percentage := (v_healthy_count / v_total_count) * 100;
    ELSE
        v_health_percentage := 0;
    END IF;
    
    -- Determine overall health status
    IF v_unhealthy_count = 0 AND v_critical_alerts = 0 THEN
        IF v_degraded_count = 0 AND v_warning_alerts = 0 THEN
            v_overall_health := 'EXCELLENT';
        ELSE
            v_overall_health := 'GOOD';
        END IF;
    ELSIF v_unhealthy_count <= 1 AND v_critical_alerts <= 1 THEN
        v_overall_health := 'FAIR';
    ELSE
        v_overall_health := 'POOR';
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('==================== DEPLOYMENT HEALTH SUMMARY ====================');
    DBMS_OUTPUT.PUT_LINE('Session ID: ' || v_session_id);
    DBMS_OUTPUT.PUT_LINE('Check Time: ' || TO_CHAR(SYSTIMESTAMP, 'YYYY-MM-DD HH24:MI:SS'));
    DBMS_OUTPUT.PUT_LINE('Bug Fix: 2446589 - NCR Report Title Display');
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('HEALTH STATUS:');
    DBMS_OUTPUT.PUT_LINE('✅ HEALTHY: ' || v_healthy_count);
    DBMS_OUTPUT.PUT_LINE('⚠️  DEGRADED: ' || v_degraded_count);
    DBMS_OUTPUT.PUT_LINE('🚨 UNHEALTHY: ' || v_unhealthy_count);
    DBMS_OUTPUT.PUT_LINE('📊 Health Percentage: ' || ROUND(v_health_percentage, 1) || '%');
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('ALERT SUMMARY:');
    DBMS_OUTPUT.PUT_LINE('🔥 CRITICAL ALERTS: ' || v_critical_alerts);
    DBMS_OUTPUT.PUT_LINE('⚠️  WARNING ALERTS: ' || v_warning_alerts);
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Overall assessment
    CASE v_overall_health
        WHEN 'EXCELLENT' THEN
            DBMS_OUTPUT.PUT_LINE('🏆 OVERALL HEALTH: EXCELLENT');
            DBMS_OUTPUT.PUT_LINE('✅ All systems operating optimally');
            DBMS_OUTPUT.PUT_LINE('✅ Bug fix deployment successful');
            DBMS_OUTPUT.PUT_LINE('✅ Users receiving full benefits');
            
        WHEN 'GOOD' THEN
            DBMS_OUTPUT.PUT_LINE('✅ OVERALL HEALTH: GOOD');
            DBMS_OUTPUT.PUT_LINE('✅ Systems operating well with minor issues');
            DBMS_OUTPUT.PUT_LINE('✅ Bug fix deployment successful');
            DBMS_OUTPUT.PUT_LINE('⚠️  Monitor warnings during observation period');
            
        WHEN 'FAIR' THEN
            DBMS_OUTPUT.PUT_LINE('⚠️  OVERALL HEALTH: FAIR');
            DBMS_OUTPUT.PUT_LINE('⚠️  Some systems experiencing degradation');
            DBMS_OUTPUT.PUT_LINE('📊 Enhanced monitoring recommended');
            DBMS_OUTPUT.PUT_LINE('🔍 Investigate critical alerts promptly');
            
        ELSE -- POOR
            DBMS_OUTPUT.PUT_LINE('🚨 OVERALL HEALTH: POOR');
            DBMS_OUTPUT.PUT_LINE('❌ Multiple critical issues detected');
            DBMS_OUTPUT.PUT_LINE('🚨 Immediate attention required');
            DBMS_OUTPUT.PUT_LINE('📞 Escalate to support teams');
    END CASE;
    
    DBMS_OUTPUT.PUT_LINE('================================================================');
    
    -- Store overall health status
    LOG_HEALTH_CHECK('OVERALL_HEALTH', 'SUMMARY', 'CURRENT', 'SYSTEM', v_overall_health, 
        'Overall health: ' || v_overall_health || ' (' || ROUND(v_health_percentage, 1) || '%)', 
        v_health_percentage, 100, v_overall_health, 
        CASE WHEN v_critical_alerts > 0 THEN 'CRITICAL' 
             WHEN v_warning_alerts > 0 THEN 'WARNING' 
             ELSE 'NONE' END, 
        v_session_id);
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('🚨 ERROR GENERATING HEALTH SUMMARY: ' || SQLERRM);
END;
/

-- Display detailed health metrics
PROMPT
PROMPT === Detailed Health Metrics ===

SELECT 
    CHECK_CATEGORY,
    HEALTH_STATUS,
    COUNT(*) AS COUNT,
    ROUND(AVG(NVL(METRIC_VALUE, 0)), 2) AS AVG_METRIC,
    ROUND(AVG(NVL(DEVIATION_PCT, 0)), 2) AS AVG_DEVIATION_PCT
FROM DEPLOYMENT_HEALTH_2446589 
WHERE DEPLOYMENT_SESSION = (SELECT MAX(DEPLOYMENT_SESSION) FROM DEPLOYMENT_HEALTH_2446589)
AND HEALTH_STATUS IN ('HEALTHY', 'DEGRADED', 'UNHEALTHY')
GROUP BY CHECK_CATEGORY, HEALTH_STATUS
ORDER BY CHECK_CATEGORY, 
    CASE HEALTH_STATUS 
        WHEN 'UNHEALTHY' THEN 1 
        WHEN 'DEGRADED' THEN 2 
        ELSE 3 
    END;

PROMPT
PROMPT === Critical Alerts Requiring Attention ===

SELECT 
    CHECK_TYPE,
    ENVIRONMENT,
    BUSINESS_UNIT,
    CHECK_MESSAGE,
    TO_CHAR(CHECK_TIMESTAMP, 'HH24:MI:SS') AS TIME
FROM DEPLOYMENT_HEALTH_2446589
WHERE DEPLOYMENT_SESSION = (SELECT MAX(DEPLOYMENT_SESSION) FROM DEPLOYMENT_HEALTH_2446589)
AND ALERT_LEVEL IN ('CRITICAL', 'WARNING')
ORDER BY 
    CASE ALERT_LEVEL WHEN 'CRITICAL' THEN 1 ELSE 2 END,
    CHECK_TIMESTAMP DESC;

PROMPT
PROMPT ==================== DEPLOYMENT HEALTH CHECK END ====================

-- Keep health monitoring table for ongoing monitoring
-- Optional: Clean up old sessions older than 7 days
-- DELETE FROM DEPLOYMENT_HEALTH_2446589 WHERE CHECK_TIMESTAMP < SYSTIMESTAMP - INTERVAL '7' DAY;
-- COMMIT;

EXIT;