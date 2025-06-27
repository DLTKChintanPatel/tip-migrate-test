-- =============================================================================
-- NLS Constraints Validation Test Script
-- Purpose: Tests all database constraints, data validation, and business rules
-- Database: SQL Server
-- Author: Database Architecture Agent
-- Created: $(date)
-- =============================================================================

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

PRINT '=============================================================================';
PRINT 'NLS CONSTRAINTS VALIDATION TEST SUITE';
PRINT 'Starting constraint tests at: ' + CONVERT(VARCHAR, GETDATE(), 120);
PRINT '=============================================================================';

DECLARE @test_passed INT = 0;
DECLARE @test_failed INT = 0;
DECLARE @test_name NVARCHAR(100);

-- Begin transaction for testing (will rollback at end)
BEGIN TRANSACTION TestConstraints;

-- =============================================================================
-- 1. MODULE TYPE CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '1. TESTING MODULE TYPE CONSTRAINTS...';

-- Test valid module types for nls_prompts
SET @test_name = 'nls_prompts valid module types';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('NC', 'Test prompt for NC module', 1);
    
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('IP', 'Test prompt for IP module', 1);
    
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('DM', 'Test prompt for DM module', 1);
    
    PRINT '✓ PASS: ' + @test_name + ' (Valid module types accepted)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test invalid module type for nls_prompts
SET @test_name = 'nls_prompts invalid module type rejection';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('INVALID', 'Test prompt for invalid module', 1);
    
    PRINT '✗ FAIL: ' + @test_name + ' (Invalid module type accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Invalid module type properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test valid module types for nls_history
SET @test_name = 'nls_history valid module types';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (1, 'NC', 'Test question for NC', 'test_hash_nc');
    
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (1, 'FAI', 'Test question for FAI', 'test_hash_fai');
    
    PRINT '✓ PASS: ' + @test_name + ' (Valid module types accepted)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test invalid module type for nls_history
SET @test_name = 'nls_history invalid module type rejection';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (1, 'XXX', 'Test question for invalid module', 'test_hash_invalid');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Invalid module type accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Invalid module type properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test valid module types for nls_settings (including NULL)
SET @test_name = 'nls_settings valid module types and NULL';
BEGIN TRY
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.global', 'global_value', NULL, 'string');
    
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.nc', 'nc_value', 'NC', 'string');
    
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.spc', 'spc_value', 'SPC', 'string');
    
    PRINT '✓ PASS: ' + @test_name + ' (Valid module types and NULL accepted)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 2. NOT NULL CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '2. TESTING NOT NULL CONSTRAINTS...';

-- Test nls_prompts required fields
SET @test_name = 'nls_prompts NOT NULL constraints';
BEGIN TRY
    -- Try to insert with NULL module_type
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES (NULL, 'Test prompt', 1);
    
    PRINT '✗ FAIL: ' + @test_name + ' (NULL module_type accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 515 -- Cannot insert NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (NULL module_type properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test nls_history required fields
SET @test_name = 'nls_history NOT NULL constraints';
BEGIN TRY
    -- Try to insert with NULL user_id
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (NULL, 'NC', 'Test question', 'test_hash');
    
    PRINT '✗ FAIL: ' + @test_name + ' (NULL user_id accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 515 -- Cannot insert NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (NULL user_id properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test nls_settings required fields
SET @test_name = 'nls_settings NOT NULL constraints';
BEGIN TRY
    -- Try to insert with NULL name
    INSERT INTO nls_settings (name, value, data_type)
    VALUES (NULL, 'test_value', 'string');
    
    PRINT '✗ FAIL: ' + @test_name + ' (NULL name accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 515 -- Cannot insert NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (NULL name properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- =============================================================================
-- 3. CHECK CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '3. TESTING CHECK CONSTRAINTS...';

-- Test prompt_text not empty constraint
SET @test_name = 'nls_prompts prompt_text not empty';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('NC', '', 1);
    
    PRINT '✗ FAIL: ' + @test_name + ' (Empty prompt_text accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Empty prompt_text properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test question not empty constraint
