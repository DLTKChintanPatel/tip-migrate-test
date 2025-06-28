-- ============================================================================
-- NLS CRUD Operations Test Script
-- ============================================================================
-- This script tests all basic CRUD operations on the NLS tables to ensure
-- they work correctly with real data scenarios. It validates entity lifecycle,
-- constraints, and business logic rules.
-- ============================================================================

PRINT 'Starting NLS CRUD Operations Test...'
PRINT '===================================='

-- ============================================================================
-- 1. NLS_PROMPTS CRUD TESTS
-- ============================================================================

PRINT '1. Testing nls_prompts CRUD operations...'

-- Test 1: Insert new prompt
DECLARE @NewPromptId BIGINT

BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('IP', 'Test prompt for IP module with comprehensive instructions...', 1, 999)
    
    SET @NewPromptId = SCOPE_IDENTITY()
    PRINT '   ✓ INSERT: New IP prompt created with ID ' + CAST(@NewPromptId AS VARCHAR(10))
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to insert prompt - ' + ERROR_MESSAGE()
END CATCH

-- Test 2: Read prompt
BEGIN TRY
    DECLARE @ReadPromptText NVARCHAR(MAX)
    DECLARE @ReadModuleType VARCHAR(10)
    
    SELECT @ReadPromptText = prompt_text, @ReadModuleType = module_type
    FROM nls_prompts
    WHERE prompt_id = @NewPromptId
    
    IF @ReadModuleType = 'IP' AND LEN(@ReadPromptText) > 0
        PRINT '   ✓ SELECT: Prompt data retrieved successfully'
    ELSE
        PRINT '   ✗ ERROR: Failed to read prompt data correctly'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to read prompt - ' + ERROR_MESSAGE()
END CATCH

-- Test 3: Update prompt
BEGIN TRY
    UPDATE nls_prompts 
    SET prompt_text = 'Updated test prompt for IP module...',
        modified_by = 999,
        modified_at = GETDATE()
    WHERE prompt_id = @NewPromptId
    
    IF @@ROWCOUNT = 1
        PRINT '   ✓ UPDATE: Prompt updated successfully'
    ELSE
        PRINT '   ✗ ERROR: Update affected wrong number of rows'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to update prompt - ' + ERROR_MESSAGE()
END CATCH

-- Test 4: Test module type constraint
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('INVALID', 'This should fail due to constraint', 1, 999)
    
    PRINT '   ✗ ERROR: Module type constraint not enforced'
    DELETE FROM nls_prompts WHERE module_type = 'INVALID'  -- Cleanup if somehow inserted
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547  -- Check constraint violation
        PRINT '   ✓ CONSTRAINT: Module type validation working correctly'
    ELSE
        PRINT '   ✗ ERROR: Unexpected constraint error - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 2. NLS_HISTORY CRUD TESTS
-- ============================================================================

PRINT '2. Testing nls_history CRUD operations...'

-- Test 1: Insert history record
DECLARE @NewHistoryId BIGINT
DECLARE @TestQuestionHash VARCHAR(64)

BEGIN TRY
    -- Generate a test hash
    SET @TestQuestionHash = 'testhash123456789abcdef123456789abcdef123456789abcdef123456789abcd'
    
    INSERT INTO nls_history (
        user_id, module_type, question, question_hash, 
        query_params, ai_model, prompt_tokens, completion_tokens, cost
    )
    VALUES (
        999, 'NC', 'Show me all high priority NCs created last week',
        @TestQuestionHash,
        '{"ncPriority": "HIGH", "nc_date_creat": {"operator": ">=", "value": "LAST_WEEK"}}',
        'gpt-35-turbo', 150, 75, 0.0030
    )
    
    SET @NewHistoryId = SCOPE_IDENTITY()
    PRINT '   ✓ INSERT: History record created with ID ' + CAST(@NewHistoryId AS VARCHAR(10))
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to insert history - ' + ERROR_MESSAGE()
END CATCH

-- Test 2: Read history with JSON parsing
BEGIN TRY
    DECLARE @ReadQuestion NVARCHAR(MAX)
    DECLARE @ReadQueryParams NVARCHAR(MAX)
    DECLARE @ReadCost DECIMAL(10,4)
    
    SELECT @ReadQuestion = question, @ReadQueryParams = query_params, @ReadCost = cost
    FROM nls_history
    WHERE history_id = @NewHistoryId
    
    IF LEN(@ReadQuestion) > 0 AND @ReadQueryParams IS NOT NULL AND @ReadCost > 0
        PRINT '   ✓ SELECT: History data retrieved with JSON and cost tracking'
    ELSE
        PRINT '   ✗ ERROR: Failed to read history data correctly'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to read history - ' + ERROR_MESSAGE()
END CATCH

