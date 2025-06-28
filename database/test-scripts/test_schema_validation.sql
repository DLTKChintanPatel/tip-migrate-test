-- ============================================================================
-- NLS Database Schema Validation Test Script
-- ============================================================================
-- This script validates that the NLS database schema was created correctly
-- and that all tables, constraints, indexes, and default data are in place.
-- Run this script after executing the migration script to verify success.
-- ============================================================================

PRINT 'Starting NLS Database Schema Validation Tests...'
PRINT '=================================================='

-- ============================================================================
-- 1. TABLE EXISTENCE VALIDATION
-- ============================================================================

PRINT '1. Validating table existence...'

DECLARE @TableCount INT = 0

-- Check if all three tables exist
SELECT @TableCount = COUNT(*)
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')

IF @TableCount = 3
    PRINT '   ✓ All NLS tables exist (nls_prompts, nls_history, nls_settings)'
ELSE
    PRINT '   ✗ ERROR: Missing NLS tables. Expected 3, found ' + CAST(@TableCount AS VARCHAR(10))

-- ============================================================================
-- 2. COLUMN STRUCTURE VALIDATION
-- ============================================================================

PRINT '2. Validating column structures...'

-- Validate nls_prompts columns
DECLARE @PromptColumnCount INT = 0
SELECT @PromptColumnCount = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'nls_prompts'
AND COLUMN_NAME IN ('prompt_id', 'module_type', 'prompt_text', 'is_active', 'created_at', 'created_by', 'modified_at', 'modified_by')

IF @PromptColumnCount = 8
    PRINT '   ✓ nls_prompts table has correct column structure'
ELSE
    PRINT '   ✗ ERROR: nls_prompts table missing columns. Expected 8, found ' + CAST(@PromptColumnCount AS VARCHAR(10))

-- Validate nls_history columns
DECLARE @HistoryColumnCount INT = 0
SELECT @HistoryColumnCount = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'nls_history'
AND COLUMN_NAME IN ('history_id', 'user_id', 'module_type', 'question', 'question_hash', 'query_params', 'log_date', 'ai_model', 'prompt_tokens', 'completion_tokens', 'cost')

IF @HistoryColumnCount = 11
    PRINT '   ✓ nls_history table has correct column structure'
ELSE
    PRINT '   ✗ ERROR: nls_history table missing columns. Expected 11, found ' + CAST(@HistoryColumnCount AS VARCHAR(10))

-- Validate nls_settings columns
DECLARE @SettingsColumnCount INT = 0
SELECT @SettingsColumnCount = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'nls_settings'
AND COLUMN_NAME IN ('setting_id', 'name', 'value', 'module_type', 'description', 'modified_at', 'modified_by')

IF @SettingsColumnCount = 7
    PRINT '   ✓ nls_settings table has correct column structure'
ELSE
    PRINT '   ✗ ERROR: nls_settings table missing columns. Expected 7, found ' + CAST(@SettingsColumnCount AS VARCHAR(10))

-- ============================================================================
-- 3. PRIMARY KEY VALIDATION
-- ============================================================================

PRINT '3. Validating primary keys...'

-- Check primary keys exist
DECLARE @PKCount INT = 0
SELECT @PKCount = COUNT(*)
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc
JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE kcu ON tc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME
WHERE tc.CONSTRAINT_TYPE = 'PRIMARY KEY'
AND tc.TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
AND kcu.COLUMN_NAME IN ('prompt_id', 'history_id', 'setting_id')

IF @PKCount = 3
    PRINT '   ✓ All primary keys are correctly defined'
ELSE
    PRINT '   ✗ ERROR: Missing primary keys. Expected 3, found ' + CAST(@PKCount AS VARCHAR(10))

-- ============================================================================
-- 4. CHECK CONSTRAINT VALIDATION
-- ============================================================================

PRINT '4. Validating check constraints...'

-- Check for module type constraints
DECLARE @CheckConstraintCount INT = 0
SELECT @CheckConstraintCount = COUNT(*)
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS
WHERE CONSTRAINT_NAME LIKE '%module_type%'

IF @CheckConstraintCount >= 2
    PRINT '   ✓ Module type check constraints are in place'
ELSE
    PRINT '   ✗ ERROR: Missing module type check constraints'

-- ============================================================================
-- 5. UNIQUE CONSTRAINT VALIDATION
-- ============================================================================

PRINT '5. Validating unique constraints...'

