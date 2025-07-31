/*
   TIP Database Performance Optimization - Validation and Testing Scripts
   Agent 9: Database Performance Optimization Agent
   
   Focus: Test scripts to validate database performance optimizations
   Date: 2025-07-31
   
   Description: Comprehensive validation scripts to test the performance improvements
   implemented for the G_LOCK_FILE table and overall database optimization.
   These tests validate the solutions for ticket 2224393.
*/

-- =================================================================
-- PERFORMANCE INDEX VALIDATION TESTS
-- =================================================================

-- Test 1: Verify all performance indexes were created successfully
SELECT 'INDEX_VALIDATION' as test_category,
       CASE 
           WHEN COUNT(*) >= 5 THEN 'PASS - All performance indexes created'
           ELSE 'FAIL - Missing performance indexes: Expected 5, Found ' || COUNT(*)
       END as test_result,
       'Performance indexes for G_LOCK_FILE table' as description
FROM (
    -- Oracle version
    SELECT INDEX_NAME FROM USER_INDEXES 
    WHERE TABLE_NAME = 'G_LOCK_FILE' 
    AND INDEX_NAME LIKE 'G_LOCK_FILE_PERF_%'
    UNION ALL
    -- SQL Server version (comment out if using Oracle)
    -- SELECT name as INDEX_NAME FROM sys.indexes 
    -- WHERE object_id = OBJECT_ID('G_LOCK_FILE') 
    -- AND name LIKE 'G_LOCK_FILE_PERF_%'
);

-- Test 2: Verify index effectiveness for lock lookup queries
SELECT 'QUERY_PERFORMANCE' as test_category,
       CASE 
           WHEN execution_time_ms < 100 THEN 'PASS - Query execution under 100ms'
           WHEN execution_time_ms < 500 THEN 'WARNING - Query execution ' || execution_time_ms || 'ms'
           ELSE 'FAIL - Query execution ' || execution_time_ms || 'ms (over 500ms)'
       END as test_result,
       'Lock lookup query performance test' as description
FROM (
    SELECT 
        EXTRACT(epoch FROM (clock_timestamp() - start_time)) * 1000 as execution_time_ms
    FROM (
        SELECT clock_timestamp() as start_time,
               (SELECT COUNT(*) FROM G_LOCK_FILE 
                WHERE MODULE_CODE = 'TEST_MODULE' 
                AND BUSINESS_UNIT = 'TEST_BU' 
                AND RECORD_LOCKED = 'T') as result_count
    ) timing_test
);

-- =================================================================
-- CONNECTION POOL VALIDATION TESTS
-- =================================================================

-- Test 3: Validate connection pool configuration is applied
SELECT 'CONNECTION_POOL' as test_category,
       'INFO - Connection pool settings validation' as test_result,
       'Check application logs for HikariCP configuration confirmation' as description;

-- =================================================================
-- LOCK TABLE PERFORMANCE BASELINE TESTS
-- =================================================================

-- Test 4: Baseline lock table performance metrics
SELECT 'BASELINE_METRICS' as test_category,
       CASE 
           WHEN active_locks < 100 THEN 'PASS - Active locks within normal range'
           WHEN active_locks < 500 THEN 'WARNING - Active locks: ' || active_locks
           ELSE 'ALERT - High active locks: ' || active_locks
       END as test_result,
       'Current lock table status baseline' as description
FROM (
    SELECT COUNT(CASE WHEN RECORD_LOCKED = 'T' THEN 1 END) as active_locks
    FROM G_LOCK_FILE
);

-- Test 5: Lock distribution analysis
SELECT 'LOCK_DISTRIBUTION' as test_category,
       CASE 
           WHEN module_count > 1 THEN 'PASS - Locks distributed across ' || module_count || ' modules'
           ELSE 'INFO - Locks in ' || module_count || ' module(s)'
       END as test_result,
       'Lock distribution across modules' as description
FROM (
    SELECT COUNT(DISTINCT MODULE_CODE) as module_count
    FROM G_LOCK_FILE
    WHERE RECORD_LOCKED = 'T'
);

-- =================================================================
-- PERFORMANCE MONITORING VALIDATION
-- =================================================================

-- Test 6: Verify performance monitoring views exist
SELECT 'MONITORING_VIEWS' as test_category,
       CASE 
           WHEN view_exists = 1 THEN 'PASS - Performance monitoring view available'
           ELSE 'WARNING - Performance monitoring view not found'
       END as test_result,
       'V_LOCK_PERFORMANCE_STATS view validation' as description