-- Test 3: Test question hash lookup (caching simulation)
BEGIN TRY
    DECLARE @CachedHistoryId BIGINT
    
    SELECT @CachedHistoryId = history_id
    FROM nls_history
    WHERE question_hash = @TestQuestionHash
    AND user_id = 999
    AND module_type = 'NC'
    
    IF @CachedHistoryId = @NewHistoryId
        PRINT '   ✓ CACHING: Question hash lookup working correctly'
    ELSE
        PRINT '   ✗ ERROR: Question hash lookup failed'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test caching - ' + ERROR_MESSAGE()
END CATCH

-- Test 4: Update history with cost calculation
BEGIN TRY
    UPDATE nls_history 
    SET completion_tokens = 100,
        cost = 0.0040
    WHERE history_id = @NewHistoryId
    
    IF @@ROWCOUNT = 1
        PRINT '   ✓ UPDATE: History cost updated successfully'
    ELSE
        PRINT '   ✗ ERROR: History update failed'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to update history - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 3. NLS_SETTINGS CRUD TESTS
-- ============================================================================

PRINT '3. Testing nls_settings CRUD operations...'

-- Test 1: Insert global setting
DECLARE @GlobalSettingId BIGINT

BEGIN TRY
    INSERT INTO nls_settings (name, value, description, modified_by)
    VALUES ('test.global.setting', '42', 'Test global setting', 999)
    
    SET @GlobalSettingId = SCOPE_IDENTITY()
    PRINT '   ✓ INSERT: Global setting created with ID ' + CAST(@GlobalSettingId AS VARCHAR(10))
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to insert global setting - ' + ERROR_MESSAGE()
END CATCH

-- Test 2: Insert module-specific setting
DECLARE @ModuleSettingId BIGINT

BEGIN TRY
    INSERT INTO nls_settings (name, value, module_type, description, modified_by)
    VALUES ('test.module.setting', '100', 'NC', 'Test NC-specific setting', 999)
    
    SET @ModuleSettingId = SCOPE_IDENTITY()
    PRINT '   ✓ INSERT: Module-specific setting created with ID ' + CAST(@ModuleSettingId AS VARCHAR(10))
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to insert module setting - ' + ERROR_MESSAGE()
END CATCH

-- Test 3: Test hierarchical setting lookup
BEGIN TRY
    -- This simulates the repository findSetting logic
    DECLARE @EffectiveValue NVARCHAR(MAX)
    
    -- Look for NC-specific setting first, then global
    SELECT TOP 1 @EffectiveValue = value
    FROM nls_settings
    WHERE name = 'test.module.setting'
    AND (module_type = 'NC' OR module_type IS NULL)
    ORDER BY module_type NULLS LAST
    
    IF @EffectiveValue = '100'
        PRINT '   ✓ HIERARCHY: Module-specific setting takes precedence'
    ELSE
        PRINT '   ✗ ERROR: Hierarchical lookup failed'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test hierarchy - ' + ERROR_MESSAGE()
END CATCH

-- Test 4: Test unique constraint
BEGIN TRY
    INSERT INTO nls_settings (name, value, module_type, description, modified_by)
    VALUES ('test.module.setting', '200', 'NC', 'Duplicate setting - should fail', 999)
    
    PRINT '   ✗ ERROR: Unique constraint not enforced'
    DELETE FROM nls_settings WHERE name = 'test.module.setting' AND value = '200'  -- Cleanup
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 2627  -- Unique constraint violation
        PRINT '   ✓ CONSTRAINT: Unique constraint working correctly'
    ELSE
        PRINT '   ✗ ERROR: Unexpected constraint error - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 4. ADVANCED RELATIONSHIP TESTS
-- ============================================================================

PRINT '4. Testing advanced relationships and scenarios...'

-- Test 1: Multiple history entries for same user/module
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, log_date)
    VALUES 
        (999, 'NC', 'Find NCs assigned to me', 'hash_assigned_to_me_123456789012345678901234567890123456789012', GETDATE()),
        (999, 'NC', 'Show open NCs', 'hash_open_ncs_123456789012345678901234567890123456789012345678', GETDATE()),
        (999, 'IP', 'Display IP records', 'hash_ip_records_123456789012345678901234567890123456789012345678', GETDATE())
    
    DECLARE @UserHistoryCount INT
    SELECT @UserHistoryCount = COUNT(*)
    FROM nls_history
    WHERE user_id = 999
    
    IF @UserHistoryCount >= 4  -- Including the one from earlier tests
        PRINT '   ✓ RELATIONSHIPS: Multiple history entries per user working'
    ELSE
        PRINT '   ✗ ERROR: User history tracking failed'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test relationships - ' + ERROR_MESSAGE()
END CATCH

