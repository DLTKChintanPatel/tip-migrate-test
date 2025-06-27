-- =============================================================================
-- NLS CRUD Operations Test Script
-- Purpose: Tests all CRUD operations on NLS tables
-- Author: Agent 7 - Configuration & Testing Agent
-- Date: 2025-06-27
-- =============================================================================

PRINT '=============================================================================';
PRINT 'NLS CRUD Operations Test Suite';
PRINT 'Testing Create, Read, Update, Delete operations on all NLS tables';
PRINT '=============================================================================';

DECLARE @test_passed INT = 0;
DECLARE @test_failed INT = 0;
DECLARE @test_name NVARCHAR(200);

-- =============================================================================
-- 1. TEST NLS_PROMPTS CRUD OPERATIONS
-- =============================================================================

PRINT '';
PRINT '1. Testing nls_prompts CRUD operations...';

-- Test INSERT operation
SET @test_name = 'nls_prompts INSERT operation';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('IP', 'Test IP system prompt for CRUD testing', 1, 999);
    
    DECLARE @inserted_prompt_id BIGINT;
    SELECT @inserted_prompt_id = SCOPE_IDENTITY();
    
    IF @inserted_prompt_id IS NOT NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - No ID returned';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test SELECT operation
SET @test_name = 'nls_prompts SELECT operation';
BEGIN TRY
    DECLARE @selected_prompt_count INT;
    SELECT @selected_prompt_count = COUNT(*)
    FROM nls_prompts 
    WHERE module_type = 'IP' AND created_by = 999;
    
    IF @selected_prompt_count = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected 1 record, found ' + CAST(@selected_prompt_count AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test UPDATE operation
SET @test_name = 'nls_prompts UPDATE operation';
BEGIN TRY
    UPDATE nls_prompts 
    SET prompt_text = 'Updated test IP system prompt for CRUD testing',
        modified_at = GETDATE(),
        modified_by = 999
    WHERE module_type = 'IP' AND created_by = 999;
    
    DECLARE @updated_rows INT = @@ROWCOUNT;
    
    IF @updated_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to update 1 record, updated ' + CAST(@updated_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test DELETE operation
SET @test_name = 'nls_prompts DELETE operation';
BEGIN TRY
    DELETE FROM nls_prompts 
    WHERE module_type = 'IP' AND created_by = 999;
    
    DECLARE @deleted_rows INT = @@ROWCOUNT;
    
    IF @deleted_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to delete 1 record, deleted ' + CAST(@deleted_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 2. TEST NLS_HISTORY CRUD OPERATIONS
-- =============================================================================

PRINT '';
PRINT '2. Testing nls_history CRUD operations...';

-- Test INSERT operation
SET @test_name = 'nls_history INSERT operation';
BEGIN TRY
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, query_params,
        ai_model, prompt_tokens, completion_tokens, cost
    )
    VALUES (
        999, 'NC', 'Test natural language query for CRUD testing', 
        'abcd1234567890abcd1234567890abcd1234567890abcd1234567890abcd1234',
        '{"ncStatus": "NEW"}', 'gpt-35-turbo', 50, 25, 0.0012
    );
    
    DECLARE @inserted_history_id BIGINT;
    SELECT @inserted_history_id = SCOPE_IDENTITY();
    
    IF @inserted_history_id IS NOT NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - No ID returned';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test SELECT operation
SET @test_name = 'nls_history SELECT operation';
BEGIN TRY
    DECLARE @selected_history_count INT;
    SELECT @selected_history_count = COUNT(*)
    FROM nls_history 
    WHERE user_id = 999 AND module_type = 'NC' AND question LIKE '%CRUD testing%';
    
    IF @selected_history_count = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected 1 record, found ' + CAST(@selected_history_count AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test UPDATE operation
SET @test_name = 'nls_history UPDATE operation';
BEGIN TRY
    UPDATE nls_history 
    SET query_params = '{"ncStatus": "NEW", "ncPriority": "HIGH"}',
        cost = 0.0015
    WHERE user_id = 999 AND module_type = 'NC' AND question LIKE '%CRUD testing%';
    
    SET @updated_rows = @@ROWCOUNT;
    
    IF @updated_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to update 1 record, updated ' + CAST(@updated_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test DELETE operation
SET @test_name = 'nls_history DELETE operation';
BEGIN TRY
    DELETE FROM nls_history 
    WHERE user_id = 999 AND module_type = 'NC' AND question LIKE '%CRUD testing%';
    
    SET @deleted_rows = @@ROWCOUNT;
    
    IF @deleted_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to delete 1 record, deleted ' + CAST(@deleted_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 3. TEST NLS_SETTINGS CRUD OPERATIONS
-- =============================================================================

PRINT '';
PRINT '3. Testing nls_settings CRUD operations...';

-- Test INSERT operation
SET @test_name = 'nls_settings INSERT operation';
BEGIN TRY
    INSERT INTO nls_settings (name, value, module_type, description, modified_by)
    VALUES ('test.crud_setting', 'test_value', 'NC', 'Test setting for CRUD operations', 999);
    
    DECLARE @inserted_setting_id BIGINT;
    SELECT @inserted_setting_id = SCOPE_IDENTITY();
    
    IF @inserted_setting_id IS NOT NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - No ID returned';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test SELECT operation
