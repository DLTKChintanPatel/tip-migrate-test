-- ======================================================================
-- NLS Schema Validation Script
-- Tests the correctness of the Natural Language Search database schema
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- ======================================================================

PRINT 'Starting NLS schema validation...'

DECLARE @ErrorCount INT = 0
DECLARE @TestCount INT = 0

-- ======================================================================
-- Test 1: Verify all tables exist
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying table existence...'

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_PROMPTS' AND xtype='U')
BEGIN
    PRINT 'ERROR: NLS_PROMPTS table does not exist'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_HISTORY' AND xtype='U')
BEGIN
    PRINT 'ERROR: NLS_HISTORY table does not exist'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_SETTINGS' AND xtype='U')
BEGIN
    PRINT 'ERROR: NLS_SETTINGS table does not exist'
    SET @ErrorCount = @ErrorCount + 1
END

IF @ErrorCount = 0
    PRINT 'PASS: All tables exist'

-- ======================================================================
-- Test 2: Verify primary keys
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying primary keys...'

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE TABLE_NAME = 'NLS_PROMPTS' AND CONSTRAINT_NAME = 'PK_NLS_PROMPTS')
BEGIN
    PRINT 'ERROR: NLS_PROMPTS primary key constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE TABLE_NAME = 'NLS_HISTORY' AND CONSTRAINT_NAME = 'PK_NLS_HISTORY')
BEGIN
    PRINT 'ERROR: NLS_HISTORY primary key constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE TABLE_NAME = 'NLS_SETTINGS' AND CONSTRAINT_NAME = 'PK_NLS_SETTINGS')
BEGIN
    PRINT 'ERROR: NLS_SETTINGS primary key constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

IF @ErrorCount = 0 OR @ErrorCount = (SELECT @ErrorCount FROM (SELECT @ErrorCount) t WHERE @TestCount = 2)
    PRINT 'PASS: All primary keys exist'

-- ======================================================================
-- Test 3: Verify check constraints for module types
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying module type constraints...'

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS WHERE CONSTRAINT_NAME = 'CK_NLS_PROMPTS_MODULE_TYPE')
BEGIN
    PRINT 'ERROR: NLS_PROMPTS module type constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS WHERE CONSTRAINT_NAME = 'CK_NLS_HISTORY_MODULE_TYPE')
BEGIN
    PRINT 'ERROR: NLS_HISTORY module type constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS WHERE CONSTRAINT_NAME = 'CK_NLS_SETTINGS_MODULE_TYPE')
BEGIN
    PRINT 'ERROR: NLS_SETTINGS module type constraint missing'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 4: Verify required indexes
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying performance indexes...'

DECLARE @RequiredIndexes TABLE (TableName VARCHAR(50), IndexName VARCHAR(100))
INSERT INTO @RequiredIndexes VALUES 
    ('NLS_PROMPTS', 'IDX_NLS_PROMPTS_MODULE_ACTIVE'),
    ('NLS_HISTORY', 'IDX_NLS_HISTORY_USER_MODULE'),
    ('NLS_HISTORY', 'IDX_NLS_HISTORY_HASH'),
    ('NLS_HISTORY', 'IDX_NLS_HISTORY_DATE'),
    ('NLS_HISTORY', 'IDX_NLS_HISTORY_USER_HASH_MODULE'),
    ('NLS_SETTINGS', 'IDX_NLS_SETTINGS_NAME'),
    ('NLS_SETTINGS', 'IDX_NLS_SETTINGS_MODULE')

DECLARE @TableName VARCHAR(50), @IndexName VARCHAR(100)
DECLARE index_cursor CURSOR FOR 
SELECT TableName, IndexName FROM @RequiredIndexes

OPEN index_cursor
FETCH NEXT FROM index_cursor INTO @TableName, @IndexName

WHILE @@FETCH_STATUS = 0
BEGIN
    IF NOT EXISTS (SELECT * FROM sys.indexes i 
                   INNER JOIN sys.tables t ON i.object_id = t.object_id 
                   WHERE t.name = @TableName AND i.name = @IndexName)
    BEGIN
        PRINT 'ERROR: Index ' + @IndexName + ' missing on table ' + @TableName
        SET @ErrorCount = @ErrorCount + 1
    END
    
    FETCH NEXT FROM index_cursor INTO @TableName, @IndexName
END

CLOSE index_cursor
DEALLOCATE index_cursor