-- Check for unique constraint on nls_settings
DECLARE @UniqueConstraintCount INT = 0
SELECT @UniqueConstraintCount = COUNT(*)
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
WHERE CONSTRAINT_TYPE = 'UNIQUE'
AND TABLE_NAME = 'nls_settings'

IF @UniqueConstraintCount >= 1
    PRINT '   ✓ Unique constraint on nls_settings is in place'
ELSE
    PRINT '   ✗ ERROR: Missing unique constraint on nls_settings'

-- ============================================================================
-- 6. INDEX VALIDATION
-- ============================================================================

PRINT '6. Validating indexes...'

-- Check for NLS-specific indexes
DECLARE @IndexCount INT = 0
SELECT @IndexCount = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
AND i.name LIKE 'idx_nls_%'

IF @IndexCount >= 5
    PRINT '   ✓ Performance indexes are in place (' + CAST(@IndexCount AS VARCHAR(10)) + ' found)'
ELSE
    PRINT '   ✗ WARNING: Some performance indexes may be missing. Expected at least 5, found ' + CAST(@IndexCount AS VARCHAR(10))

-- ============================================================================
-- 7. DEFAULT DATA VALIDATION
-- ============================================================================

PRINT '7. Validating default data...'

-- Check for default NC prompt
DECLARE @DefaultPromptCount INT = 0
SELECT @DefaultPromptCount = COUNT(*)
FROM nls_prompts
WHERE module_type = 'NC' AND is_active = 1

IF @DefaultPromptCount = 1
    PRINT '   ✓ Default NC prompt is installed'
ELSE IF @DefaultPromptCount = 0
    PRINT '   ✗ ERROR: Default NC prompt is missing'
ELSE
    PRINT '   ✗ ERROR: Multiple active NC prompts found (' + CAST(@DefaultPromptCount AS VARCHAR(10)) + ')'

-- Check for default settings
DECLARE @DefaultSettingCount INT = 0
SELECT @DefaultSettingCount = COUNT(*)
FROM nls_settings
WHERE module_type IS NULL

IF @DefaultSettingCount >= 8
    PRINT '   ✓ Default global settings are installed (' + CAST(@DefaultSettingCount AS VARCHAR(10)) + ' settings)'
ELSE
    PRINT '   ✗ ERROR: Missing default settings. Expected at least 8, found ' + CAST(@DefaultSettingCount AS VARCHAR(10))

-- ============================================================================
-- 8. DATA TYPE VALIDATION
-- ============================================================================

PRINT '8. Validating data types...'

-- Check critical data types
DECLARE @CorrectDataTypes INT = 0

SELECT @CorrectDataTypes = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE (
    -- IDENTITY columns
    (TABLE_NAME = 'nls_prompts' AND COLUMN_NAME = 'prompt_id' AND DATA_TYPE = 'bigint') OR
    (TABLE_NAME = 'nls_history' AND COLUMN_NAME = 'history_id' AND DATA_TYPE = 'bigint') OR
    (TABLE_NAME = 'nls_settings' AND COLUMN_NAME = 'setting_id' AND DATA_TYPE = 'bigint') OR
    
    -- NVARCHAR(MAX) columns
    (TABLE_NAME = 'nls_prompts' AND COLUMN_NAME = 'prompt_text' AND DATA_TYPE = 'nvarchar') OR
    (TABLE_NAME = 'nls_history' AND COLUMN_NAME = 'question' AND DATA_TYPE = 'nvarchar') OR
    (TABLE_NAME = 'nls_history' AND COLUMN_NAME = 'query_params' AND DATA_TYPE = 'nvarchar') OR
    (TABLE_NAME = 'nls_settings' AND COLUMN_NAME = 'value' AND DATA_TYPE = 'nvarchar') OR
    
    -- DATETIME2 columns
    (TABLE_NAME = 'nls_prompts' AND COLUMN_NAME = 'created_at' AND DATA_TYPE = 'datetime2') OR
    (TABLE_NAME = 'nls_history' AND COLUMN_NAME = 'log_date' AND DATA_TYPE = 'datetime2') OR
    (TABLE_NAME = 'nls_settings' AND COLUMN_NAME = 'modified_at' AND DATA_TYPE = 'datetime2')
)

IF @CorrectDataTypes >= 10
    PRINT '   ✓ Critical data types are correct'
ELSE
    PRINT '   ✗ WARNING: Some data types may be incorrect. Expected at least 10 matches, found ' + CAST(@CorrectDataTypes AS VARCHAR(10))