-- Test 2: Settings hierarchy with module override
BEGIN TRY
    -- Insert global setting
    INSERT INTO nls_settings (name, value, description, modified_by)
    VALUES ('ai.temperature', '0.7', 'Global AI temperature', 999)
    
    -- Insert module override
    INSERT INTO nls_settings (name, value, module_type, description, modified_by)
    VALUES ('ai.temperature', '0.5', 'IP', 'IP-specific AI temperature', 999)
    
    -- Test global lookup
    DECLARE @GlobalTemp NVARCHAR(MAX)
    SELECT @GlobalTemp = value
    FROM nls_settings
    WHERE name = 'ai.temperature' AND module_type IS NULL
    
    -- Test module-specific lookup
    DECLARE @ModuleTemp NVARCHAR(MAX)
    SELECT @ModuleTemp = value
    FROM nls_settings
    WHERE name = 'ai.temperature' AND module_type = 'IP'
    
    IF @GlobalTemp = '0.7' AND @ModuleTemp = '0.5'
        PRINT '   ✓ HIERARCHY: Global and module-specific settings coexist correctly'
    ELSE
        PRINT '   ✗ ERROR: Settings hierarchy not working'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test settings hierarchy - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 5. PERFORMANCE AND INDEXING TESTS
-- ============================================================================

PRINT '5. Testing performance-critical operations...'

-- Test 1: Question hash lookup performance
BEGIN TRY
    DECLARE @PerfStartTime DATETIME2 = GETDATE()
    
    -- Perform indexed lookup
    SELECT COUNT(*)
    FROM nls_history
    WHERE question_hash = @TestQuestionHash
    
    DECLARE @PerfEndTime DATETIME2 = GETDATE()
    DECLARE @PerfDuration INT = DATEDIFF(millisecond, @PerfStartTime, @PerfEndTime)
    
    IF @PerfDuration < 50
        PRINT '   ✓ PERFORMANCE: Question hash index performing well (' + CAST(@PerfDuration AS VARCHAR(10)) + 'ms)'
    ELSE
        PRINT '   ✗ WARNING: Question hash lookup may be slow (' + CAST(@PerfDuration AS VARCHAR(10)) + 'ms)'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test performance - ' + ERROR_MESSAGE()
END CATCH

-- Test 2: User history lookup performance
BEGIN TRY
    SET @PerfStartTime = GETDATE()
    
    -- Perform user history lookup
    SELECT TOP 10 *
    FROM nls_history
    WHERE user_id = 999 AND module_type = 'NC'
    ORDER BY log_date DESC
    
    SET @PerfEndTime = GETDATE()
    SET @PerfDuration = DATEDIFF(millisecond, @PerfStartTime, @PerfEndTime)
    
    IF @PerfDuration < 100
        PRINT '   ✓ PERFORMANCE: User history index performing well (' + CAST(@PerfDuration AS VARCHAR(10)) + 'ms)'
    ELSE
        PRINT '   ✗ WARNING: User history lookup may be slow (' + CAST(@PerfDuration AS VARCHAR(10)) + 'ms)'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to test user history performance - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 6. DATA CLEANUP
-- ============================================================================

PRINT '6. Cleaning up test data...'

BEGIN TRY
    -- Clean up test history records
    DELETE FROM nls_history WHERE user_id = 999
    
    -- Clean up test prompt
    DELETE FROM nls_prompts WHERE prompt_id = @NewPromptId
    
    -- Clean up test settings
    DELETE FROM nls_settings WHERE modified_by = 999
    
    PRINT '   ✓ CLEANUP: Test data removed successfully'
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: Failed to cleanup test data - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 7. FINAL VALIDATION
-- ============================================================================

PRINT '7. Final validation...'

-- Verify default data is still intact
DECLARE @DefaultDataIntact BIT = 1

-- Check NC prompt still exists
IF NOT EXISTS (SELECT 1 FROM nls_prompts WHERE module_type = 'NC' AND is_active = 1)
    SET @DefaultDataIntact = 0

-- Check global settings still exist
IF NOT EXISTS (SELECT 1 FROM nls_settings WHERE name = 'ai.max_tokens' AND module_type IS NULL)
    SET @DefaultDataIntact = 0

IF @DefaultDataIntact = 1
    PRINT '   ✓ VALIDATION: Default data preserved after testing'
ELSE
    PRINT '   ✗ ERROR: Default data was corrupted during testing'

-- ============================================================================
-- 8. SUMMARY
-- ============================================================================

PRINT ''
PRINT '=================================='
PRINT 'NLS CRUD Operations Test Complete'
PRINT '=================================='

-- Display current record counts
SELECT 
    'SUMMARY' as test_type,
    (SELECT COUNT(*) FROM nls_prompts) as prompt_count,
    (SELECT COUNT(*) FROM nls_history) as history_count,
    (SELECT COUNT(*) FROM nls_settings) as settings_count

PRINT 'CRUD operations testing completed.'
PRINT 'Review the output above for any errors or warnings.'