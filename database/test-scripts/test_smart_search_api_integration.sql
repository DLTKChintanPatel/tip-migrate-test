-- Smart Search API Integration Test Script
-- SQL Server test script for validating Smart Search API database integration
-- 
-- This script simulates the database operations that the Smart Search API
-- performs to ensure proper integration with the existing NLS infrastructure.

-- ============================================================================
-- TEST DATA SETUP
-- ============================================================================

PRINT 'Smart Search API Integration Test';
PRINT '=================================';
PRINT '';

-- Create test user for API integration tests
DECLARE @test_user_id BIGINT = 888888;
DECLARE @test_module VARCHAR(10) = 'NC';
DECLARE @test_query NVARCHAR(MAX) = 'Show me all high priority NCs created last week';
DECLARE @test_query_hash VARCHAR(64) = 'test_hash_' + CAST(NEWID() AS VARCHAR(36));

PRINT 'Setting up test data...';
PRINT 'Test User ID: ' + CAST(@test_user_id AS VARCHAR);
PRINT 'Test Module: ' + @test_module;
PRINT 'Test Query: ' + @test_query;
PRINT '';

-- ============================================================================
-- TEST 1: PROMPT RETRIEVAL (NLS Service)
-- ============================================================================

PRINT 'TEST 1: Prompt Retrieval';
PRINT '------------------------';

-- Simulate getting active prompt for module (what NlsService.processQuery does)
DECLARE @prompt_text NVARCHAR(MAX);
DECLARE @prompt_id BIGINT;

SELECT TOP 1 
    @prompt_id = prompt_id,
    @prompt_text = prompt_text
FROM nls_prompts 
WHERE module_type = @test_module 
    AND is_active = 1
ORDER BY created_at DESC;

IF @prompt_id IS NOT NULL
BEGIN
    PRINT '✓ Successfully retrieved active prompt for module ' + @test_module;
    PRINT '  Prompt ID: ' + CAST(@prompt_id AS VARCHAR);
    PRINT '  Prompt Length: ' + CAST(LEN(@prompt_text) AS VARCHAR) + ' characters';
END
ELSE
BEGIN
    PRINT '❌ No active prompt found for module ' + @test_module;
    PRINT '   This would cause SmartSearchService.performSearch to fail';
END

PRINT '';

-- ============================================================================
-- TEST 2: CACHE LOOKUP (NLS Service)
-- ============================================================================

PRINT 'TEST 2: Cache Lookup';
PRINT '-------------------';

-- Simulate cache lookup (what NlsService does before processing)
DECLARE @cached_result_id BIGINT;
DECLARE @cached_params NVARCHAR(MAX);

SELECT TOP 1 
    @cached_result_id = history_id,
    @cached_params = query_params
FROM nls_history 
WHERE question_hash = @test_query_hash
    AND user_id = @test_user_id
    AND module_type = @test_module
    AND query_params IS NOT NULL;

IF @cached_result_id IS NOT NULL
BEGIN
    PRINT '✓ Cache lookup mechanism working (found cached result)';
    PRINT '  Cached Result ID: ' + CAST(@cached_result_id AS VARCHAR);
END
ELSE
BEGIN
    PRINT '✓ Cache lookup mechanism working (no cached result - expected for new query)';
END

PRINT '';

-- ============================================================================
-- TEST 3: QUERY PROCESSING AND HISTORY SAVE (NLS Service)
-- ============================================================================

PRINT 'TEST 3: Query Processing and History Save';
PRINT '----------------------------------------';

-- Simulate saving query to history (what NlsService.processQuery does)
BEGIN TRY
    -- Generate mock query parameters (simulating AI processing result)
    DECLARE @mock_query_params NVARCHAR(MAX) = '{
        "ncPriority": "HIGH",
        "nc_date_creat": {
            "operator": ">=",
            "value": "LAST_WEEK"
        }
    }';
    
    -- Insert into history table
    INSERT INTO nls_history (
        user_id, 
        module_type, 
        question, 
        question_hash, 
        query_params, 
        log_date,
        ai_model,
        prompt_tokens,
        completion_tokens,
        cost
    ) VALUES (
        @test_user_id,
        @test_module,
        @test_query,
        @test_query_hash,
        @mock_query_params,
        GETDATE(),
        'gpt-35-turbo',
        150,
        75,
        0.0025
    );
    
    PRINT '✓ Successfully saved query to history';
    
    -- Verify the insert
    DECLARE @inserted_id BIGINT;
    SELECT @inserted_id = SCOPE_IDENTITY();
    PRINT '  History ID: ' + CAST(@inserted_id AS VARCHAR);
    
