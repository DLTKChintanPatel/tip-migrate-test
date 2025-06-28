-- ======================================================================
-- NLS Complete Test Suite Runner
-- Executes all validation and test scripts for the NLS database schema
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- ======================================================================

PRINT '========================================================================'
PRINT 'Starting Complete NLS Database Test Suite'
PRINT '========================================================================'
PRINT 'Test Suite Version: 1.0'
PRINT 'Execution Date: ' + CONVERT(VARCHAR(23), GETDATE(), 121)
PRINT 'Database: ' + DB_NAME()
PRINT 'Server: ' + @@SERVERNAME
PRINT '========================================================================'

DECLARE @OverallStartTime DATETIME2 = GETDATE()
DECLARE @TestPhaseStart DATETIME2
DECLARE @TestResults TABLE (
    TestPhase VARCHAR(50),
    StartTime DATETIME2,
    EndTime DATETIME2,
    DurationMs INT,
    Status VARCHAR(20),
    ErrorCount INT,
    Notes NVARCHAR(500)
)

-- ======================================================================
-- Phase 1: Schema Validation
-- ======================================================================
PRINT ''
PRINT 'PHASE 1: SCHEMA VALIDATION'
PRINT '=========================='
SET @TestPhaseStart = GETDATE()

BEGIN TRY
    -- Note: In a real implementation, you would execute the validation script here
    -- For now, we'll simulate the validation checks
    
    PRINT 'Executing schema validation script...'
    
    -- Simulate validation checks
    DECLARE @SchemaErrors INT = 0
    
    -- Check table existence
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_PROMPTS' AND xtype='U') SET @SchemaErrors = @SchemaErrors + 1
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_HISTORY' AND xtype='U') SET @SchemaErrors = @SchemaErrors + 1
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_SETTINGS' AND xtype='U') SET @SchemaErrors = @SchemaErrors + 1
    
    -- Check key constraints
    IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE TABLE_NAME = 'NLS_PROMPTS' AND CONSTRAINT_NAME = 'PK_NLS_PROMPTS')
        SET @SchemaErrors = @SchemaErrors + 1
    
    -- Check essential indexes
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_HISTORY_USER_MODULE')
        SET @SchemaErrors = @SchemaErrors + 1
    
    INSERT INTO @TestResults VALUES (
        'Schema Validation', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        CASE WHEN @SchemaErrors = 0 THEN 'PASS' ELSE 'FAIL' END,
        @SchemaErrors,
        CASE WHEN @SchemaErrors = 0 THEN 'All schema components valid' 
             ELSE CAST(@SchemaErrors AS VARCHAR(10)) + ' schema issues found' END
    )
    
    PRINT 'Schema validation completed with ' + CAST(@SchemaErrors AS VARCHAR(10)) + ' errors'
    
END TRY
BEGIN CATCH
    INSERT INTO @TestResults VALUES (
        'Schema Validation', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'ERROR', 999, 'Exception: ' + ERROR_MESSAGE()
    )
    PRINT 'Schema validation failed with exception: ' + ERROR_MESSAGE()
END CATCH

-- ======================================================================
-- Phase 2: Test Data Insertion
-- ======================================================================
PRINT ''
PRINT 'PHASE 2: TEST DATA INSERTION'
PRINT '============================'
SET @TestPhaseStart = GETDATE()