SET @test_name = 'nls_settings SELECT operation';
BEGIN TRY
    DECLARE @selected_setting_count INT;
    SELECT @selected_setting_count = COUNT(*)
    FROM nls_settings 
    WHERE name = 'test.crud_setting' AND modified_by = 999;
    
    IF @selected_setting_count = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected 1 record, found ' + CAST(@selected_setting_count AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test UPDATE operation
SET @test_name = 'nls_settings UPDATE operation';
BEGIN TRY
    UPDATE nls_settings 
    SET value = 'updated_test_value',
        description = 'Updated test setting for CRUD operations',
        modified_at = GETDATE()
    WHERE name = 'test.crud_setting' AND modified_by = 999;
    
    SET @updated_rows = @@ROWCOUNT;
    
    IF @updated_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to update 1 record, updated ' + CAST(@updated_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test DELETE operation
SET @test_name = 'nls_settings DELETE operation';
BEGIN TRY
    DELETE FROM nls_settings 
    WHERE name = 'test.crud_setting' AND modified_by = 999;
    
    SET @deleted_rows = @@ROWCOUNT;
    
    IF @deleted_rows = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name;
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Expected to delete 1 record, deleted ' + CAST(@deleted_rows AS VARCHAR);
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 4. TEST CONSTRAINT VALIDATIONS
-- =============================================================================

PRINT '';
PRINT '4. Testing constraint validations...';

-- Test invalid module type constraint
SET @test_name = 'Invalid module type constraint validation';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('INVALID', 'Test prompt with invalid module type', 1, 999);
    
    PRINT '✗ FAIL: ' + @test_name + ' - Invalid module type was accepted';
    SET @test_failed = @test_failed + 1;
    
    -- Clean up if it somehow got inserted
    DELETE FROM nls_prompts WHERE module_type = 'INVALID';
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' - Check constraint properly rejected invalid module type';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Unexpected error: ' + ERROR_MESSAGE();
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test empty prompt text constraint
SET @test_name = 'Empty prompt text constraint validation';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('NC', '', 1, 999);
    
    PRINT '✗ FAIL: ' + @test_name + ' - Empty prompt text was accepted';
    SET @test_failed = @test_failed + 1;
    
    -- Clean up if it somehow got inserted
    DELETE FROM nls_prompts WHERE prompt_text = '' AND created_by = 999;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' - Check constraint properly rejected empty prompt text';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Unexpected error: ' + ERROR_MESSAGE();
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test negative cost constraint
SET @test_name = 'Negative cost constraint validation';
BEGIN TRY
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, query_params, cost
    )
    VALUES (
        999, 'NC', 'Test query', 
        'abcd1234567890abcd1234567890abcd1234567890abcd1234567890abcd1234',
        '{}', -0.01
    );
    
    PRINT '✗ FAIL: ' + @test_name + ' - Negative cost was accepted';
    SET @test_failed = @test_failed + 1;
    
    -- Clean up if it somehow got inserted
    DELETE FROM nls_history WHERE cost < 0 AND user_id = 999;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' - Check constraint properly rejected negative cost';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Unexpected error: ' + ERROR_MESSAGE();
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- =============================================================================
-- 5. TEST INDEX PERFORMANCE
-- =============================================================================

PRINT '';
PRINT '5. Testing index performance...';

-- Test query performance with user_id index
SET @test_name = 'nls_history user index performance';
BEGIN TRY
    -- Insert test data for performance testing
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, query_params
    )
    VALUES 
        (1001, 'NC', 'Performance test query 1', 'hash1' + REPLICATE('0', 59), '{}'),
        (1002, 'NC', 'Performance test query 2', 'hash2' + REPLICATE('0', 59), '{}'),
        (1003, 'NC', 'Performance test query 3', 'hash3' + REPLICATE('0', 59), '{}');
    
    -- Test index usage
    DECLARE @start_time DATETIME2 = GETDATE();
    DECLARE @test_count INT;
    
    SELECT @test_count = COUNT(*)
    FROM nls_history 
    WHERE user_id = 1001;
    
    DECLARE @end_time DATETIME2 = GETDATE();
    DECLARE @duration_ms INT = DATEDIFF(MILLISECOND, @start_time, @end_time);
    
    IF @test_count = 1 AND @duration_ms < 100  -- Should be very fast with index
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' - Query completed in ' + CAST(@duration_ms AS VARCHAR) + 'ms';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' - Query took ' + CAST(@duration_ms AS VARCHAR) + 'ms or returned incorrect count';
        SET @test_failed = @test_failed + 1;
    END
    
    -- Clean up test data
    DELETE FROM nls_history WHERE user_id IN (1001, 1002, 1003);
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' - Error: ' + ERROR_MESSAGE();
    SET @test_failed = @test_failed + 1;
    
    -- Clean up test data in case of error
    DELETE FROM nls_history WHERE user_id IN (1001, 1002, 1003);
END CATCH

-- =============================================================================
-- 6. TEST SUMMARY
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
    PRINT 'All database operations are working correctly.';
    PRINT 'Constraints are properly enforcing data integrity.';
    PRINT 'Indexes are providing expected performance.';
END
ELSE
BEGIN
    PRINT '';
    PRINT '⚠️  SOME CRUD TESTS FAILED!';
    PRINT 'Please review the failed tests above and check:';
    PRINT '- Database schema integrity';
    PRINT '- Constraint definitions';
    PRINT '- Index creation';
    PRINT '- Permission settings';
END

PRINT '';
PRINT 'CRUD testing completed at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

-- Return exit code for automation
IF @test_failed > 0
    THROW 50002, 'CRUD operations testing failed', 1;