-- ============================================================================
-- 9. SAMPLE CRUD OPERATIONS
-- ============================================================================

PRINT '9. Testing basic CRUD operations...'

BEGIN TRY
    -- Test INSERT into nls_settings
    INSERT INTO nls_settings (name, value, description, modified_by)
    VALUES ('test.setting', 'test_value', 'Test setting for validation', 1)
    
    DECLARE @TestSettingId BIGINT = SCOPE_IDENTITY()
    PRINT '   ✓ INSERT operation successful'
    
    -- Test SELECT
    DECLARE @TestValue NVARCHAR(MAX)
    SELECT @TestValue = value FROM nls_settings WHERE setting_id = @TestSettingId
    
    IF @TestValue = 'test_value'
        PRINT '   ✓ SELECT operation successful'
    ELSE
        PRINT '   ✗ ERROR: SELECT operation failed'
    
    -- Test UPDATE
    UPDATE nls_settings 
    SET value = 'updated_test_value', modified_at = GETDATE()
    WHERE setting_id = @TestSettingId
    
    SELECT @TestValue = value FROM nls_settings WHERE setting_id = @TestSettingId
    IF @TestValue = 'updated_test_value'
        PRINT '   ✓ UPDATE operation successful'
    ELSE
        PRINT '   ✗ ERROR: UPDATE operation failed'
    
    -- Test DELETE
    DELETE FROM nls_settings WHERE setting_id = @TestSettingId
    
    IF @@ROWCOUNT = 1
        PRINT '   ✓ DELETE operation successful'
    ELSE
        PRINT '   ✗ ERROR: DELETE operation failed'
        
END TRY
BEGIN CATCH
    PRINT '   ✗ ERROR: CRUD operations failed - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 10. CONSTRAINT VALIDATION TESTS
-- ============================================================================

PRINT '10. Testing constraint validation...'

BEGIN TRY
    -- Test module type constraint
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_by)
    VALUES ('INVALID_MODULE', 'Test prompt', 1, 1)
    
    PRINT '   ✗ ERROR: Module type constraint not working (invalid module accepted)'
    DELETE FROM nls_prompts WHERE module_type = 'INVALID_MODULE'
    
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547  -- Check constraint violation
        PRINT '   ✓ Module type constraint is working correctly'
    ELSE
        PRINT '   ✗ ERROR: Unexpected error testing constraints - ' + ERROR_MESSAGE()
END CATCH

-- ============================================================================
-- 11. PERFORMANCE TEST
-- ============================================================================

PRINT '11. Testing index performance...'

-- Test question hash lookup performance
DECLARE @StartTime DATETIME2 = GETDATE()

-- Insert test data
INSERT INTO nls_history (user_id, module_type, question, question_hash, log_date)
VALUES (1, 'NC', 'Test question for performance', 'test_hash_123456789', GETDATE())

-- Test indexed lookup
SELECT * FROM nls_history WHERE question_hash = 'test_hash_123456789'

DECLARE @EndTime DATETIME2 = GETDATE()
DECLARE @Duration INT = DATEDIFF(millisecond, @StartTime, @EndTime)

IF @Duration < 100
    PRINT '   ✓ Index performance test passed (' + CAST(@Duration AS VARCHAR(10)) + 'ms)'
ELSE
    PRINT '   ✗ WARNING: Index performance may be suboptimal (' + CAST(@Duration AS VARCHAR(10)) + 'ms)'

-- Clean up test data
DELETE FROM nls_history WHERE question_hash = 'test_hash_123456789'

-- ============================================================================
-- 12. FINAL SUMMARY
-- ============================================================================

PRINT ''
PRINT '============================================'
PRINT 'NLS Database Schema Validation Complete'
PRINT '============================================'

-- Get overall statistics
SELECT 
    'nls_prompts' as table_name,
    COUNT(*) as record_count,
    OBJECT_NAME(OBJECT_ID('nls_prompts')) as object_exists
FROM nls_prompts

UNION ALL

SELECT 
    'nls_history' as table_name,
    COUNT(*) as record_count,
    OBJECT_NAME(OBJECT_ID('nls_history')) as object_exists
FROM nls_history

UNION ALL

SELECT 
    'nls_settings' as table_name,
    COUNT(*) as record_count,
    OBJECT_NAME(OBJECT_ID('nls_settings')) as object_exists
FROM nls_settings

PRINT 'Schema validation tests completed.'
PRINT 'Review the output above for any errors or warnings.'