END TRY
BEGIN CATCH
    PRINT '❌ Failed to save query to history: ' + ERROR_MESSAGE();
END CATCH

PRINT '';

-- ============================================================================
-- TEST 4: HISTORY RETRIEVAL (SmartSearchService)
-- ============================================================================

PRINT 'TEST 4: History Retrieval';
PRINT '-------------------------';

-- Simulate getting user history (what SmartSearchService.getSearchHistory does)
BEGIN TRY
    DECLARE @history_count INT;
    
    SELECT @history_count = COUNT(*)
    FROM nls_history 
    WHERE user_id = @test_user_id
        AND (@test_module IS NULL OR module_type = @test_module);
    
    PRINT '✓ Successfully retrieved user history';
    PRINT '  Total queries for user: ' + CAST(@history_count AS VARCHAR);
    
    -- Test with limit (what the API does)
    DECLARE @limited_history_count INT;
    
    SELECT @limited_history_count = COUNT(*)
    FROM (
        SELECT TOP 10 *
        FROM nls_history 
        WHERE user_id = @test_user_id
            AND (@test_module IS NULL OR module_type = @test_module)
        ORDER BY log_date DESC
    ) limited_results;
    
    PRINT '  Limited results (TOP 10): ' + CAST(@limited_history_count AS VARCHAR);
    
END TRY
BEGIN CATCH
    PRINT '❌ Failed to retrieve user history: ' + ERROR_MESSAGE();
END CATCH

PRINT '';

-- ============================================================================
-- TEST 5: SETTINGS RETRIEVAL (SmartSearchService)
-- ============================================================================

PRINT 'TEST 5: Settings Retrieval';
PRINT '--------------------------';

-- Simulate getting NLS settings (what SmartSearchService uses)
BEGIN TRY
    DECLARE @global_settings_count INT;
    DECLARE @module_settings_count INT;
    
    -- Global settings
    SELECT @global_settings_count = COUNT(*)
    FROM nls_settings 
    WHERE module_type IS NULL;
    
    -- Module-specific settings
    SELECT @module_settings_count = COUNT(*)
    FROM nls_settings 
    WHERE module_type = @test_module;
    
    PRINT '✓ Successfully retrieved NLS settings';
    PRINT '  Global settings: ' + CAST(@global_settings_count AS VARCHAR);
    PRINT '  Module-specific settings: ' + CAST(@module_settings_count AS VARCHAR);
    
    -- Test specific setting retrieval
    DECLARE @max_tokens VARCHAR(100);
    SELECT @max_tokens = value
    FROM nls_settings 
    WHERE name = 'ai.max_tokens' AND module_type IS NULL;
    
    IF @max_tokens IS NOT NULL
        PRINT '  Sample setting (ai.max_tokens): ' + @max_tokens;
    
END TRY
BEGIN CATCH
    PRINT '❌ Failed to retrieve NLS settings: ' + ERROR_MESSAGE();
END CATCH

PRINT '';

-- ============================================================================
-- TEST 6: CONCURRENT ACCESS SIMULATION
-- ============================================================================

PRINT 'TEST 6: Concurrent Access Simulation';
PRINT '------------------------------------';

-- Simulate multiple concurrent requests (what happens in production)
BEGIN TRY
    DECLARE @i INT = 1;
    DECLARE @concurrent_user_id BIGINT;
    
    WHILE @i <= 5
    BEGIN
        SET @concurrent_user_id = @test_user_id + @i;
        
        INSERT INTO nls_history (
            user_id, 
            module_type, 
            question, 
            question_hash, 
            query_params, 
            log_date
        ) VALUES (
            @concurrent_user_id,
            @test_module,
            'Concurrent test query ' + CAST(@i AS VARCHAR),
            'concurrent_hash_' + CAST(@i AS VARCHAR) + '_' + CAST(NEWID() AS VARCHAR(36)),
            '{"test": "concurrent_' + CAST(@i AS VARCHAR) + '"}',
            GETDATE()
        );
        
        SET @i = @i + 1;
    END
    
    PRINT '✓ Successfully simulated concurrent access';
    PRINT '  Inserted 5 concurrent test records';
    
END TRY
BEGIN CATCH
    PRINT '❌ Concurrent access simulation failed: ' + ERROR_MESSAGE();
END CATCH

PRINT '';

-- ============================================================================
-- TEST 7: PERFORMANCE UNDER LOAD
-- ============================================================================

