-- =============================================================================
-- NLS Schema Validation Test Script
-- Purpose: Validates that all NLS tables, constraints, and indexes were created correctly
-- Database: SQL Server
-- Author: Database Architecture Agent
-- Created: $(date)
-- =============================================================================

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

PRINT '=============================================================================';
PRINT 'NLS SCHEMA VALIDATION TEST SUITE';
PRINT 'Starting validation at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

DECLARE @test_passed INT = 0;
DECLARE @test_failed INT = 0;
DECLARE @test_name NVARCHAR(100);

-- =============================================================================
-- 1. TABLE EXISTENCE TESTS
-- =============================================================================

PRINT '';
PRINT '1. TESTING TABLE EXISTENCE...';

-- Test nls_prompts table exists
SET @test_name = 'nls_prompts table exists';
IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_prompts' AND TABLE_TYPE = 'BASE TABLE')
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- Test nls_history table exists
SET @test_name = 'nls_history table exists';
IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_history' AND TABLE_TYPE = 'BASE TABLE')
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- Test nls_settings table exists
SET @test_name = 'nls_settings table exists';
IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_settings' AND TABLE_TYPE = 'BASE TABLE')
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 2. COLUMN STRUCTURE TESTS
-- =============================================================================

PRINT '';
PRINT '2. TESTING COLUMN STRUCTURES...';

-- Test nls_prompts column structure
SET @test_name = 'nls_prompts has required columns';
DECLARE @prompts_column_count INT;
SELECT @prompts_column_count = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'nls_prompts'
AND COLUMN_NAME IN ('prompt_id', 'module_type', 'prompt_text', 'is_active', 'created_at', 'created_by', 'modified_at', 'modified_by');

IF @prompts_column_count = 8
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (8/8 columns present)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@prompts_column_count AS VARCHAR) + '/8 columns present)';
    SET @test_failed = @test_failed + 1;
END

-- Test nls_history column structure
SET @test_name = 'nls_history has required columns';
DECLARE @history_column_count INT;
SELECT @history_column_count = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'nls_history'
AND COLUMN_NAME IN ('history_id', 'user_id', 'module_type', 'question', 'question_hash', 'query_params', 'log_date', 'prompt_id', 'ai_model', 'prompt_tokens', 'completion_tokens', 'total_tokens', 'cost');

IF @history_column_count = 13
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (13/13 columns present)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@history_column_count AS VARCHAR) + '/13 columns present)';
    SET @test_failed = @test_failed + 1;
END

-- Test nls_settings column structure
SET @test_name = 'nls_settings has required columns';
DECLARE @settings_column_count INT;
SELECT @settings_column_count = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'nls_settings'
AND COLUMN_NAME IN ('setting_id', 'name', 'value', 'module_type', 'description', 'data_type', 'is_encrypted', 'modified_at', 'modified_by');

IF @settings_column_count = 9
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (9/9 columns present)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@settings_column_count AS VARCHAR) + '/9 columns present)';
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 3. PRIMARY KEY TESTS
-- =============================================================================

PRINT '';
PRINT '3. TESTING PRIMARY KEYS...';

-- Test nls_prompts primary key
SET @test_name = 'nls_prompts has primary key on prompt_id';
IF EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
    WHERE TABLE_NAME = 'nls_prompts' 
    AND COLUMN_NAME = 'prompt_id'
    AND CONSTRAINT_NAME LIKE 'PK_%'
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- Test nls_history primary key
SET @test_name = 'nls_history has primary key on history_id';
IF EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
    WHERE TABLE_NAME = 'nls_history' 
    AND COLUMN_NAME = 'history_id'
    AND CONSTRAINT_NAME LIKE 'PK_%'
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- Test nls_settings primary key
SET @test_name = 'nls_settings has primary key on setting_id';
IF EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
    WHERE TABLE_NAME = 'nls_settings' 
    AND COLUMN_NAME = 'setting_id'
    AND CONSTRAINT_NAME LIKE 'PK_%'
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 4. CHECK CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '4. TESTING CHECK CONSTRAINTS...';

-- Test module type constraints
SET @test_name = 'Module type check constraints exist';
DECLARE @check_constraint_count INT;
SELECT @check_constraint_count = COUNT(*)
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
WHERE CONSTRAINT_NAME LIKE '%module_type%';

IF @check_constraint_count >= 3
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@check_constraint_count AS VARCHAR) + ' constraints)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@check_constraint_count AS VARCHAR) + ' constraints found)';
    SET @test_failed = @test_failed + 1;
END

