-- =============================================================================
-- NLS Database Schema Validation Script
-- Purpose: Validates that all NLS database objects were created correctly
-- Author: Agent 7 - Configuration & Testing Agent
-- Date: 2025-06-27
-- =============================================================================

PRINT '=============================================================================';
PRINT 'NLS Database Schema Validation';
PRINT '=============================================================================';

-- Variables for validation results
DECLARE @errors INT = 0;
DECLARE @warnings INT = 0;

-- =============================================================================
-- 1. TABLE STRUCTURE VALIDATION
-- =============================================================================

PRINT '';
PRINT '1. Validating table structures...';

-- Check if all required tables exist
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_prompts')
BEGIN
    PRINT '❌ ERROR: nls_prompts table does not exist';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_prompts table exists';

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_history')
BEGIN
    PRINT '❌ ERROR: nls_history table does not exist';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_history table exists';

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_settings')
BEGIN
    PRINT '❌ ERROR: nls_settings table does not exist';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_settings table exists';

-- =============================================================================
-- 2. COLUMN VALIDATION
-- =============================================================================

PRINT '';
PRINT '2. Validating table columns...';

-- Check nls_prompts columns
DECLARE @expected_columns_prompts TABLE (column_name VARCHAR(50), data_type VARCHAR(50), is_nullable BIT);
INSERT INTO @expected_columns_prompts VALUES 
    ('prompt_id', 'bigint', 0),
    ('module_type', 'varchar', 0),
    ('prompt_text', 'nvarchar', 0),
    ('is_active', 'bit', 0),
    ('created_at', 'datetime2', 0),
    ('created_by', 'bigint', 1),
    ('modified_at', 'datetime2', 1),
    ('modified_by', 'bigint', 1);

DECLARE @missing_columns INT;
SELECT @missing_columns = COUNT(*)
FROM @expected_columns_prompts e
LEFT JOIN INFORMATION_SCHEMA.COLUMNS c ON e.column_name = c.COLUMN_NAME 
    AND c.TABLE_NAME = 'nls_prompts'
    AND LOWER(e.data_type) = LOWER(c.DATA_TYPE)
WHERE c.COLUMN_NAME IS NULL;

IF @missing_columns > 0
BEGIN
    PRINT '❌ ERROR: nls_prompts table has ' + CAST(@missing_columns AS VARCHAR) + ' missing or incorrect columns';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_prompts table columns are correct';

-- Check nls_history columns
DECLARE @expected_columns_history TABLE (column_name VARCHAR(50), data_type VARCHAR(50), is_nullable BIT);
INSERT INTO @expected_columns_history VALUES 
    ('history_id', 'bigint', 0),
    ('user_id', 'bigint', 0),
    ('module_type', 'varchar', 0),
    ('question', 'nvarchar', 0),
    ('question_hash', 'varchar', 0),
    ('query_params', 'nvarchar', 1),
    ('log_date', 'datetime2', 0),
    ('ai_model', 'varchar', 1),
    ('prompt_tokens', 'int', 1),
    ('completion_tokens', 'int', 1),
    ('cost', 'decimal', 1);

SELECT @missing_columns = COUNT(*)
FROM @expected_columns_history e
LEFT JOIN INFORMATION_SCHEMA.COLUMNS c ON e.column_name = c.COLUMN_NAME 
    AND c.TABLE_NAME = 'nls_history'
    AND LOWER(e.data_type) = LOWER(c.DATA_TYPE)
WHERE c.COLUMN_NAME IS NULL;

IF @missing_columns > 0
BEGIN
    PRINT '❌ ERROR: nls_history table has ' + CAST(@missing_columns AS VARCHAR) + ' missing or incorrect columns';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_history table columns are correct';

-- Check nls_settings columns
DECLARE @expected_columns_settings TABLE (column_name VARCHAR(50), data_type VARCHAR(50), is_nullable BIT);
INSERT INTO @expected_columns_settings VALUES 
    ('setting_id', 'bigint', 0),
    ('name', 'varchar', 0),
    ('value', 'nvarchar', 0),
    ('module_type', 'varchar', 1),
    ('description', 'nvarchar', 1),
    ('modified_at', 'datetime2', 0),
    ('modified_by', 'bigint', 1);

SELECT @missing_columns = COUNT(*)
FROM @expected_columns_settings e
LEFT JOIN INFORMATION_SCHEMA.COLUMNS c ON e.column_name = c.COLUMN_NAME 
    AND c.TABLE_NAME = 'nls_settings'
    AND LOWER(e.data_type) = LOWER(c.DATA_TYPE)