SET @test_name = 'nls_history question not empty';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (1, 'NC', '', 'test_hash');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Empty question accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Empty question properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test positive user_id constraint
SET @test_name = 'nls_history positive user_id';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (-1, 'NC', 'Test question', 'test_hash_negative');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Negative user_id accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Negative user_id properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test non-negative tokens constraint
SET @test_name = 'nls_history non-negative tokens';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_tokens, completion_tokens)
    VALUES (1, 'NC', 'Test question', 'test_hash_tokens', -10, 50);
    
    PRINT '✗ FAIL: ' + @test_name + ' (Negative prompt_tokens accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Negative tokens properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test non-negative cost constraint
SET @test_name = 'nls_history non-negative cost';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, cost)
    VALUES (1, 'NC', 'Test question', 'test_hash_cost', -0.01);
    
    PRINT '✗ FAIL: ' + @test_name + ' (Negative cost accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Negative cost properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test setting name not empty constraint
SET @test_name = 'nls_settings name not empty';
BEGIN TRY
    INSERT INTO nls_settings (name, value, data_type)
    VALUES ('', 'test_value', 'string');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Empty name accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Empty name properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test valid data_type constraint
SET @test_name = 'nls_settings valid data_type';
BEGIN TRY
    INSERT INTO nls_settings (name, value, data_type)
    VALUES ('test.valid.datatype', 'test_value', 'invalid_type');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Invalid data_type accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Check constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Invalid data_type properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- =============================================================================
-- 4. UNIQUE CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '4. TESTING UNIQUE CONSTRAINTS...';

-- Test unique constraint on nls_settings (name, module_type)
SET @test_name = 'nls_settings unique name+module_type';
BEGIN TRY
    -- Insert first record
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.unique.setting', 'value1', 'NC', 'string');
    
    -- Try to insert duplicate
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.unique.setting', 'value2', 'NC', 'string');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Duplicate name+module_type accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 2627 -- Violation of unique constraint
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Duplicate properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- Test that same name with different module_type is allowed
SET @test_name = 'nls_settings same name different module allowed';
BEGIN TRY
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.different.module', 'value1', 'NC', 'string');
    
    INSERT INTO nls_settings (name, value, module_type, data_type)
    VALUES ('test.different.module', 'value2', 'IP', 'string');
    
    PRINT '✓ PASS: ' + @test_name + ' (Same name with different modules allowed)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test unique cache index on nls_history
SET @test_name = 'nls_history unique cache index';
BEGIN TRY
    -- Insert first record
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (123, 'NC', 'Test cache question', 'test_cache_hash_123');
    
    -- Try to insert duplicate cache key
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (123, 'NC', 'Different question same hash', 'test_cache_hash_123');
    
    PRINT '✗ FAIL: ' + @test_name + ' (Duplicate cache key accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 2601 -- Cannot insert duplicate key
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Duplicate cache key properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- =============================================================================
-- 5. FOREIGN KEY CONSTRAINT TESTS
-- =============================================================================

PRINT '';
PRINT '5. TESTING FOREIGN KEY CONSTRAINTS...';

-- Test valid foreign key reference
SET @test_name = 'Valid foreign key reference';
BEGIN TRY
    -- Create a prompt first
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('NC', 'Test prompt for FK', 1);
    
    DECLARE @fk_prompt_id BIGINT = SCOPE_IDENTITY();
    
    -- Reference it in history
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_id)
    VALUES (123, 'NC', 'Test FK question', 'test_fk_hash', @fk_prompt_id);
    
    PRINT '✓ PASS: ' + @test_name + ' (Valid FK reference accepted)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test invalid foreign key reference
SET @test_name = 'Invalid foreign key reference rejection';
BEGIN TRY
    -- Try to reference non-existent prompt
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_id)
    VALUES (123, 'NC', 'Test invalid FK', 'test_invalid_fk_hash', 99999);
    
    PRINT '✗ FAIL: ' + @test_name + ' (Invalid FK reference accepted)';
    SET @test_failed = @test_failed + 1;
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() = 547 -- Foreign key constraint violation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Invalid FK reference properly rejected)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Unexpected error: ' + ERROR_MESSAGE() + ')';
        SET @test_failed = @test_failed + 1;
    END
END CATCH

-- =============================================================================
-- 6. DEFAULT VALUE TESTS
-- =============================================================================

PRINT '';
PRINT '6. TESTING DEFAULT VALUES...';