-- Test validation constraints
SET @test_name = 'Data validation check constraints exist';
DECLARE @validation_constraint_count INT;
SELECT @validation_constraint_count = COUNT(*)
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
WHERE CONSTRAINT_NAME LIKE 'ck_nls_%';

IF @validation_constraint_count >= 10
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@validation_constraint_count AS VARCHAR) + ' constraints)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@validation_constraint_count AS VARCHAR) + ' constraints found)';
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 5. INDEX TESTS
-- =============================================================================

PRINT '';
PRINT '5. TESTING PERFORMANCE INDEXES...';

-- Test nls_prompts indexes
SET @test_name = 'nls_prompts has performance indexes';
DECLARE @prompts_index_count INT;
SELECT @prompts_index_count = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name = 'nls_prompts'
AND i.name IS NOT NULL
AND i.name LIKE 'idx_%';

IF @prompts_index_count >= 2
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@prompts_index_count AS VARCHAR) + ' indexes)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@prompts_index_count AS VARCHAR) + ' indexes found)';
    SET @test_failed = @test_failed + 1;
END

-- Test nls_history indexes
SET @test_name = 'nls_history has performance indexes';
DECLARE @history_index_count INT;
SELECT @history_index_count = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name = 'nls_history'
AND i.name IS NOT NULL
AND i.name LIKE 'idx_%';

IF @history_index_count >= 5
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@history_index_count AS VARCHAR) + ' indexes)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@history_index_count AS VARCHAR) + ' indexes found)';
    SET @test_failed = @test_failed + 1;
END

-- Test nls_settings indexes
SET @test_name = 'nls_settings has performance indexes';
DECLARE @settings_index_count INT;
SELECT @settings_index_count = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name = 'nls_settings'
AND i.name IS NOT NULL
AND i.name LIKE 'idx_%';

IF @settings_index_count >= 3
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@settings_index_count AS VARCHAR) + ' indexes)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@settings_index_count AS VARCHAR) + ' indexes found)';
    SET @test_failed = @test_failed + 1;
END

-- Test unique index for caching
SET @test_name = 'nls_history has unique cache index';
IF EXISTS (
    SELECT 1 FROM sys.indexes i
    INNER JOIN sys.tables t ON i.object_id = t.object_id
    WHERE t.name = 'nls_history'
    AND i.name = 'uq_nls_history_cache_key'
    AND i.is_unique = 1
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 6. FOREIGN KEY TESTS
-- =============================================================================

PRINT '';
PRINT '6. TESTING FOREIGN KEY RELATIONSHIPS...';

-- Test foreign key from nls_history to nls_prompts
SET @test_name = 'nls_history has foreign key to nls_prompts';
IF EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.REFERENTIAL_CONSTRAINTS
    WHERE CONSTRAINT_NAME = 'fk_nls_history_prompt_id'
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 7. DEFAULT DATA TESTS
-- =============================================================================

PRINT '';
PRINT '7. TESTING DEFAULT DATA...';

-- Test NC prompt insertion
SET @test_name = 'Default NC system prompt exists';
DECLARE @nc_prompt_count INT;
SELECT @nc_prompt_count = COUNT(*)
FROM nls_prompts 
WHERE module_type = 'NC' AND is_active = 1;

IF @nc_prompt_count >= 1
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@nc_prompt_count AS VARCHAR) + ' active NC prompts)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (no active NC prompts found)';
    SET @test_failed = @test_failed + 1;
END

-- Test global settings insertion
SET @test_name = 'Default global settings exist';
DECLARE @global_settings_count INT;
SELECT @global_settings_count = COUNT(*)
FROM nls_settings 
WHERE module_type IS NULL;

IF @global_settings_count >= 10
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@global_settings_count AS VARCHAR) + ' global settings)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@global_settings_count AS VARCHAR) + ' global settings found)';
    SET @test_failed = @test_failed + 1;
END

-- Test NC module settings insertion
SET @test_name = 'Default NC module settings exist';
DECLARE @nc_settings_count INT;
SELECT @nc_settings_count = COUNT(*)
FROM nls_settings 
WHERE module_type = 'NC';

IF @nc_settings_count >= 5
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@nc_settings_count AS VARCHAR) + ' NC settings)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@nc_settings_count AS VARCHAR) + ' NC settings found)';
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 8. DATA TYPE AND SIZE VALIDATION
-- =============================================================================

PRINT '';
PRINT '8. TESTING DATA TYPES AND SIZES...';

-- Test IDENTITY columns
SET @test_name = 'Primary key columns are IDENTITY';
DECLARE @identity_count INT;
SELECT @identity_count = COUNT(*)
FROM sys.columns c
INNER JOIN sys.tables t ON c.object_id = t.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
AND c.name IN ('prompt_id', 'history_id', 'setting_id')
AND c.is_identity = 1;

IF @identity_count = 3
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (3/3 primary keys are IDENTITY)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@identity_count AS VARCHAR) + '/3 primary keys are IDENTITY)';
    SET @test_failed = @test_failed + 1;
END

-- Test NVARCHAR(MAX) columns
SET @test_name = 'Large text columns use NVARCHAR(MAX)';
DECLARE @nvarchar_max_count INT;
SELECT @nvarchar_max_count = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
AND COLUMN_NAME IN ('prompt_text', 'question', 'query_params', 'value')
AND DATA_TYPE = 'nvarchar'
AND CHARACTER_MAXIMUM_LENGTH = -1; -- -1 indicates MAX

IF @nvarchar_max_count >= 4
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@nvarchar_max_count AS VARCHAR) + ' columns)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@nvarchar_max_count AS VARCHAR) + ' columns found)';
    SET @test_failed = @test_failed + 1;
END

-- Test DATETIME2 columns
SET @test_name = 'Timestamp columns use DATETIME2';
DECLARE @datetime2_count INT;
SELECT @datetime2_count = COUNT(*)
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
AND COLUMN_NAME IN ('created_at', 'modified_at', 'log_date')
AND DATA_TYPE = 'datetime2';

IF @datetime2_count >= 5
BEGIN
    PRINT '✓ PASS: ' + @test_name + ' (' + CAST(@datetime2_count AS VARCHAR) + ' columns)';
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name + ' (' + CAST(@datetime2_count AS VARCHAR) + ' columns found)';
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 9. COMPUTED COLUMN TESTS
-- =============================================================================

PRINT '';
PRINT '9. TESTING COMPUTED COLUMNS...';

-- Test total_tokens computed column
SET @test_name = 'total_tokens computed column exists in nls_history';
IF EXISTS (
    SELECT 1 FROM sys.computed_columns cc
    INNER JOIN sys.tables t ON cc.object_id = t.object_id
    WHERE t.name = 'nls_history'
    AND cc.name = 'total_tokens'
    AND cc.is_persisted = 1
)
BEGIN
    PRINT '✓ PASS: ' + @test_name;
    SET @test_passed = @test_passed + 1;
END
ELSE
BEGIN
    PRINT '✗ FAIL: ' + @test_name;
    SET @test_failed = @test_failed + 1;
END

-- =============================================================================
-- 10. TEST SUMMARY
-- =============================================================================

PRINT '';
PRINT '=============================================================================';
PRINT 'VALIDATION TEST SUMMARY';
PRINT '=============================================================================';
PRINT 'Tests Passed: ' + CAST(@test_passed AS VARCHAR);
PRINT 'Tests Failed: ' + CAST(@test_failed AS VARCHAR);
PRINT 'Total Tests:  ' + CAST((@test_passed + @test_failed) AS VARCHAR);

IF @test_failed = 0
BEGIN
    PRINT '';
    PRINT '🎉 ALL TESTS PASSED! NLS schema is properly configured.';
    PRINT 'The database is ready for Smart Search functionality.';
END
ELSE
BEGIN
    PRINT '';
    PRINT '⚠️  SOME TESTS FAILED! Please review the failed tests above.';
    PRINT 'Schema may need corrections before proceeding.';
END

PRINT '';
PRINT 'Validation completed at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

-- Show detailed schema information
PRINT '';
PRINT 'DETAILED SCHEMA INFORMATION:';
PRINT '';

-- Table sizes
SELECT 
    t.name AS table_name,
    p.rows AS row_count,
    CAST(ROUND(((SUM(a.total_pages) * 8) / 1024.00), 2) AS NUMERIC(36, 2)) AS size_mb
FROM sys.tables t
INNER JOIN sys.indexes i ON t.object_id = i.object_id
INNER JOIN sys.partitions p ON i.object_id = p.object_id AND i.index_id = p.index_id
INNER JOIN sys.allocation_units a ON p.partition_id = a.container_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
AND i.object_id > 255
GROUP BY t.name, p.rows
ORDER BY t.name;

-- Index summary
SELECT 
    t.name AS table_name,
    i.name AS index_name,
    i.type_desc AS index_type,
    i.is_unique,
    i.is_primary_key
FROM sys.tables t
INNER JOIN sys.indexes i ON t.object_id = i.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
AND i.name IS NOT NULL
ORDER BY t.name, i.name;