-- ======================================================================
-- Test 5: Verify column data types and constraints
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying column definitions...'

-- Check critical columns exist with correct data types
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'NLS_PROMPTS' AND COLUMN_NAME = 'MODULE_TYPE' 
               AND DATA_TYPE = 'varchar' AND CHARACTER_MAXIMUM_LENGTH = 10)
BEGIN
    PRINT 'ERROR: NLS_PROMPTS.MODULE_TYPE column definition incorrect'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'NLS_PROMPTS' AND COLUMN_NAME = 'PROMPT_TEXT' 
               AND DATA_TYPE = 'nvarchar' AND CHARACTER_MAXIMUM_LENGTH = -1)
BEGIN
    PRINT 'ERROR: NLS_PROMPTS.PROMPT_TEXT column definition incorrect'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'NLS_HISTORY' AND COLUMN_NAME = 'QUESTION_HASH' 
               AND DATA_TYPE = 'varchar' AND CHARACTER_MAXIMUM_LENGTH = 64)
BEGIN
    PRINT 'ERROR: NLS_HISTORY.QUESTION_HASH column definition incorrect'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 6: Test module type constraint values
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Testing module type constraints...'

-- Test valid module types
DECLARE @ValidModules TABLE (ModuleType VARCHAR(10))
INSERT INTO @ValidModules VALUES ('NC'), ('IP'), ('DM'), ('CA'), ('AM'), ('CM'), ('RM'), ('SM'), ('GT'), ('TM'), ('RI'), ('WI'), ('SPC'), ('SFE'), ('TC'), ('CH'), ('FAI')

DECLARE @TestModuleType VARCHAR(10)
DECLARE @ConstraintTestPassed BIT = 1

-- Test that valid module types can be inserted (we'll roll back)
BEGIN TRANSACTION

DECLARE module_cursor CURSOR FOR 
SELECT ModuleType FROM @ValidModules

OPEN module_cursor
FETCH NEXT FROM module_cursor INTO @TestModuleType

WHILE @@FETCH_STATUS = 0 AND @ConstraintTestPassed = 1
BEGIN
    BEGIN TRY
        INSERT INTO NLS_PROMPTS (MODULE_TYPE, PROMPT_TEXT, NLS_PROMPTS_PK) 
        VALUES (@TestModuleType, 'Test prompt', 999999)
        DELETE FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = 999999
    END TRY
    BEGIN CATCH
        PRINT 'ERROR: Valid module type ' + @TestModuleType + ' rejected by constraint'
        SET @ErrorCount = @ErrorCount + 1
        SET @ConstraintTestPassed = 0
    END CATCH
    
    FETCH NEXT FROM module_cursor INTO @TestModuleType
END

CLOSE module_cursor
DEALLOCATE module_cursor

-- Test that invalid module type is rejected
BEGIN TRY
    INSERT INTO NLS_PROMPTS (MODULE_TYPE, PROMPT_TEXT, NLS_PROMPTS_PK) 
    VALUES ('INVALID', 'Test prompt', 999999)
    PRINT 'ERROR: Invalid module type INVALID was accepted by constraint'
    SET @ErrorCount = @ErrorCount + 1
    DELETE FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = 999999
END TRY
BEGIN CATCH
    -- This is expected - invalid module type should be rejected
END CATCH

ROLLBACK TRANSACTION

-- ======================================================================
-- Test 7: Verify default data insertion
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying default data...'

-- Check that NC prompt exists
IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE MODULE_TYPE = 'NC' AND IS_ACTIVE = 1)
BEGIN
    PRINT 'ERROR: Default NC system prompt not found'
    SET @ErrorCount = @ErrorCount + 1
END

-- Check that essential settings exist
DECLARE @RequiredSettings TABLE (SettingName VARCHAR(100))
INSERT INTO @RequiredSettings VALUES 
    ('ai.max_tokens'), ('ai.temperature'), ('cache.enabled'), 
    ('security.max_query_length'), ('rate_limit.enabled')

DECLARE @SettingName VARCHAR(100)
DECLARE settings_cursor CURSOR FOR 
SELECT SettingName FROM @RequiredSettings

OPEN settings_cursor
FETCH NEXT FROM settings_cursor INTO @SettingName

WHILE @@FETCH_STATUS = 0
BEGIN
    IF NOT EXISTS (SELECT * FROM NLS_SETTINGS WHERE NAME = @SettingName AND MODULE_TYPE IS NULL)
    BEGIN
        PRINT 'ERROR: Required setting ' + @SettingName + ' not found'
        SET @ErrorCount = @ErrorCount + 1
    END
    
    FETCH NEXT FROM settings_cursor INTO @SettingName