WHERE c.COLUMN_NAME IS NULL;

IF @missing_columns > 0
BEGIN
    PRINT '❌ ERROR: nls_settings table has ' + CAST(@missing_columns AS VARCHAR) + ' missing or incorrect columns';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_settings table columns are correct';

-- =============================================================================
-- 3. PRIMARY KEY VALIDATION
-- =============================================================================

PRINT '';
PRINT '3. Validating primary keys...';

-- Check primary keys exist
IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
    WHERE TABLE_NAME = 'nls_prompts' AND CONSTRAINT_TYPE = 'PRIMARY KEY'
)
BEGIN
    PRINT '❌ ERROR: nls_prompts primary key missing';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_prompts primary key exists';

IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
    WHERE TABLE_NAME = 'nls_history' AND CONSTRAINT_TYPE = 'PRIMARY KEY'
)
BEGIN
    PRINT '❌ ERROR: nls_history primary key missing';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_history primary key exists';

IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
    WHERE TABLE_NAME = 'nls_settings' AND CONSTRAINT_TYPE = 'PRIMARY KEY'
)
BEGIN
    PRINT '❌ ERROR: nls_settings primary key missing';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ nls_settings primary key exists';

-- =============================================================================
-- 4. INDEX VALIDATION
-- =============================================================================

PRINT '';
PRINT '4. Validating indexes...';

-- Check expected indexes exist
DECLARE @expected_indexes TABLE (table_name VARCHAR(50), index_name VARCHAR(100));
INSERT INTO @expected_indexes VALUES 
    ('nls_prompts', 'IX_nls_prompts_module_active'),
    ('nls_history', 'IX_nls_history_user_module'),
    ('nls_history', 'IX_nls_history_hash'),
    ('nls_history', 'IX_nls_history_date'),
    ('nls_history', 'IX_nls_history_cost_analytics'),
    ('nls_settings', 'IX_nls_settings_name'),
    ('nls_settings', 'IX_nls_settings_module');

DECLARE @missing_indexes INT;
SELECT @missing_indexes = COUNT(*)
FROM @expected_indexes e
LEFT JOIN sys.indexes i ON i.name = e.index_name
LEFT JOIN sys.tables t ON i.object_id = t.object_id AND t.name = e.table_name
WHERE i.name IS NULL;

IF @missing_indexes > 0
BEGIN
    PRINT '❌ ERROR: ' + CAST(@missing_indexes AS VARCHAR) + ' expected indexes are missing';
    SET @errors = @errors + 1;
    
    -- Show which indexes are missing
    SELECT 'Missing index: ' + e.table_name + '.' + e.index_name AS missing_index
    FROM @expected_indexes e
    LEFT JOIN sys.indexes i ON i.name = e.index_name
    LEFT JOIN sys.tables t ON i.object_id = t.object_id AND t.name = e.table_name
    WHERE i.name IS NULL;
END
ELSE
    PRINT '✓ All expected indexes exist';

-- =============================================================================
-- 5. CONSTRAINT VALIDATION
-- =============================================================================

PRINT '';
PRINT '5. Validating constraints...';

-- Check for check constraints
DECLARE @constraint_count INT;
SELECT @constraint_count = COUNT(*)
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
WHERE CONSTRAINT_NAME LIKE 'CK_nls_%';

IF @constraint_count < 8  -- Expecting at least 8 check constraints
BEGIN
    PRINT '⚠️ WARNING: Expected at least 8 check constraints, found ' + CAST(@constraint_count AS VARCHAR);
    SET @warnings = @warnings + 1;
END
ELSE
    PRINT '✓ Check constraints exist (' + CAST(@constraint_count AS VARCHAR) + ' found)';

-- Check for unique constraints
DECLARE @unique_constraint_count INT;
SELECT @unique_constraint_count = COUNT(*)
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
WHERE CONSTRAINT_TYPE = 'UNIQUE' AND CONSTRAINT_NAME LIKE '%nls_%';

IF @unique_constraint_count < 1
BEGIN
    PRINT '❌ ERROR: Expected unique constraints are missing';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ Unique constraints exist (' + CAST(@unique_constraint_count AS VARCHAR) + ' found)';

-- =============================================================================
-- 6. DATA VALIDATION
-- =============================================================================

PRINT '';
PRINT '6. Validating default data...';

-- Check if default NC prompt exists
DECLARE @nc_prompt_count INT;
SELECT @nc_prompt_count = COUNT(*) FROM nls_prompts WHERE module_type = 'NC' AND is_active = 1;

