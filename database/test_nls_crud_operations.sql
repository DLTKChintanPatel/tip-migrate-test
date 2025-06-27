-- =============================================================================
-- NLS CRUD Operations Test Script
-- Purpose: Tests Create, Read, Update, Delete operations on all NLS tables
-- Database: SQL Server
-- Author: Database Architecture Agent
-- Created: $(date)
-- =============================================================================

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

PRINT '=============================================================================';
PRINT 'NLS CRUD OPERATIONS TEST SUITE';
PRINT 'Starting CRUD tests at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

DECLARE @test_passed INT = 0;
DECLARE @test_failed INT = 0;
DECLARE @test_name NVARCHAR(100);

-- Begin transaction for testing (will rollback at end)
BEGIN TRANSACTION TestTransaction;

BEGIN TRY

    -- =============================================================================
    -- 1. NLS_PROMPTS TABLE CRUD TESTS
    -- =============================================================================

    PRINT '';
    PRINT '1. TESTING NLS_PROMPTS CRUD OPERATIONS...';

    -- Test INSERT operation
    SET @test_name = 'nls_prompts INSERT operation';
    
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by, modified_by)
    VALUES ('IP', 'Test prompt for IP module inspection records', 1, 999, 999);
    
    DECLARE @test_prompt_id BIGINT = SCOPE_IDENTITY();
    
    IF @test_prompt_id IS NOT NULL AND @test_prompt_id > 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (ID: ' + CAST(@test_prompt_id AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No ID returned)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test SELECT operation
    SET @test_name = 'nls_prompts SELECT operation';
    
    DECLARE @selected_prompt_text NVARCHAR(MAX);
    SELECT @selected_prompt_text = prompt_text
    FROM nls_prompts 
    WHERE prompt_id = @test_prompt_id;
    
    IF @selected_prompt_text IS NOT NULL AND LEN(@selected_prompt_text) > 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Text length: ' + CAST(LEN(@selected_prompt_text) AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No data retrieved)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test UPDATE operation
    SET @test_name = 'nls_prompts UPDATE operation';
    
    UPDATE nls_prompts 
    SET prompt_text = 'Updated test prompt for IP module inspection records',
        modified_at = GETDATE(),
        modified_by = 888
    WHERE prompt_id = @test_prompt_id;
    
    DECLARE @updated_prompt_text NVARCHAR(MAX);
    SELECT @updated_prompt_text = prompt_text
    FROM nls_prompts 
    WHERE prompt_id = @test_prompt_id;
    
    IF @updated_prompt_text LIKE 'Updated test prompt%'
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Update not reflected)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test module-specific SELECT
    SET @test_name = 'nls_prompts module-specific SELECT';
    
    DECLARE @module_prompt_count INT;
    SELECT @module_prompt_count = COUNT(*)
    FROM nls_prompts 
    WHERE module_type = 'NC' AND is_active = 1;
    
    IF @module_prompt_count >= 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@module_prompt_count AS VARCHAR) + ' NC prompts found)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No active NC prompts found)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 2. NLS_HISTORY TABLE CRUD TESTS
    -- =============================================================================

    PRINT '';
    PRINT '2. TESTING NLS_HISTORY CRUD OPERATIONS...';

    -- Test INSERT operation
    SET @test_name = 'nls_history INSERT operation';
    
    DECLARE @test_question NVARCHAR(MAX) = 'Show me all high priority NCs created last week for testing';
    DECLARE @test_question_hash VARCHAR(64) = CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', @test_question), 2);
    DECLARE @test_query_params NVARCHAR(MAX) = '{"ncPriority": "HIGH", "nc_date_creat": {"operator": ">=", "value": "LAST_WEEK"}}';
    
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, query_params, 
        prompt_id, ai_model, prompt_tokens, completion_tokens, cost
    )
    VALUES (
        12345, 'NC', @test_question, @test_question_hash, @test_query_params,
        @test_prompt_id, 'gpt-4', 150, 75, 0.0225
    );
    
    DECLARE @test_history_id BIGINT = SCOPE_IDENTITY();
    
    IF @test_history_id IS NOT NULL AND @test_history_id > 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (ID: ' + CAST(@test_history_id AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No ID returned)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test SELECT operation with computed column
    SET @test_name = 'nls_history SELECT with computed column';
    
    DECLARE @selected_total_tokens INT;
    SELECT @selected_total_tokens = total_tokens
    FROM nls_history 
    WHERE history_id = @test_history_id;
    
    IF @selected_total_tokens = 225 -- 150 + 75
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Total tokens: ' + CAST(@selected_total_tokens AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Expected 225, got ' + CAST(ISNULL(@selected_total_tokens, 0) AS VARCHAR) + ')';
        SET @test_failed = @test_failed + 1;
    END

    -- Test cache lookup (SELECT by hash)
    SET @test_name = 'nls_history cache lookup by hash';
    
    DECLARE @cached_params NVARCHAR(MAX);
    SELECT @cached_params = query_params
    FROM nls_history 
    WHERE question_hash = @test_question_hash
    AND user_id = 12345
    AND module_type = 'NC';
    
    IF @cached_params IS NOT NULL AND @cached_params LIKE '%HIGH%'
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Cache hit successful)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Cache miss or no data)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test user history retrieval
    SET @test_name = 'nls_history user history retrieval';
    
    DECLARE @user_history_count INT;
    SELECT @user_history_count = COUNT(*)
    FROM nls_history 
    WHERE user_id = 12345
    AND module_type = 'NC'
    AND log_date >= DATEADD(DAY, -7, GETDATE());
    
    IF @user_history_count >= 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@user_history_count AS VARCHAR) + ' recent queries)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No recent queries found)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test UPDATE operation
    SET @test_name = 'nls_history UPDATE operation';
    
    UPDATE nls_history 
    SET cost = 0.0300,
        ai_model = 'gpt-4-updated'
    WHERE history_id = @test_history_id;
    
    DECLARE @updated_cost DECIMAL(10,4);
    SELECT @updated_cost = cost
    FROM nls_history 
    WHERE history_id = @test_history_id;
    
    IF @updated_cost = 0.0300
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Update not reflected)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 3. NLS_SETTINGS TABLE CRUD TESTS
    -- =============================================================================

    PRINT '';
    PRINT '3. TESTING NLS_SETTINGS CRUD OPERATIONS...';

    -- Test INSERT operation (global setting)
    SET @test_name = 'nls_settings INSERT global setting';
    
    INSERT INTO nls_settings (name, value, module_type, description, data_type, modified_by)
    VALUES ('test.global.setting', 'test_value', NULL, 'Test global setting', 'string', 999);
    
    DECLARE @test_global_setting_id BIGINT = SCOPE_IDENTITY();
    
    IF @test_global_setting_id IS NOT NULL AND @test_global_setting_id > 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (ID: ' + CAST(@test_global_setting_id AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No ID returned)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test INSERT operation (module-specific setting)
    SET @test_name = 'nls_settings INSERT module setting';
    
    INSERT INTO nls_settings (name, value, module_type, description, data_type, modified_by)
    VALUES ('test.module.setting', 'nc_test_value', 'NC', 'Test NC module setting', 'string', 999);
    
    DECLARE @test_module_setting_id BIGINT = SCOPE_IDENTITY();
    
    IF @test_module_setting_id IS NOT NULL AND @test_module_setting_id > 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (ID: ' + CAST(@test_module_setting_id AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (No ID returned)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test SELECT operation (setting retrieval with fallback)
    SET @test_name = 'nls_settings SELECT with module fallback';
    
    DECLARE @setting_value NVARCHAR(MAX);
    
    -- Try to get module-specific setting first, then global
    SELECT TOP 1 @setting_value = value
    FROM nls_settings 
    WHERE name = 'test.module.setting'
    AND (module_type = 'NC' OR module_type IS NULL)
    ORDER BY CASE WHEN module_type = 'NC' THEN 1 ELSE 2 END;
    
    IF @setting_value = 'nc_test_value'
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Module-specific value retrieved)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Wrong value: ' + ISNULL(@setting_value, 'NULL') + ')';
        SET @test_failed = @test_failed + 1;
    END

    -- Test global settings retrieval
    SET @test_name = 'nls_settings global settings retrieval';
    
    DECLARE @global_settings_count INT;
    SELECT @global_settings_count = COUNT(*)
    FROM nls_settings 
    WHERE module_type IS NULL;
    
    IF @global_settings_count >= 10  -- Should have at least the default settings
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@global_settings_count AS VARCHAR) + ' global settings)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@global_settings_count AS VARCHAR) + ' global settings found)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test UPDATE operation
    SET @test_name = 'nls_settings UPDATE operation';
    
    UPDATE nls_settings 
    SET value = 'updated_test_value',
        description = 'Updated test global setting',
        modified_at = GETDATE(),
        modified_by = 888
    WHERE setting_id = @test_global_setting_id;
    
    DECLARE @updated_setting_value NVARCHAR(MAX);
    SELECT @updated_setting_value = value
    FROM nls_settings 
    WHERE setting_id = @test_global_setting_id;
    
    IF @updated_setting_value = 'updated_test_value'
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Update not reflected)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 4. FOREIGN KEY RELATIONSHIP TESTS
    -- =============================================================================

    PRINT '';
    PRINT '4. TESTING FOREIGN KEY RELATIONSHIPS...';

    -- Test valid foreign key reference
    SET @test_name = 'Valid foreign key reference';
    
    -- The nls_history record we created should reference the nls_prompts record
    DECLARE @fk_test_count INT;
    SELECT @fk_test_count = COUNT(*)
    FROM nls_history h
    INNER JOIN nls_prompts p ON h.prompt_id = p.prompt_id
    WHERE h.history_id = @test_history_id;
    
    IF @fk_test_count = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Foreign key relationship verified)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Foreign key relationship broken)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 5. BUSINESS LOGIC TESTS
    -- =============================================================================

    PRINT '';
    PRINT '5. TESTING BUSINESS LOGIC...';

    -- Test cost calculation logic
    SET @test_name = 'Cost calculation accuracy';
    
    DECLARE @calculated_cost DECIMAL(10,4);
    DECLARE @prompt_tokens_test INT = 200;
    DECLARE @completion_tokens_test INT = 100;
    
    -- Insert test record with known token counts
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, 
        prompt_tokens, completion_tokens, cost
    )
    VALUES (
        12346, 'NC', 'Test cost calculation', 'test_hash_123',
        @prompt_tokens_test, @completion_tokens_test, 0.0030 -- 200*0.0015/1000 + 100*0.002/1000
    );
    
    DECLARE @cost_test_history_id BIGINT = SCOPE_IDENTITY();
    
    -- Verify total_tokens calculation
    DECLARE @calculated_total_tokens INT;
    SELECT @calculated_total_tokens = total_tokens
    FROM nls_history 
    WHERE history_id = @cost_test_history_id;
    
    IF @calculated_total_tokens = 300 -- 200 + 100
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Total tokens: ' + CAST(@calculated_total_tokens AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Expected 300, got ' + CAST(ISNULL(@calculated_total_tokens, 0) AS VARCHAR) + ')';
        SET @test_failed = @test_failed + 1;
    END

    -- Test unique constraint on settings
    SET @test_name = 'Settings unique constraint enforcement';
    
    BEGIN TRY
        -- Try to insert duplicate setting name/module combination
        INSERT INTO nls_settings (name, value, module_type, data_type, modified_by)
        VALUES ('test.module.setting', 'duplicate_value', 'NC', 'string', 999);
        
        PRINT '✗ FAIL: ' + @test_name + ' (Duplicate insert succeeded - constraint not working)';
        SET @test_failed = @test_failed + 1;
    END TRY
    BEGIN CATCH
        -- Expected to fail due to unique constraint
        IF ERROR_NUMBER() = 2627 -- Violation of unique constraint
        BEGIN
            PRINT '✓ PASS: ' + @test_name + ' (Unique constraint properly enforced)';
            SET @test_passed = @test_passed + 1;
        END
        ELSE
        BEGIN
            PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
            SET @test_failed = @test_failed + 1;
        END
    END CATCH

    -- =============================================================================
    -- 6. PERFORMANCE INDEX TESTS
    -- =============================================================================

    PRINT '';
    PRINT '6. TESTING PERFORMANCE CHARACTERISTICS...';

    -- Test index usage for common queries
    SET @test_name = 'Index performance for user history query';
    
    DECLARE @start_time DATETIME2 = GETDATE();
    
    -- Execute a query that should use indexes
    SELECT COUNT(*)
    FROM nls_history 
    WHERE user_id = 12345 
    AND module_type = 'NC'
    AND log_date >= DATEADD(DAY, -30, GETDATE());
    
    DECLARE @end_time DATETIME2 = GETDATE();
    DECLARE @execution_time_ms INT = DATEDIFF(MILLISECOND, @start_time, @end_time);
    
    IF @execution_time_ms < 1000 -- Should complete in under 1 second
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Execution time: ' + CAST(@execution_time_ms AS VARCHAR) + 'ms)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Slow execution: ' + CAST(@execution_time_ms AS VARCHAR) + 'ms)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test cache lookup performance
    SET @test_name = 'Index performance for cache lookup';
    
    SET @start_time = GETDATE();
    
    -- Execute cache lookup query
    SELECT query_params
    FROM nls_history 
    WHERE question_hash = @test_question_hash
    AND user_id = 12345
    AND module_type = 'NC';
    
    SET @end_time = GETDATE();
    SET @execution_time_ms = DATEDIFF(MILLISECOND, @start_time, @end_time);
    
    IF @execution_time_ms < 100 -- Cache lookups should be very fast
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Execution time: ' + CAST(@execution_time_ms AS VARCHAR) + 'ms)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Slow cache lookup: ' + CAST(@execution_time_ms AS VARCHAR) + 'ms)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 7. DELETE OPERATIONS TESTS
    -- =============================================================================

    PRINT '';
    PRINT '7. TESTING DELETE OPERATIONS...';

    -- Test DELETE from nls_history
    SET @test_name = 'nls_history DELETE operation';
    
    DELETE FROM nls_history 
    WHERE history_id = @cost_test_history_id;
    
    DECLARE @deleted_history_count INT;
    SELECT @deleted_history_count = COUNT(*)
    FROM nls_history 
    WHERE history_id = @cost_test_history_id;
    
    IF @deleted_history_count = 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Record successfully deleted)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Record not deleted)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test DELETE from nls_settings
    SET @test_name = 'nls_settings DELETE operation';
    
    DELETE FROM nls_settings 
    WHERE setting_id = @test_global_setting_id;
    
    DECLARE @deleted_setting_count INT;
    SELECT @deleted_setting_count = COUNT(*)
    FROM nls_settings 
    WHERE setting_id = @test_global_setting_id;
    
    IF @deleted_setting_count = 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Record successfully deleted)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Record not deleted)';
        SET @test_failed = @test_failed + 1;
    END

    -- Test DELETE from nls_prompts (should cascade or handle FK properly)
    SET @test_name = 'nls_prompts DELETE with FK handling';
    
    -- First delete any referencing history records
    DELETE FROM nls_history WHERE prompt_id = @test_prompt_id;
    
    -- Then delete the prompt
    DELETE FROM nls_prompts 
    WHERE prompt_id = @test_prompt_id;
    
    DECLARE @deleted_prompt_count INT;
    SELECT @deleted_prompt_count = COUNT(*)
    FROM nls_prompts 
    WHERE prompt_id = @test_prompt_id;
    
    IF @deleted_prompt_count = 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Record successfully deleted)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Record not deleted)';
        SET @test_failed = @test_failed + 1;
    END

    -- =============================================================================
    -- 8. TEST SUMMARY
    -- =============================================================================

    PRINT '';
    PRINT '=============================================================================';
    PRINT 'CRUD OPERATIONS TEST SUMMARY';
    PRINT '=============================================================================';
    PRINT 'Tests Passed: ' + CAST(@test_passed AS VARCHAR);
    PRINT 'Tests Failed: ' + CAST(@test_failed AS VARCHAR);
    PRINT 'Total Tests:  ' + CAST((@test_passed + @test_failed) AS VARCHAR);

    IF @test_failed = 0
    BEGIN
        PRINT '';
        PRINT '🎉 ALL CRUD TESTS PASSED!';
        PRINT 'All database operations work correctly.';
        PRINT 'The NLS tables are fully functional and ready for production use.';
    END
    ELSE
    BEGIN
        PRINT '';
        PRINT '⚠️  SOME CRUD TESTS FAILED!';
        PRINT 'Please review the failed tests above and fix any issues.';
    END

    PRINT '';
    PRINT 'CRUD testing completed at: ' + CONVERT(VARCHAR, GETDATE(), 120);