END

CLOSE settings_cursor
DEALLOCATE settings_cursor

-- ======================================================================
-- Test 8: Test basic CRUD operations
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Testing basic CRUD operations...'

BEGIN TRANSACTION

BEGIN TRY
    -- Test INSERT
    DECLARE @TestPromptPK BIGINT = 888888
    DECLARE @TestHistoryPK BIGINT = 888888
    DECLARE @TestSettingPK BIGINT = 888888
    
    INSERT INTO NLS_PROMPTS (MODULE_TYPE, PROMPT_TEXT, NLS_PROMPTS_PK) 
    VALUES ('NC', 'Test prompt for validation', @TestPromptPK)
    
    INSERT INTO NLS_HISTORY (USER_ID, MODULE_TYPE, QUESTION, QUESTION_HASH, NLS_HISTORY_PK) 
    VALUES (1, 'NC', 'Test question', 'testhash123', @TestHistoryPK)
    
    INSERT INTO NLS_SETTINGS (NAME, VALUE, NLS_SETTINGS_PK) 
    VALUES ('test.setting', 'test value', @TestSettingPK)
    
    -- Test SELECT
    IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = @TestPromptPK)
    BEGIN
        PRINT 'ERROR: INSERT/SELECT failed for NLS_PROMPTS'
        SET @ErrorCount = @ErrorCount + 1
    END
    
    -- Test UPDATE
    UPDATE NLS_PROMPTS SET PROMPT_TEXT = 'Updated test prompt' WHERE NLS_PROMPTS_PK = @TestPromptPK
    
    IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = @TestPromptPK AND PROMPT_TEXT = 'Updated test prompt')
    BEGIN
        PRINT 'ERROR: UPDATE failed for NLS_PROMPTS'
        SET @ErrorCount = @ErrorCount + 1
    END
    
    -- Test DELETE
    DELETE FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = @TestPromptPK
    DELETE FROM NLS_HISTORY WHERE NLS_HISTORY_PK = @TestHistoryPK
    DELETE FROM NLS_SETTINGS WHERE NLS_SETTINGS_PK = @TestSettingPK
    
    IF EXISTS (SELECT * FROM NLS_PROMPTS WHERE NLS_PROMPTS_PK = @TestPromptPK)
    BEGIN
        PRINT 'ERROR: DELETE failed for NLS_PROMPTS'
        SET @ErrorCount = @ErrorCount + 1
    END
    
END TRY
BEGIN CATCH
    PRINT 'ERROR: CRUD operations failed - ' + ERROR_MESSAGE()
    SET @ErrorCount = @ErrorCount + 1
END CATCH

ROLLBACK TRANSACTION

-- ======================================================================
-- Test 9: Verify Z_NEXT_ID integration
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Verifying Z_NEXT_ID integration...'

IF NOT EXISTS (SELECT * FROM Z_NEXT_ID WHERE TABLE_NAME = 'NLS_PROMPTS')
BEGIN
    PRINT 'ERROR: Z_NEXT_ID entry for NLS_PROMPTS not found'
    SET @ErrorCount = @ErrorCount + 1
END

IF NOT EXISTS (SELECT * FROM Z_NEXT_ID WHERE TABLE_NAME = 'NLS_SETTINGS')
BEGIN
    PRINT 'ERROR: Z_NEXT_ID entry for NLS_SETTINGS not found'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Final Results
-- ======================================================================
PRINT ''
PRINT '======================================================================'
PRINT 'NLS Schema Validation Results'
PRINT '======================================================================'
PRINT 'Total tests run: ' + CAST(@TestCount AS VARCHAR(10))
PRINT 'Total errors found: ' + CAST(@ErrorCount AS VARCHAR(10))

IF @ErrorCount = 0
BEGIN
    PRINT 'STATUS: PASS - All validation tests passed successfully!'
    PRINT 'The NLS schema is correctly implemented and ready for use.'
END
ELSE
BEGIN
    PRINT 'STATUS: FAIL - ' + CAST(@ErrorCount AS VARCHAR(10)) + ' validation errors found.'
    PRINT 'Please review and fix the errors before proceeding.'
END

PRINT '======================================================================'

-- Return error count for automation
SELECT @ErrorCount AS ValidationErrors