-- Test is_active default value
SET @test_name = 'nls_prompts is_active default value';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('IP', 'Test default is_active', 1);
    
    DECLARE @default_is_active BIT;
    SELECT @default_is_active = is_active 
    FROM nls_prompts 
    WHERE prompt_text = 'Test default is_active';
    
    IF @default_is_active = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Default is_active = 1)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (is_active = ' + CAST(ISNULL(@default_is_active, 0) AS VARCHAR) + ')';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test created_at and modified_at default values
SET @test_name = 'Timestamp default values';
BEGIN TRY
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('DM', 'Test timestamp defaults', 1);
    
    DECLARE @created_at DATETIME2, @modified_at DATETIME2;
    SELECT @created_at = created_at, @modified_at = modified_at
    FROM nls_prompts 
    WHERE prompt_text = 'Test timestamp defaults';
    
    IF @created_at IS NOT NULL AND @modified_at IS NOT NULL
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Timestamps auto-populated)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Timestamps not auto-populated)';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test log_date default value
SET @test_name = 'nls_history log_date default value';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (123, 'NC', 'Test log_date default', 'test_log_date_hash');
    
    DECLARE @log_date DATETIME2;
    SELECT @log_date = log_date
    FROM nls_history 
    WHERE question = 'Test log_date default';
    
    IF @log_date IS NOT NULL AND @log_date >= DATEADD(MINUTE, -1, GETDATE())
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (log_date auto-populated)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (log_date not properly set)';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 7. COMPUTED COLUMN TESTS
-- =============================================================================

PRINT '';
PRINT '7. TESTING COMPUTED COLUMNS...';

-- Test total_tokens computed column
SET @test_name = 'total_tokens computed column calculation';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_tokens, completion_tokens)
    VALUES (123, 'NC', 'Test computed column', 'test_computed_hash', 100, 50);
    
    DECLARE @computed_total INT;
    SELECT @computed_total = total_tokens
    FROM nls_history 
    WHERE question = 'Test computed column';
    
    IF @computed_total = 150 -- 100 + 50
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Computed total: ' + CAST(@computed_total AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Expected 150, got ' + CAST(ISNULL(@computed_total, 0) AS VARCHAR) + ')';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test computed column with NULL values
SET @test_name = 'total_tokens with NULL values';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_tokens, completion_tokens)
    VALUES (123, 'NC', 'Test NULL tokens', 'test_null_tokens_hash', NULL, 75);
    
    DECLARE @computed_total_null INT;
    SELECT @computed_total_null = total_tokens
    FROM nls_history 
    WHERE question = 'Test NULL tokens';
    
    IF @computed_total_null = 75 -- NULL is treated as 0 in computation
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (NULL handled correctly: ' + CAST(@computed_total_null AS VARCHAR) + ')';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Expected 75, got ' + CAST(ISNULL(@computed_total_null, 0) AS VARCHAR) + ')';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 8. BUSINESS RULE VALIDATION TESTS
-- =============================================================================

PRINT '';
PRINT '8. TESTING BUSINESS RULE VALIDATIONS...';

-- Test data type validation for settings
SET @test_name = 'Settings data type validation';
BEGIN TRY
    -- Test all valid data types
    INSERT INTO nls_settings (name, value, data_type) VALUES ('test.string', 'text_value', 'string');
    INSERT INTO nls_settings (name, value, data_type) VALUES ('test.int', '123', 'int');
    INSERT INTO nls_settings (name, value, data_type) VALUES ('test.decimal', '12.34', 'decimal');
    INSERT INTO nls_settings (name, value, data_type) VALUES ('test.boolean', 'true', 'boolean');
    INSERT INTO nls_settings (name, value, data_type) VALUES ('test.json', '{"key": "value"}', 'json');
    
    PRINT '✓ PASS: ' + @test_name + ' (All valid data types accepted)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test is_encrypted flag
SET @test_name = 'Settings encryption flag';
BEGIN TRY
    INSERT INTO nls_settings (name, value, data_type, is_encrypted)
    VALUES ('test.encrypted', 'encrypted_value', 'string', 1);
    
    DECLARE @is_encrypted BIT;
    SELECT @is_encrypted = is_encrypted
    FROM nls_settings 
    WHERE name = 'test.encrypted';
    
    IF @is_encrypted = 1
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Encryption flag set correctly)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Encryption flag not set)';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 9. EDGE CASE TESTS
-- =============================================================================

PRINT '';
PRINT '9. TESTING EDGE CASES...';

-- Test maximum length values
SET @test_name = 'Maximum length handling';
BEGIN TRY
    DECLARE @long_text NVARCHAR(MAX) = REPLICATE('A', 4000); -- 4000 characters
    
    INSERT INTO nls_prompts (module_type, prompt_text, created_by)
    VALUES ('NC', @long_text, 1);
    
    INSERT INTO nls_history (user_id, module_type, question, question_hash)
    VALUES (123, 'NC', @long_text, 'test_long_hash');
    
    INSERT INTO nls_settings (name, value, data_type)
    VALUES ('test.long.value', @long_text, 'string');
    
    PRINT '✓ PASS: ' + @test_name + ' (Long text values handled correctly)';
    SET @test_passed = @test_passed + 1;
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error with long text: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- Test zero and boundary values
SET @test_name = 'Boundary value handling';
BEGIN TRY
    INSERT INTO nls_history (user_id, module_type, question, question_hash, prompt_tokens, completion_tokens, cost)
    VALUES (1, 'NC', 'Test boundary values', 'test_boundary_hash', 0, 0, 0.0000);
    
    DECLARE @boundary_total INT;
    SELECT @boundary_total = total_tokens
    FROM nls_history 
    WHERE question = 'Test boundary values';
    
    IF @boundary_total = 0
    BEGIN
        PRINT '✓ PASS: ' + @test_name + ' (Zero values handled correctly)';
        SET @test_passed = @test_passed + 1;
    END
    ELSE
    BEGIN
        PRINT '✗ FAIL: ' + @test_name + ' (Zero values not handled correctly)';
        SET @test_failed = @test_failed + 1;
    END
END TRY
BEGIN CATCH
    PRINT '✗ FAIL: ' + @test_name + ' (Error: ' + ERROR_MESSAGE() + ')';
    SET @test_failed = @test_failed + 1;
END CATCH

-- =============================================================================
-- 10. TEST SUMMARY
-- =============================================================================

PRINT '';
PRINT '=============================================================================';
PRINT 'CONSTRAINTS VALIDATION TEST SUMMARY';
PRINT '=============================================================================';
PRINT 'Tests Passed: ' + CAST(@test_passed AS VARCHAR);
PRINT 'Tests Failed: ' + CAST(@test_failed AS VARCHAR);
PRINT 'Total Tests:  ' + CAST((@test_passed + @test_failed) AS VARCHAR);

IF @test_failed = 0
BEGIN
    PRINT '';
    PRINT '🎉 ALL CONSTRAINT TESTS PASSED!';
    PRINT 'All database constraints are working correctly.';
    PRINT 'Data integrity and business rules are properly enforced.';
END
ELSE
BEGIN
    PRINT '';
    PRINT '⚠️  SOME CONSTRAINT TESTS FAILED!';
    PRINT 'Please review the failed tests above and fix any constraint issues.';
END

PRINT '';
PRINT 'Constraint testing completed at: ' + CONVERT(VARCHAR, GETDATE(), 120);

-- Rollback test transaction to clean up test data
PRINT '';
PRINT 'Rolling back test transaction to clean up test data...';
ROLLBACK TRANSACTION TestConstraints;
PRINT 'Test data cleaned up successfully.';

PRINT '';
PRINT '=============================================================================';
PRINT 'CONSTRAINT TESTING COMPLETE';
PRINT '=============================================================================';

-- Show current constraint status
PRINT '';
PRINT 'CURRENT CONSTRAINT STATUS:';

SELECT 
    TABLE_NAME,
    CONSTRAINT_NAME,
    CONSTRAINT_TYPE
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
WHERE TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
ORDER BY TABLE_NAME, CONSTRAINT_TYPE, CONSTRAINT_NAME;

PRINT '';
PRINT 'CHECK CONSTRAINTS DETAILS:';

SELECT 
    cc.CONSTRAINT_NAME,
    cc.CHECK_CLAUSE,
    tc.TABLE_NAME
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS cc
INNER JOIN INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc ON cc.CONSTRAINT_NAME = tc.CONSTRAINT_NAME
WHERE tc.TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
ORDER BY tc.TABLE_NAME, cc.CONSTRAINT_NAME;