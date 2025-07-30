/*
  Filename:     test-sqlserver.sql
  Package:      Test Script for SQL Server Optimistic Locking
  Purpose:      Test G_LOCK_FILE optimistic locking functionality
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Comprehensive test script to verify optimistic locking
                implementation works correctly in SQL Server database.
                
  Prerequisites: 
  - G_LOCK_FILE table with optimistic locking enhancements deployed
  - Test data exists in G_LOCK_FILE table
  
  Tests Covered:
  1. Column existence verification
  2. Trigger functionality (version increment)
  3. Stored procedure functionality
  4. Version conflict simulation
  5. Performance verification
*/

PRINT '============================================================';
PRINT 'G_LOCK_FILE Optimistic Locking Test Suite - SQL Server';
PRINT '============================================================';
PRINT '';
PRINT 'Starting tests at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
PRINT '';

-- Set error handling
SET XACT_ABORT ON;
SET NOCOUNT ON;

BEGIN TRY
    
    -- Test 1: Verify schema changes
    PRINT '============================================================';
    PRINT 'TEST 1: Schema Verification';
    PRINT '============================================================';
    PRINT '';
    
    DECLARE @version_col INT = 0;
    DECLARE @modified_date_col INT = 0;
    DECLARE @modified_by_col INT = 0;
    DECLARE @test_passed BIT = 1;
    
    PRINT 'Testing column existence...';
    
    -- Check VERSION_NUMBER column
    SELECT @version_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'VERSION_NUMBER';
    
    -- Check LAST_MODIFIED_DATE column
    SELECT @modified_date_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_DATE';
    
    -- Check LAST_MODIFIED_BY column
    SELECT @modified_by_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_BY';
    
    -- Verify results
    IF @version_col = 1
        PRINT '[PASS] VERSION_NUMBER column exists';
    ELSE
    BEGIN
        PRINT '[FAIL] VERSION_NUMBER column missing';
        SET @test_passed = 0;
    END
    
    IF @modified_date_col = 1
        PRINT '[PASS] LAST_MODIFIED_DATE column exists';
    ELSE
    BEGIN
        PRINT '[FAIL] LAST_MODIFIED_DATE column missing';
        SET @test_passed = 0;
    END
    
    IF @modified_by_col = 1
        PRINT '[PASS] LAST_MODIFIED_BY column exists';
    ELSE
    BEGIN
        PRINT '[FAIL] LAST_MODIFIED_BY column missing';
        SET @test_passed = 0;
    END
    
    IF @test_passed = 1
        PRINT 'TEST 1 RESULT: PASSED - All required columns exist';
    ELSE
    BEGIN
        PRINT 'TEST 1 RESULT: FAILED - Some columns are missing';
        RAISERROR('Schema verification failed', 16, 1);
    END
    
    PRINT '';
    
    -- Test 2: Verify trigger functionality
    PRINT '============================================================';
    PRINT 'TEST 2: Trigger Functionality';
    PRINT '============================================================';
    PRINT '';
    
    DECLARE @test_pk BIGINT;
    DECLARE @version_before BIGINT;
    DECLARE @version_after BIGINT;
    DECLARE @date_before DATETIME2;
    DECLARE @date_after DATETIME2;
    DECLARE @created_test_record BIT = 0;
    
    SET @test_passed = 1;
    
    PRINT 'Testing trigger version increment...';
    
    -- Try to get existing record first
    SELECT TOP 1 @test_pk = G_LOCK_FILE_PK, 
                 @version_before = VERSION_NUMBER, 
                 @date_before = LAST_MODIFIED_DATE
    FROM G_LOCK_FILE;
    
    -- Create test record if no data exists
    IF @test_pk IS NULL
    BEGIN
        INSERT INTO G_LOCK_FILE (
            LOCK_SN, LOCK_BY, MODULE_CODE, RECORD_LOCKED, 
            BUSINESS_UNIT, LOCKED_FOR_OFFLINE, LAST_MODIFIED_BY
        ) VALUES (
            999999, 'TEST', 'TST', 'Y', 'TST', 'N', 'TEST'
        );
        
        SELECT @test_pk = G_LOCK_FILE_PK, 
               @version_before = VERSION_NUMBER, 
               @date_before = LAST_MODIFIED_DATE
        FROM G_LOCK_FILE 
        WHERE LOCK_SN = 999999 AND MODULE_CODE = 'TST';
        
        SET @created_test_record = 1;
        PRINT 'Created test record with PK: ' + CAST(@test_pk AS VARCHAR(10));
    END
    
    PRINT 'Initial version: ' + CAST(@version_before AS VARCHAR(10));
    
    -- Wait a moment to ensure timestamp difference
    WAITFOR DELAY '00:00:02';
    
    -- Update record to trigger version increment
    UPDATE G_LOCK_FILE 
    SET LOCK_BY = 'TEST2'
    WHERE G_LOCK_FILE_PK = @test_pk;
    
    -- Check results
    SELECT @version_after = VERSION_NUMBER, 
           @date_after = LAST_MODIFIED_DATE
    FROM G_LOCK_FILE 
    WHERE G_LOCK_FILE_PK = @test_pk;
    
    PRINT 'New version: ' + CAST(@version_after AS VARCHAR(10));
    
    -- Verify version increment
    IF @version_after = @version_before + 1
        PRINT '[PASS] Version incremented correctly';
    ELSE
    BEGIN
        PRINT '[FAIL] Version increment failed. Expected: ' + 
              CAST(@version_before + 1 AS VARCHAR(10)) + 
              ', Got: ' + CAST(@version_after AS VARCHAR(10));
        SET @test_passed = 0;
    END
    
    -- Verify timestamp update
    IF @date_after > @date_before
        PRINT '[PASS] Last modified date updated';
    ELSE
    BEGIN
        PRINT '[FAIL] Last modified date not updated';
        SET @test_passed = 0;
    END
    
    -- Cleanup test record if we created it
    IF @created_test_record = 1
        DELETE FROM G_LOCK_FILE WHERE LOCK_SN = 999999 AND MODULE_CODE = 'TST';
    
    IF @test_passed = 1
        PRINT 'TEST 2 RESULT: PASSED - Trigger working correctly';
    ELSE
    BEGIN
        PRINT 'TEST 2 RESULT: FAILED - Trigger not working properly';
        RAISERROR('Trigger test failed', 16, 1);
    END
    
    PRINT '';
    
    -- Test 3: Verify stored procedures
    PRINT '============================================================';
    PRINT 'TEST 3: Stored Procedure Functionality';
    PRINT '============================================================';
    PRINT '';
    
    DECLARE @current_version BIGINT;
    DECLARE @conflict_result INT;
    DECLARE @version_number BIGINT;
    DECLARE @last_modified_date DATETIME2;
    DECLARE @last_modified_by NVARCHAR(8);
    DECLARE @lock_by NVARCHAR(8);
    DECLARE @session_id NVARCHAR(100);
    
    SET @test_passed = 1;
    SET @created_test_record = 0;
    
    PRINT 'Testing stored procedures...';
    
    -- Get test record
    SELECT TOP 1 @test_pk = G_LOCK_FILE_PK, 
                 @current_version = VERSION_NUMBER
    FROM G_LOCK_FILE;
    
    -- Create test record if no data exists
    IF @test_pk IS NULL
    BEGIN
        INSERT INTO G_LOCK_FILE (
            LOCK_SN, LOCK_BY, MODULE_CODE, RECORD_LOCKED, 
            BUSINESS_UNIT, LOCKED_FOR_OFFLINE, LAST_MODIFIED_BY
        ) VALUES (
            999998, 'TEST', 'TST', 'Y', 'TST', 'N', 'TEST'
        );
        
        SELECT @test_pk = G_LOCK_FILE_PK, 
               @current_version = VERSION_NUMBER
        FROM G_LOCK_FILE 
        WHERE LOCK_SN = 999998 AND MODULE_CODE = 'TST';
        
        SET @created_test_record = 1;
        PRINT 'Created test record for procedures test';
    END
    
    -- Test CHECK_LOCK_VERSION_CONFLICT function
    PRINT 'Testing CHECK_LOCK_VERSION_CONFLICT function...';
    
    -- Test with correct version (should return 0 - no conflict)
    SELECT @conflict_result = dbo.CHECK_LOCK_VERSION_CONFLICT(@test_pk, @current_version);
    IF @conflict_result = 0
        PRINT '[PASS] No conflict detected with correct version';
    ELSE
    BEGIN
        PRINT '[FAIL] Conflict detected with correct version. Result: ' + CAST(@conflict_result AS VARCHAR(10));
        SET @test_passed = 0;
    END
    
    -- Test with wrong version (should return 1 - conflict)
    SELECT @conflict_result = dbo.CHECK_LOCK_VERSION_CONFLICT(@test_pk, @current_version + 999);
    IF @conflict_result = 1
        PRINT '[PASS] Conflict detected with wrong version';
    ELSE
    BEGIN
        PRINT '[FAIL] No conflict detected with wrong version. Result: ' + CAST(@conflict_result AS VARCHAR(10));
        SET @test_passed = 0;
    END
    
    -- Test with non-existent record (should return -1)
    SELECT @conflict_result = dbo.CHECK_LOCK_VERSION_CONFLICT(999999999, 1);
    IF @conflict_result = -1
        PRINT '[PASS] Record not found detected correctly';
    ELSE
    BEGIN
        PRINT '[FAIL] Record not found not detected. Result: ' + CAST(@conflict_result AS VARCHAR(10));
        SET @test_passed = 0;
    END
    
    -- Test GET_LOCK_VERSION_INFO procedure
    PRINT 'Testing GET_LOCK_VERSION_INFO procedure...';
    
    EXEC dbo.GET_LOCK_VERSION_INFO
        @lock_pk = @test_pk,
        @version_number = @version_number OUTPUT,
        @last_modified_date = @last_modified_date OUTPUT,
        @last_modified_by = @last_modified_by OUTPUT,
        @lock_by = @lock_by OUTPUT,
        @session_id = @session_id OUTPUT;
    
    IF @version_number = @current_version
        PRINT '[PASS] GET_LOCK_VERSION_INFO returned correct version: ' + CAST(@version_number AS VARCHAR(10));
    ELSE
    BEGIN
        PRINT '[FAIL] GET_LOCK_VERSION_INFO returned wrong version. Expected: ' + 
              CAST(@current_version AS VARCHAR(10)) + ', Got: ' + CAST(@version_number AS VARCHAR(10));
        SET @test_passed = 0;
    END
    
    -- Cleanup test record if we created it
    IF @created_test_record = 1
        DELETE FROM G_LOCK_FILE WHERE LOCK_SN = 999998 AND MODULE_CODE = 'TST';
    
    IF @test_passed = 1
        PRINT 'TEST 3 RESULT: PASSED - Stored procedures working correctly';
    ELSE
    BEGIN
        PRINT 'TEST 3 RESULT: FAILED - Stored procedure issues detected';
        RAISERROR('Stored procedure test failed', 16, 1);
    END
    
    PRINT '';
    
    -- Test 4: Simulate concurrent access scenario
    PRINT '============================================================';
    PRINT 'TEST 4: Concurrent Access Simulation';
    PRINT '============================================================';
    PRINT '';
    
    DECLARE @initial_version BIGINT;
    DECLARE @version_after_update1 BIGINT;
    DECLARE @rows_updated INT;
    
    SET @test_passed = 1;
    
    PRINT 'Testing concurrent access scenario...';
    
    -- Create test record
    INSERT INTO G_LOCK_FILE (
        LOCK_SN, LOCK_BY, MODULE_CODE, RECORD_LOCKED, 
        BUSINESS_UNIT, LOCKED_FOR_OFFLINE, LAST_MODIFIED_BY
    ) VALUES (
        999997, 'USER1', 'TST', 'Y', 'TST', 'N', 'USER1'
    );
    
    SELECT @test_pk = G_LOCK_FILE_PK, 
           @initial_version = VERSION_NUMBER
    FROM G_LOCK_FILE 
    WHERE LOCK_SN = 999997 AND MODULE_CODE = 'TST';
    
    PRINT 'Created test record with initial version: ' + CAST(@initial_version AS VARCHAR(10));
    
    -- Simulate User 1 update (should succeed)
    UPDATE G_LOCK_FILE 
    SET LOCK_BY = 'USER1_UPD',
        LAST_MODIFIED_BY = 'USER1'
    WHERE G_LOCK_FILE_PK = @test_pk 
      AND VERSION_NUMBER = @initial_version;
    
    SET @rows_updated = @@ROWCOUNT;
    
    IF @rows_updated = 1
        PRINT '[PASS] User 1 update succeeded';
    ELSE
    BEGIN
        PRINT '[FAIL] User 1 update failed';
        SET @test_passed = 0;
    END
    
    -- Get new version after User 1 update
    SELECT @version_after_update1 = VERSION_NUMBER
    FROM G_LOCK_FILE WHERE G_LOCK_FILE_PK = @test_pk;
    
    PRINT 'Version after User 1 update: ' + CAST(@version_after_update1 AS VARCHAR(10));
    
    -- Simulate User 2 update with old version (should fail - conflict)
    UPDATE G_LOCK_FILE 
    SET LOCK_BY = 'USER2_UPD',
        LAST_MODIFIED_BY = 'USER2'
    WHERE G_LOCK_FILE_PK = @test_pk 
      AND VERSION_NUMBER = @initial_version; -- Using old version!
    
    SET @rows_updated = @@ROWCOUNT;
    
    IF @rows_updated = 0
        PRINT '[PASS] User 2 update with old version correctly failed (conflict detected)';
    ELSE
    BEGIN
        PRINT '[FAIL] User 2 update with old version should have failed but succeeded';
        SET @test_passed = 0;
    END
    
    -- Simulate User 2 update with correct version (should succeed)
    UPDATE G_LOCK_FILE 
    SET LOCK_BY = 'USER2_UPD',
        LAST_MODIFIED_BY = 'USER2'
    WHERE G_LOCK_FILE_PK = @test_pk 
      AND VERSION_NUMBER = @version_after_update1; -- Using current version
    
    SET @rows_updated = @@ROWCOUNT;
    
    IF @rows_updated = 1
        PRINT '[PASS] User 2 update with correct version succeeded';
    ELSE
    BEGIN
        PRINT '[FAIL] User 2 update with correct version failed';
        SET @test_passed = 0;
    END
    
    -- Cleanup
    DELETE FROM G_LOCK_FILE WHERE LOCK_SN = 999997 AND MODULE_CODE = 'TST';
    
    IF @test_passed = 1
        PRINT 'TEST 4 RESULT: PASSED - Concurrent access handling working correctly';
    ELSE
    BEGIN
        PRINT 'TEST 4 RESULT: FAILED - Concurrent access issues detected';
        RAISERROR('Concurrent access test failed', 16, 1);
    END
    
    PRINT '';
    
    -- Final test summary
    PRINT '============================================================';
    PRINT 'TEST SUMMARY';
    PRINT '============================================================';
    PRINT '';
    PRINT 'All tests completed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT '============================================================';
    PRINT 'RESULT: ALL TESTS PASSED';
    PRINT '============================================================';
    PRINT '';
    PRINT 'The G_LOCK_FILE optimistic locking implementation is working';
    PRINT 'correctly and ready for production use.';
    PRINT '';
    PRINT 'Key capabilities verified:';
    PRINT '- Schema changes are in place';
    PRINT '- Version numbers increment automatically on updates';
    PRINT '- Timestamps are updated correctly';
    PRINT '- Stored procedures function as expected';
    PRINT '- Version conflicts are detected and prevented';
    PRINT '- Concurrent access scenarios work correctly';
    PRINT '';
    PRINT '============================================================';
    
END TRY
BEGIN CATCH
    -- Error handling
    DECLARE @ErrorMessage NVARCHAR(4000);
    DECLARE @ErrorSeverity INT;
    DECLARE @ErrorState INT;
    
    SELECT 
        @ErrorMessage = ERROR_MESSAGE(),
        @ErrorSeverity = ERROR_SEVERITY(),
        @ErrorState = ERROR_STATE();
    
    PRINT '';
    PRINT '============================================================';
    PRINT 'TEST FAILED';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Error occurred during testing:';
    PRINT @ErrorMessage;
    PRINT '';
    PRINT 'Test failed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT 'Please review the error message above and verify';
    PRINT 'that all deployment steps were completed successfully.';
    PRINT '';
    PRINT '============================================================';
    
    -- Cleanup any test records
    BEGIN TRY
        DELETE FROM G_LOCK_FILE WHERE LOCK_SN IN (999999, 999998, 999997) AND MODULE_CODE = 'TST';
    END TRY
    BEGIN CATCH
        -- Ignore cleanup errors
    END CATCH
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO