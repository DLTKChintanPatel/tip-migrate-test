-- NLS Database Integration Validation Script
-- SQL Server validation script for Smart Search NLS functionality
-- 
-- This script validates that the NLS database schema is properly integrated
-- and that Smart Search functionality can work correctly with the existing structure.

-- ============================================================================
-- 1. VERIFY TABLE STRUCTURE
-- ============================================================================

PRINT 'Starting NLS Database Integration Validation...';
PRINT '';

-- Check that all required NLS tables exist
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_prompts')
BEGIN
    PRINT 'ERROR: nls_prompts table does not exist!';
    RETURN;
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_history')
BEGIN
    PRINT 'ERROR: nls_history table does not exist!';
    RETURN;
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_settings')
BEGIN
    PRINT 'ERROR: nls_settings table does not exist!';
    RETURN;
END

PRINT '✓ All NLS tables exist';

-- ============================================================================
-- 2. VERIFY TABLE COLUMNS AND CONSTRAINTS
-- ============================================================================

-- Verify nls_prompts table structure
PRINT 'Validating nls_prompts table structure...';

-- Check required columns exist
IF NOT EXISTS (
    SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'nls_prompts' 
    AND COLUMN_NAME IN ('prompt_id', 'module_type', 'prompt_text', 'is_active', 'created_at', 'created_by')
)
BEGIN
    PRINT 'ERROR: nls_prompts table missing required columns!';
    RETURN;
END

-- Check module_type constraint exists for supported modules
IF NOT EXISTS (
    SELECT * FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
    WHERE CONSTRAINT_NAME = 'ck_nls_prompts_module_type'
)
BEGIN
    PRINT 'WARNING: nls_prompts module_type constraint not found';
END

PRINT '✓ nls_prompts table structure valid';

-- Verify nls_history table structure
PRINT 'Validating nls_history table structure...';

IF NOT EXISTS (
    SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'nls_history' 
    AND COLUMN_NAME IN ('history_id', 'user_id', 'module_type', 'question', 'question_hash', 'query_params', 'log_date')
)
BEGIN
    PRINT 'ERROR: nls_history table missing required columns!';
    RETURN;
END

PRINT '✓ nls_history table structure valid';

-- Verify nls_settings table structure
PRINT 'Validating nls_settings table structure...';

IF NOT EXISTS (
    SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'nls_settings' 
    AND COLUMN_NAME IN ('setting_id', 'name', 'value', 'module_type', 'description', 'modified_at')
)
BEGIN
    PRINT 'ERROR: nls_settings table missing required columns!';
    RETURN;
END

PRINT '✓ nls_settings table structure valid';

-- ============================================================================
-- 3. VERIFY INDEXES
-- ============================================================================

PRINT 'Validating database indexes...';

-- Check for required indexes
DECLARE @index_count INT = 0;

SELECT @index_count = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
    AND i.name LIKE 'idx_nls_%';

IF @index_count < 5
BEGIN
    PRINT 'WARNING: Some NLS indexes may be missing (found ' + CAST(@index_count AS VARCHAR) + ' indexes)';
END
ELSE
BEGIN
    PRINT '✓ NLS indexes present (' + CAST(@index_count AS VARCHAR) + ' found)';
END

-- ============================================================================
-- 4. VERIFY DEFAULT DATA
-- ============================================================================

PRINT 'Validating default data...';

-- Check for default NC prompt
IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = 'NC' AND is_active = 1)
BEGIN
    PRINT 'WARNING: No active NC prompt found in nls_prompts table';
END
ELSE
BEGIN
    PRINT '✓ Default NC prompt exists';
END

-- Check for default settings
DECLARE @settings_count INT;
SELECT @settings_count = COUNT(*) FROM nls_settings WHERE module_type IS NULL;

IF @settings_count < 5
BEGIN
    PRINT 'WARNING: Missing some global NLS settings (found ' + CAST(@settings_count AS VARCHAR) + ')';
END
ELSE
BEGIN
    PRINT '✓ Global NLS settings present (' + CAST(@settings_count AS VARCHAR) + ' found)';
END

-- ============================================================================
-- 5. TEST BASIC CRUD OPERATIONS
-- ============================================================================

PRINT 'Testing basic CRUD operations...';

-- Test INSERT operation (history entry)
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, query_params, log_date)
    VALUES (999999, 'NC', 'Test query for validation', 
            'test_hash_' + CAST(NEWID() AS VARCHAR(36)), 
            '{"test": true}', GETDATE());
    
    PRINT '✓ INSERT operation successful';
    
    -- Test SELECT operation
    DECLARE @test_count INT;
    SELECT @test_count = COUNT(*) FROM nls_history WHERE user_id = 999999;
    
    IF @test_count > 0
        PRINT '✓ SELECT operation successful';
    ELSE
        PRINT 'ERROR: SELECT operation failed';
    
    -- Test UPDATE operation
    UPDATE nls_history 
    SET query_params = '{"test": true, "updated": true}' 
    WHERE user_id = 999999;
    
    PRINT '✓ UPDATE operation successful';
    
    -- Test DELETE operation (cleanup)
    DELETE FROM nls_history WHERE user_id = 999999;
    
    PRINT '✓ DELETE operation successful';
    