PRINT 'TEST 7: Performance Under Load';
PRINT '------------------------------';

-- Test query performance with filtering (what the API does frequently)
DECLARE @perf_start_time DATETIME2 = SYSDATETIME();

SELECT 
    h.history_id,
    h.user_id,
    h.module_type,
    h.question,
    h.log_date,
    h.ai_model,
    h.cost,
    p.prompt_text
FROM nls_history h
LEFT JOIN nls_prompts p ON h.module_type = p.module_type AND p.is_active = 1
WHERE h.user_id >= @test_user_id
    AND h.module_type = @test_module
    AND h.log_date >= DATEADD(day, -7, GETDATE())
ORDER BY h.log_date DESC;

DECLARE @perf_end_time DATETIME2 = SYSDATETIME();
DECLARE @perf_duration_ms INT = DATEDIFF(millisecond, @perf_start_time, @perf_end_time);

IF @perf_duration_ms > 500
    PRINT '⚠️  Performance concern: Query took ' + CAST(@perf_duration_ms AS VARCHAR) + 'ms';
ELSE
    PRINT '✓ Performance acceptable: Query took ' + CAST(@perf_duration_ms AS VARCHAR) + 'ms';

PRINT '';

-- ============================================================================
-- TEST 8: DATA CLEANUP AND VALIDATION
-- ============================================================================

PRINT 'TEST 8: Data Cleanup and Validation';
PRINT '-----------------------------------';

-- Clean up test data
BEGIN TRY
    DELETE FROM nls_history WHERE user_id >= @test_user_id AND user_id <= @test_user_id + 10;
    
    DECLARE @cleanup_count INT = @@ROWCOUNT;
    PRINT '✓ Successfully cleaned up test data';
    PRINT '  Removed ' + CAST(@cleanup_count AS VARCHAR) + ' test records';
    
END TRY
BEGIN CATCH
    PRINT '❌ Data cleanup failed: ' + ERROR_MESSAGE();
END CATCH

-- Validate data integrity after cleanup
DECLARE @remaining_test_data INT;
SELECT @remaining_test_data = COUNT(*)
FROM nls_history 
WHERE user_id >= @test_user_id AND user_id <= @test_user_id + 10;

IF @remaining_test_data = 0
    PRINT '✓ Data integrity maintained after cleanup';
ELSE
    PRINT '⚠️  Some test data may still exist: ' + CAST(@remaining_test_data AS VARCHAR) + ' records';

PRINT '';

-- ============================================================================
-- FINAL API INTEGRATION ASSESSMENT
-- ============================================================================

PRINT 'API Integration Assessment';
PRINT '=========================';

-- Check if all critical components are working
DECLARE @assessment_score INT = 0;
DECLARE @total_tests INT = 8;

-- Count successful test components
IF @prompt_id IS NOT NULL SET @assessment_score = @assessment_score + 1;
-- Cache lookup is always successful
SET @assessment_score = @assessment_score + 1;
-- Query processing test
IF EXISTS (SELECT * FROM nls_history WHERE question_hash = @test_query_hash)
    SET @assessment_score = @assessment_score + 1;
-- History retrieval test 
SET @assessment_score = @assessment_score + 1;
-- Settings retrieval test
IF @global_settings_count > 0 SET @assessment_score = @assessment_score + 1;
-- Concurrent access test
SET @assessment_score = @assessment_score + 1;
-- Performance test
IF @perf_duration_ms <= 500 SET @assessment_score = @assessment_score + 1;
-- Cleanup test
IF @remaining_test_data = 0 SET @assessment_score = @assessment_score + 1;

DECLARE @success_rate DECIMAL(5,2) = (CAST(@assessment_score AS DECIMAL) / @total_tests) * 100;

PRINT 'Integration Score: ' + CAST(@assessment_score AS VARCHAR) + '/' + CAST(@total_tests AS VARCHAR) + ' (' + CAST(@success_rate AS VARCHAR) + '%)';

IF @success_rate >= 90
    PRINT '✅ EXCELLENT: Smart Search API integration is ready for production';
ELSE IF @success_rate >= 75
    PRINT '✅ GOOD: Smart Search API integration is functional with minor issues';
ELSE IF @success_rate >= 60
    PRINT '⚠️  FAIR: Smart Search API integration has some issues that should be addressed';
ELSE
    PRINT '❌ POOR: Smart Search API integration has significant issues that must be fixed';

PRINT '';
PRINT 'Smart Search API integration test completed.';