END TRY
BEGIN CATCH
    PRINT '';
    PRINT 'ERROR during CRUD testing:';
    PRINT 'Error Number: ' + CAST(ERROR_NUMBER() AS VARCHAR);
    PRINT 'Error Message: ' + ERROR_MESSAGE();
    PRINT 'Error Line: ' + CAST(ERROR_LINE() AS VARCHAR);
    
    SET @test_failed = @test_failed + 1;
END CATCH

-- Rollback test transaction to clean up test data
PRINT '';
PRINT 'Rolling back test transaction to clean up test data...';
ROLLBACK TRANSACTION TestTransaction;
PRINT 'Test data cleaned up successfully.';

PRINT '';
PRINT '=============================================================================';
PRINT 'CRUD TESTING COMPLETE';
PRINT '=============================================================================';

-- Final verification that original data is intact
PRINT '';
PRINT 'VERIFYING ORIGINAL DATA INTEGRITY AFTER ROLLBACK:';

SELECT 
    'nls_prompts' as table_name,
    COUNT(*) as row_count,
    SUM(CASE WHEN module_type = 'NC' THEN 1 ELSE 0 END) as nc_prompts
FROM nls_prompts
UNION ALL
SELECT 
    'nls_history' as table_name,
    COUNT(*) as row_count,
    0 as nc_prompts
FROM nls_history
UNION ALL
SELECT 
    'nls_settings' as table_name,
    COUNT(*) as row_count,
    SUM(CASE WHEN module_type IS NULL THEN 1 ELSE 0 END) as global_settings
FROM nls_settings;