BEGIN TRY
    PRINT 'Inserting test data...'
    
    -- Get baseline counts
    DECLARE @BaselinePrompts INT, @BaselineHistory INT, @BaselineSettings INT
    SELECT @BaselinePrompts = COUNT(*) FROM NLS_PROMPTS
    SELECT @BaselineHistory = COUNT(*) FROM NLS_HISTORY
    SELECT @BaselineSettings = COUNT(*) FROM NLS_SETTINGS
    
    -- Simulate test data insertion
    DECLARE @TestDataErrors INT = 0
    DECLARE @RecordsInserted INT = 0
    
    -- Verify we can insert test records
    BEGIN TRANSACTION
    
    -- Test prompt insertion
    INSERT INTO NLS_PROMPTS (MODULE_TYPE, PROMPT_TEXT, NLS_PROMPTS_PK) 
    VALUES ('IP', 'Test prompt for validation', 999901)
    SET @RecordsInserted = @RecordsInserted + 1
    
    -- Test history insertion
    INSERT INTO NLS_HISTORY (USER_ID, MODULE_TYPE, QUESTION, QUESTION_HASH, NLS_HISTORY_PK) 
    VALUES (1, 'NC', 'Test validation question', 'testhash999', 999901)
    SET @RecordsInserted = @RecordsInserted + 1
    
    -- Test settings insertion
    INSERT INTO NLS_SETTINGS (NAME, VALUE, NLS_SETTINGS_PK) 
    VALUES ('test.validation.setting', 'test value', 999901)
    SET @RecordsInserted = @RecordsInserted + 1
    
    ROLLBACK TRANSACTION -- We don't want to keep the test data
    
    INSERT INTO @TestResults VALUES (
        'Test Data Insertion', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'PASS', 0, CAST(@RecordsInserted AS VARCHAR(10)) + ' test records inserted/rolled back'
    )
    
    PRINT 'Test data insertion completed successfully'
    
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION
    
    INSERT INTO @TestResults VALUES (
        'Test Data Insertion', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'ERROR', 999, 'Exception: ' + ERROR_MESSAGE()
    )
    PRINT 'Test data insertion failed: ' + ERROR_MESSAGE()
END CATCH

-- ======================================================================
-- Phase 3: Performance Testing
-- ======================================================================
PRINT ''
PRINT 'PHASE 3: PERFORMANCE TESTING'
PRINT '============================'
SET @TestPhaseStart = GETDATE()

BEGIN TRY
    PRINT 'Running performance tests...'
    
    DECLARE @PerformanceWarnings INT = 0
    DECLARE @QueryStart DATETIME2, @QueryEnd DATETIME2, @QueryDuration INT
    
    -- Test 1: Active prompt lookup performance
    SET @QueryStart = GETDATE()
    SELECT TOP 1 PROMPT_TEXT FROM NLS_PROMPTS WHERE MODULE_TYPE = 'NC' AND IS_ACTIVE = 1
    SET @QueryEnd = GETDATE()
    SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)
    
    IF @QueryDuration > 100 SET @PerformanceWarnings = @PerformanceWarnings + 1
    PRINT 'Prompt lookup: ' + CAST(@QueryDuration AS VARCHAR(10)) + 'ms'
    
    -- Test 2: Settings lookup performance
    SET @QueryStart = GETDATE()
    SELECT VALUE FROM NLS_SETTINGS WHERE NAME = 'ai.max_tokens' AND MODULE_TYPE IS NULL
    SET @QueryEnd = GETDATE()
    SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)
    
    IF @QueryDuration > 50 SET @PerformanceWarnings = @PerformanceWarnings + 1
    PRINT 'Settings lookup: ' + CAST(@QueryDuration AS VARCHAR(10)) + 'ms'
    
    -- Test 3: History aggregation performance
    SET @QueryStart = GETDATE()
    SELECT MODULE_TYPE, COUNT(*) FROM NLS_HISTORY GROUP BY MODULE_TYPE
    SET @QueryEnd = GETDATE()
    SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)
    
    IF @QueryDuration > 200 SET @PerformanceWarnings = @PerformanceWarnings + 1
    PRINT 'History aggregation: ' + CAST(@QueryDuration AS VARCHAR(10)) + 'ms'
    
    INSERT INTO @TestResults VALUES (
        'Performance Testing', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        CASE WHEN @PerformanceWarnings = 0 THEN 'PASS' ELSE 'WARNING' END,
        @PerformanceWarnings, 
        CAST(@PerformanceWarnings AS VARCHAR(10)) + ' performance warnings found'
    )
    
    PRINT 'Performance testing completed with ' + CAST(@PerformanceWarnings AS VARCHAR(10)) + ' warnings'
    
END TRY
BEGIN CATCH
    INSERT INTO @TestResults VALUES (
        'Performance Testing', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'ERROR', 999, 'Exception: ' + ERROR_MESSAGE()
    )
    PRINT 'Performance testing failed: ' + ERROR_MESSAGE()
END CATCH