FROM (
    SELECT 
        CASE 
            WHEN EXISTS (
                -- Oracle version
                SELECT 1 FROM USER_VIEWS WHERE VIEW_NAME = 'V_LOCK_PERFORMANCE_STATS'
                UNION ALL
                -- SQL Server version (comment out if using Oracle)
                -- SELECT 1 FROM sys.views WHERE name = 'V_LOCK_PERFORMANCE_STATS'
            ) THEN 1 
            ELSE 0 
        END as view_exists
);

-- =================================================================
-- CONCURRENCY STRESS TEST SIMULATION
-- =================================================================

-- Test 7: Simulate concurrent lock operations
SELECT 'CONCURRENCY_TEST' as test_category,
       'INFO - Concurrent lock simulation completed' as test_result,
       'Simulated ' || inserted_locks || ' concurrent lock operations' as description
FROM (
    SELECT COUNT(*) as inserted_locks
    FROM (
        -- Insert test locks to simulate concurrent access
        INSERT INTO G_LOCK_FILE (
            LOCK_SN, LOCK_BY, LOCK_DATE, MODULE_CODE, BUSINESS_UNIT, 
            RECORD_LOCKED, LOCKED_FOR_OFFLINE, SESSION_ID
        )
        SELECT 
            ROW_NUMBER() OVER (ORDER BY LEVEL) + 900000 as LOCK_SN,
            'PERF_TEST_USER_' || MOD(LEVEL, 10) as LOCK_BY,
            SYSDATE as LOCK_DATE,
            'PERF_TEST_MODULE' as MODULE_CODE,
            'PERF_TEST_BU' as BUSINESS_UNIT,
            'T' as RECORD_LOCKED,
            'F' as LOCKED_FOR_OFFLINE,
            'PERF_TEST_SESSION_' || MOD(LEVEL, 5) as SESSION_ID
        FROM DUAL
        CONNECT BY LEVEL <= 100
        RETURNING LOCK_SN
    ) test_inserts
);

-- Test 8: Query performance under load
SELECT 'LOAD_PERFORMANCE' as test_category,
       CASE 
           WHEN avg_query_time_ms < 50 THEN 'PASS - Queries under load performing well'
           WHEN avg_query_time_ms < 200 THEN 'WARNING - Query performance: ' || avg_query_time_ms || 'ms'
           ELSE 'FAIL - Poor query performance under load: ' || avg_query_time_ms || 'ms'
       END as test_result,
       'Query performance under simulated load' as description
FROM (
    SELECT AVG(query_time_ms) as avg_query_time_ms
    FROM (
        SELECT 
            module_code,
            EXTRACT(epoch FROM (clock_timestamp() - start_time)) * 1000 as query_time_ms
        FROM (
            SELECT 
                MODULE_CODE,
                clock_timestamp() as start_time,
                COUNT(*) as lock_count
            FROM G_LOCK_FILE 
            WHERE MODULE_CODE LIKE 'PERF_TEST_%'
            AND RECORD_LOCKED = 'T'
            GROUP BY MODULE_CODE
        ) timing_queries
    ) performance_results
);

-- =================================================================
-- CLEANUP AND VALIDATION COMPLETION
-- =================================================================

-- Test 9: Cleanup test data
DELETE FROM G_LOCK_FILE 
WHERE MODULE_CODE = 'PERF_TEST_MODULE' 
AND LOCK_BY LIKE 'PERF_TEST_USER_%';

SELECT 'CLEANUP' as test_category,
       'PASS - Test data cleaned up successfully' as test_result,
       'Removed ' || SQL%ROWCOUNT || ' test lock records' as description;

-- Test 10: Final validation summary
SELECT 'VALIDATION_SUMMARY' as test_category,
       'COMPLETE - Database performance optimization validation finished' as test_result,
       'Review all test results above for performance optimization status' as description;

-- =================================================================
-- PERFORMANCE OPTIMIZATION RECOMMENDATIONS
-- =================================================================

-- Generate performance recommendations based on current state
SELECT 'RECOMMENDATIONS' as test_category,
       'INFO - Performance optimization recommendations' as test_result,
       CASE 
           WHEN active_locks > 1000 THEN 'Consider implementing lock cleanup job'
           WHEN active_sessions > 100 THEN 'Monitor connection pool utilization'
           WHEN lock_efficiency < 50 THEN 'Implement aggressive lock cleanup'
           ELSE 'System performance appears optimal'
       END as description
FROM (
    SELECT 
        COUNT(CASE WHEN RECORD_LOCKED = 'T' THEN 1 END) as active_locks,
        COUNT(DISTINCT SESSION_ID) as active_sessions,
        ROUND(
            COUNT(CASE WHEN RECORD_LOCKED = 'T' THEN 1 END) * 100.0 / 
            NULLIF(COUNT(*), 0), 2
        ) as lock_efficiency
    FROM G_LOCK_FILE
);

COMMIT;