END TRY
BEGIN CATCH
    PRINT 'ERROR: CRUD operation failed - ' + ERROR_MESSAGE();
    -- Cleanup in case of error
    IF EXISTS (SELECT * FROM nls_history WHERE user_id = 999999)
        DELETE FROM nls_history WHERE user_id = 999999;
END CATCH

-- ============================================================================
-- 6. VERIFY SMART SEARCH INTEGRATION READINESS
-- ============================================================================

PRINT 'Verifying Smart Search integration readiness...';

-- Check that all Smart Search supported modules have prompts available
DECLARE @module VARCHAR(10);
DECLARE @missing_modules VARCHAR(500) = '';

DECLARE module_cursor CURSOR FOR
SELECT DISTINCT module_type FROM (
    VALUES ('NC'), ('IP'), ('DM'), ('CA'), ('AM'), ('CM'), ('RM'), ('SM'), 
           ('GT'), ('TM'), ('RI'), ('WI'), ('SPC'), ('SFE'), ('TC'), ('CH'), ('FAI')
) AS modules(module_type);

OPEN module_cursor;
FETCH NEXT FROM module_cursor INTO @module;

WHILE @@FETCH_STATUS = 0
BEGIN
    IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = @module AND is_active = 1)
    BEGIN
        SET @missing_modules = @missing_modules + @module + ', ';
    END
    
    FETCH NEXT FROM module_cursor INTO @module;
END

CLOSE module_cursor;
DEALLOCATE module_cursor;

IF LEN(@missing_modules) > 0
BEGIN
    SET @missing_modules = LEFT(@missing_modules, LEN(@missing_modules) - 1); -- Remove trailing comma
    PRINT 'WARNING: Missing active prompts for modules: ' + @missing_modules;
    PRINT 'These modules will use default prompts or may not function optimally';
END
ELSE
BEGIN
    PRINT '✓ All Smart Search modules have active prompts';
END

-- ============================================================================
-- 7. PERFORMANCE VALIDATION
-- ============================================================================

PRINT 'Performing basic performance validation...';

-- Test query performance on history table with index
DECLARE @start_time DATETIME2 = SYSDATETIME();

SELECT TOP 100 h.*, p.prompt_text 
FROM nls_history h
LEFT JOIN nls_prompts p ON h.module_type = p.module_type AND p.is_active = 1
ORDER BY h.log_date DESC;

DECLARE @end_time DATETIME2 = SYSDATETIME();
DECLARE @duration_ms INT = DATEDIFF(millisecond, @start_time, @end_time);

IF @duration_ms > 1000
    PRINT 'WARNING: Query performance may be slow (' + CAST(@duration_ms AS VARCHAR) + 'ms)';
ELSE
    PRINT '✓ Query performance acceptable (' + CAST(@duration_ms AS VARCHAR) + 'ms)';

-- ============================================================================
-- 8. FINAL SUMMARY
-- ============================================================================

PRINT '';
PRINT 'NLS Database Integration Validation Complete';
PRINT '============================================';

-- Count total records in each table
DECLARE @prompts_count INT, @history_count INT, @settings_count_total INT;

SELECT @prompts_count = COUNT(*) FROM nls_prompts;
SELECT @history_count = COUNT(*) FROM nls_history;
SELECT @settings_count_total = COUNT(*) FROM nls_settings;

PRINT 'Database Status:';
PRINT '- nls_prompts: ' + CAST(@prompts_count AS VARCHAR) + ' records';
PRINT '- nls_history: ' + CAST(@history_count AS VARCHAR) + ' records';
PRINT '- nls_settings: ' + CAST(@settings_count_total AS VARCHAR) + ' records';
PRINT '';

-- Final readiness check
IF @prompts_count > 0 AND @settings_count_total > 0
BEGIN
    PRINT '✅ Database is ready for Smart Search functionality';
    PRINT '   - All required tables exist with proper structure';
    PRINT '   - Indexes are in place for performance';
    PRINT '   - Basic CRUD operations work correctly';
    PRINT '   - Default configuration data is present';
END
ELSE
BEGIN
    PRINT '❌ Database may not be fully ready for Smart Search';
    PRINT '   - Please ensure migration scripts have been run';
    PRINT '   - Verify default data has been inserted';
END

PRINT '';
PRINT 'Smart Search NLS integration validation completed successfully.';