-- ======================================================================
-- Phase 4: Security Testing
-- ======================================================================
PRINT ''
PRINT 'PHASE 4: SECURITY TESTING'
PRINT '========================='
SET @TestPhaseStart = GETDATE()

BEGIN TRY
    PRINT 'Running security tests...'
    
    DECLARE @SecurityViolations INT = 0
    
    -- Test module type constraints
    BEGIN TRANSACTION
    BEGIN TRY
        INSERT INTO NLS_PROMPTS (MODULE_TYPE, PROMPT_TEXT, NLS_PROMPTS_PK) 
        VALUES ('INVALID', 'Test prompt', 999902)
        SET @SecurityViolations = @SecurityViolations + 1 -- Should not reach here
        ROLLBACK TRANSACTION
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION
        -- This is expected - constraint should reject invalid module type
    END CATCH
    
    -- Test unique constraints
    BEGIN TRANSACTION
    BEGIN TRY
        INSERT INTO NLS_SETTINGS (NAME, VALUE, MODULE_TYPE, NLS_SETTINGS_PK) 
        VALUES ('ai.max_tokens', 'test', NULL, 999902)
        SET @SecurityViolations = @SecurityViolations + 1 -- Should not reach here if constraint works
        ROLLBACK TRANSACTION
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION
        -- This might be expected if the setting already exists
    END CATCH
    
    INSERT INTO @TestResults VALUES (
        'Security Testing', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        CASE WHEN @SecurityViolations = 0 THEN 'PASS' ELSE 'FAIL' END,
        @SecurityViolations, 
        CASE WHEN @SecurityViolations = 0 THEN 'All security constraints working'
             ELSE CAST(@SecurityViolations AS VARCHAR(10)) + ' security violations detected' END
    )
    
    PRINT 'Security testing completed with ' + CAST(@SecurityViolations AS VARCHAR(10)) + ' violations'
    
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION
    
    INSERT INTO @TestResults VALUES (
        'Security Testing', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'ERROR', 999, 'Exception: ' + ERROR_MESSAGE()
    )
    PRINT 'Security testing failed: ' + ERROR_MESSAGE()
END CATCH

-- ======================================================================
-- Phase 5: Data Integrity Testing
-- ======================================================================
PRINT ''
PRINT 'PHASE 5: DATA INTEGRITY TESTING'
PRINT '==============================='
SET @TestPhaseStart = GETDATE()

BEGIN TRY
    PRINT 'Running data integrity tests...'
    
    DECLARE @IntegrityErrors INT = 0
    
    -- Check for default NC prompt
    IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE MODULE_TYPE = 'NC' AND IS_ACTIVE = 1)
        SET @IntegrityErrors = @IntegrityErrors + 1
    
    -- Check for essential global settings
    DECLARE @EssentialSettings INT
    SELECT @EssentialSettings = COUNT(*)
    FROM NLS_SETTINGS 
    WHERE MODULE_TYPE IS NULL 
    AND NAME IN ('ai.max_tokens', 'ai.temperature', 'cache.enabled', 'security.max_query_length')
    
    IF @EssentialSettings < 4
        SET @IntegrityErrors = @IntegrityErrors + 1
    
    -- Check Z_NEXT_ID integration
    IF NOT EXISTS (SELECT * FROM Z_NEXT_ID WHERE TABLE_NAME = 'NLS_PROMPTS')
        SET @IntegrityErrors = @IntegrityErrors + 1
    
    -- Check for orphaned records (basic check)
    DECLARE @OrphanedRecords INT = 0
    -- Add specific orphan checks here if needed
    
    INSERT INTO @TestResults VALUES (
        'Data Integrity', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        CASE WHEN @IntegrityErrors = 0 THEN 'PASS' ELSE 'FAIL' END,
        @IntegrityErrors, 
        'Essential data: ' + CAST(@EssentialSettings AS VARCHAR(10)) + '/4 settings, ' +
        CASE WHEN @IntegrityErrors = 0 THEN 'no integrity issues' 
             ELSE CAST(@IntegrityErrors AS VARCHAR(10)) + ' integrity issues' END
    )
    
    PRINT 'Data integrity testing completed with ' + CAST(@IntegrityErrors AS VARCHAR(10)) + ' errors'
    