IF @nc_prompt_count < 1
BEGIN
    PRINT '❌ ERROR: Default NC prompt is missing';
    SET @errors = @errors + 1;
END
ELSE
    PRINT '✓ Default NC prompt exists';

-- Check if default settings exist
DECLARE @global_settings_count INT;
SELECT @global_settings_count = COUNT(*) FROM nls_settings WHERE module_type IS NULL;

IF @global_settings_count < 10
BEGIN
    PRINT '⚠️ WARNING: Expected at least 10 global settings, found ' + CAST(@global_settings_count AS VARCHAR);
    SET @warnings = @warnings + 1;
END
ELSE
    PRINT '✓ Global settings exist (' + CAST(@global_settings_count AS VARCHAR) + ' found)';

-- Check if NC-specific settings exist
DECLARE @nc_settings_count INT;
SELECT @nc_settings_count = COUNT(*) FROM nls_settings WHERE module_type = 'NC';

IF @nc_settings_count < 5
BEGIN
    PRINT '⚠️ WARNING: Expected at least 5 NC-specific settings, found ' + CAST(@nc_settings_count AS VARCHAR);
    SET @warnings = @warnings + 1;
END
ELSE
    PRINT '✓ NC-specific settings exist (' + CAST(@nc_settings_count AS VARCHAR) + ' found)';

-- =============================================================================
-- 7. PERFORMANCE VALIDATION
-- =============================================================================

PRINT '';
PRINT '7. Validating performance characteristics...';

-- Check statistics exist
IF EXISTS (SELECT 1 FROM sys.stats WHERE object_id = OBJECT_ID('nls_prompts'))
    PRINT '✓ nls_prompts statistics exist';
ELSE
BEGIN
    PRINT '⚠️ WARNING: nls_prompts statistics missing';
    SET @warnings = @warnings + 1;
END

IF EXISTS (SELECT 1 FROM sys.stats WHERE object_id = OBJECT_ID('nls_history'))
    PRINT '✓ nls_history statistics exist';
ELSE
BEGIN
    PRINT '⚠️ WARNING: nls_history statistics missing';
    SET @warnings = @warnings + 1;
END

IF EXISTS (SELECT 1 FROM sys.stats WHERE object_id = OBJECT_ID('nls_settings'))
    PRINT '✓ nls_settings statistics exist';
ELSE
BEGIN
    PRINT '⚠️ WARNING: nls_settings statistics missing';
    SET @warnings = @warnings + 1;
END

-- =============================================================================
-- 8. SECURITY VALIDATION
-- =============================================================================

PRINT '';
PRINT '8. Validating security configuration...';

-- Check for proper data types and lengths
IF EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'nls_history' 
    AND COLUMN_NAME = 'question_hash' 
    AND CHARACTER_MAXIMUM_LENGTH = 64
)
    PRINT '✓ question_hash field properly sized for SHA-256';
ELSE
BEGIN
    PRINT '❌ ERROR: question_hash field not properly sized';
    SET @errors = @errors + 1;
END

-- Check module type constraints
DECLARE @valid_module_check INT;
SELECT @valid_module_check = COUNT(*)
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
WHERE CONSTRAINT_NAME LIKE 'CK_nls_%module_type%'
AND CHECK_CLAUSE LIKE '%NC%';

IF @valid_module_check >= 3
    PRINT '✓ Module type constraints include required modules';
ELSE
BEGIN
    PRINT '⚠️ WARNING: Module type constraints may be incomplete';
    SET @warnings = @warnings + 1;
END

-- =============================================================================
-- 9. VALIDATION SUMMARY
-- =============================================================================

PRINT '';
PRINT '=============================================================================';
PRINT 'VALIDATION SUMMARY';
PRINT '=============================================================================';

IF @errors = 0 AND @warnings = 0
BEGIN
    PRINT '🎉 SUCCESS: All validations passed!';
    PRINT 'The NLS database schema is correctly implemented and ready for use.';
END
ELSE IF @errors = 0
BEGIN
    PRINT '✅ PASSED: Validation completed with ' + CAST(@warnings AS VARCHAR) + ' warning(s)';
    PRINT 'The database schema is functional but may need minor adjustments.';
END
ELSE
BEGIN
    PRINT '❌ FAILED: Validation found ' + CAST(@errors AS VARCHAR) + ' error(s) and ' + CAST(@warnings AS VARCHAR) + ' warning(s)';
    PRINT 'The database schema has critical issues that must be resolved.';
END

PRINT '';
PRINT 'Validation completed at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

-- Return appropriate exit code for automation
IF @errors > 0
    THROW 50001, 'Database schema validation failed', 1;