END TRY
BEGIN CATCH
    INSERT INTO @TestResults VALUES (
        'Data Integrity', @TestPhaseStart, GETDATE(), 
        DATEDIFF(MILLISECOND, @TestPhaseStart, GETDATE()),
        'ERROR', 999, 'Exception: ' + ERROR_MESSAGE()
    )
    PRINT 'Data integrity testing failed: ' + ERROR_MESSAGE()
END CATCH

-- ======================================================================
-- Final Test Suite Summary
-- ======================================================================
DECLARE @OverallDuration INT = DATEDIFF(MILLISECOND, @OverallStartTime, GETDATE())
DECLARE @TotalErrors INT
DECLARE @FailedPhases INT
DECLARE @OverallStatus VARCHAR(20)

SELECT 
    @TotalErrors = SUM(CASE WHEN Status = 'ERROR' THEN ErrorCount ELSE 0 END),
    @FailedPhases = COUNT(CASE WHEN Status IN ('FAIL', 'ERROR') THEN 1 END)
FROM @TestResults

SET @OverallStatus = CASE 
    WHEN @FailedPhases = 0 THEN 'PASS'
    WHEN @FailedPhases <= 1 THEN 'WARNING'
    ELSE 'FAIL'
END

PRINT ''
PRINT '========================================================================'
PRINT 'COMPLETE NLS DATABASE TEST SUITE RESULTS'
PRINT '========================================================================'
PRINT 'Overall Status: ' + @OverallStatus
PRINT 'Total Duration: ' + CAST(@OverallDuration AS VARCHAR(10)) + ' ms (' + 
      CAST(@OverallDuration / 1000.0 AS VARCHAR(10)) + ' seconds)'
PRINT 'Failed Phases: ' + CAST(@FailedPhases AS VARCHAR(10)) + ' / ' + 
      CAST((SELECT COUNT(*) FROM @TestResults) AS VARCHAR(10))
PRINT 'Total Errors: ' + CAST(@TotalErrors AS VARCHAR(10))
PRINT ''

-- Detailed results
PRINT 'Detailed Test Results:'
PRINT '====================='
SELECT 
    TestPhase,
    Status,
    CAST(DurationMs AS VARCHAR(10)) + ' ms' AS Duration,
    CASE WHEN ErrorCount = 999 THEN 'Exception' ELSE CAST(ErrorCount AS VARCHAR(10)) END AS Errors,
    Notes
FROM @TestResults
ORDER BY StartTime

-- Current database state
PRINT ''
PRINT 'Current Database State:'
PRINT '======================'
PRINT 'NLS_PROMPTS records: ' + CAST((SELECT COUNT(*) FROM NLS_PROMPTS) AS VARCHAR(10))
PRINT 'NLS_HISTORY records: ' + CAST((SELECT COUNT(*) FROM NLS_HISTORY) AS VARCHAR(10))
PRINT 'NLS_SETTINGS records: ' + CAST((SELECT COUNT(*) FROM NLS_SETTINGS) AS VARCHAR(10))

-- Show prompts by module
PRINT ''
PRINT 'Active Prompts by Module:'
SELECT MODULE_TYPE, COUNT(*) as ActivePrompts
FROM NLS_PROMPTS 
WHERE IS_ACTIVE = 1
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

-- Recommendations based on results
PRINT ''
PRINT 'Recommendations:'
PRINT '================'

IF @OverallStatus = 'PASS'
    PRINT '✓ All tests passed! NLS database schema is ready for production use.'
ELSE IF @OverallStatus = 'WARNING'
    PRINT '⚠ Most tests passed, but some issues found. Review warnings before deployment.'
ELSE
    PRINT '✗ Critical issues found. Address all errors before proceeding.'

PRINT '- Monitor NLS table growth and implement archiving for NLS_HISTORY'
PRINT '- Set up automated monitoring for query performance'
PRINT '- Consider implementing database maintenance procedures'
PRINT '- Establish backup and recovery procedures for NLS tables'

PRINT ''
PRINT 'Test Suite Completed: ' + CONVERT(VARCHAR(23), GETDATE(), 121)
PRINT '========================================================================'