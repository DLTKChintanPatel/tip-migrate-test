/*
  Filename:     m250730c.sql
  Package:      Database Update for SQL Server
  Purpose:      Create stored procedures for G_LOCK_FILE optimistic locking
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Create stored procedures and functions to support optimistic
                locking conflict detection and resolution in G_LOCK_FILE
                
  Changes:      
  - Create CHECK_LOCK_VERSION_CONFLICT function
  - Create GET_LOCK_VERSION_INFO procedure
  - Create RESOLVE_LOCK_CONFLICT procedure
  
  Dependencies: G_LOCK_FILE table with optimistic locking columns must exist
                (run m250730a.sql and m250730b.sql first)
  
  DB Impact:    Creates stored procedures and functions
  App Impact:   Provides API for version conflict detection and resolution
*/

PRINT ''
PRINT '================================================='
PRINT 'Creating G_LOCK_FILE optimistic locking procedures'
PRINT '================================================='
PRINT ''

BEGIN TRY
    -- Create CHECK_LOCK_VERSION_CONFLICT function
    PRINT 'Creating CHECK_LOCK_VERSION_CONFLICT function...';
    
    IF OBJECT_ID('dbo.CHECK_LOCK_VERSION_CONFLICT', 'FN') IS NOT NULL
        DROP FUNCTION dbo.CHECK_LOCK_VERSION_CONFLICT;
    
    EXEC('
    CREATE FUNCTION dbo.CHECK_LOCK_VERSION_CONFLICT(
      @lock_pk BIGINT,
      @expected_version BIGINT
    ) RETURNS INT
    AS
    BEGIN
      DECLARE @current_version BIGINT;
      DECLARE @result INT;
      
      -- Get current version
      SELECT @current_version = VERSION_NUMBER
      FROM G_LOCK_FILE 
      WHERE G_LOCK_FILE_PK = @lock_pk;
      
      -- Return codes:
      -- 0 = No conflict (versions match)
      -- 1 = Version conflict detected
      -- -1 = Record not found
      
      IF @current_version IS NULL
        SET @result = -1; -- Record not found
      ELSE IF @current_version != @expected_version
        SET @result = 1;  -- Conflict detected
      ELSE
        SET @result = 0;  -- No conflict
      
      RETURN @result;
    END');
    
    PRINT 'CHECK_LOCK_VERSION_CONFLICT function created successfully.';
    
    -- Create GET_LOCK_VERSION_INFO procedure
    PRINT 'Creating GET_LOCK_VERSION_INFO procedure...';
    
    IF OBJECT_ID('dbo.GET_LOCK_VERSION_INFO', 'P') IS NOT NULL
        DROP PROCEDURE dbo.GET_LOCK_VERSION_INFO;
    
    EXEC('
    CREATE PROCEDURE dbo.GET_LOCK_VERSION_INFO
      @lock_pk BIGINT,
      @version_number BIGINT OUTPUT,
      @last_modified_date DATETIME2 OUTPUT,
      @last_modified_by NVARCHAR(8) OUTPUT,
      @lock_by NVARCHAR(8) OUTPUT,
      @session_id NVARCHAR(100) OUTPUT
    AS
    BEGIN
      SET NOCOUNT ON;
      
      SELECT 
        @version_number = VERSION_NUMBER,
        @last_modified_date = LAST_MODIFIED_DATE,
        @last_modified_by = LAST_MODIFIED_BY,
        @lock_by = LOCK_BY,
        @session_id = SESSION_ID
      FROM G_LOCK_FILE 
      WHERE G_LOCK_FILE_PK = @lock_pk;
      
      -- If no record found, all outputs will be NULL
      IF @@ROWCOUNT = 0
      BEGIN
        SET @version_number = NULL;
        SET @last_modified_date = NULL;
        SET @last_modified_by = NULL;
        SET @lock_by = NULL;
        SET @session_id = NULL;
      END
    END');
    
    PRINT 'GET_LOCK_VERSION_INFO procedure created successfully.';
    
    -- Create RESOLVE_LOCK_CONFLICT procedure
    PRINT 'Creating RESOLVE_LOCK_CONFLICT procedure...';
    
    IF OBJECT_ID('dbo.RESOLVE_LOCK_CONFLICT', 'P') IS NOT NULL
        DROP PROCEDURE dbo.RESOLVE_LOCK_CONFLICT;
    
    EXEC('
    CREATE PROCEDURE dbo.RESOLVE_LOCK_CONFLICT
      @lock_pk BIGINT,
      @expected_version BIGINT,
      @new_lock_by NVARCHAR(8),
      @new_session_id NVARCHAR(100),
      @conflict_resolution NVARCHAR(10), -- ''FORCE'', ''MERGE'', ''REFRESH''
      @result INT OUTPUT, -- 0=success, 1=conflict, -1=error
      @new_version BIGINT OUTPUT,
      @error_message NVARCHAR(500) OUTPUT
    AS
    BEGIN
      SET NOCOUNT ON;
      SET XACT_ABORT ON;
      
      DECLARE @current_version BIGINT;
      DECLARE @rows_updated INT;
      DECLARE @conflict_detected BIT = 0;
      
      -- Initialize output parameters
      SET @result = -1;
      SET @new_version = NULL;
      SET @error_message = NULL;
      
      BEGIN TRY
        -- Check for version conflict
        SELECT @current_version = VERSION_NUMBER
        FROM G_LOCK_FILE 
        WHERE G_LOCK_FILE_PK = @lock_pk;
        
        IF @current_version IS NULL
        BEGIN
          SET @result = -1;
          SET @error_message = ''Record not found'';
          RETURN;
        END
        
        IF @current_version != @expected_version
          SET @conflict_detected = 1;
        
        -- Handle conflict resolution
        IF @conflict_detected = 1 AND @conflict_resolution != ''FORCE''
        BEGIN
          SET @result = 1; -- Conflict detected
          SET @error_message = ''Version conflict: expected '' + CAST(@expected_version AS VARCHAR(10)) + 
                              '' but found '' + CAST(@current_version AS VARCHAR(10));
          RETURN;
        END
        
        BEGIN TRANSACTION;
        
        -- Perform update based on resolution strategy
        IF @conflict_resolution = ''FORCE''
        BEGIN
          -- Force update regardless of version
          UPDATE G_LOCK_FILE 
          SET 
            LOCK_BY = @new_lock_by,
            SESSION_ID = @new_session_id,
            LAST_MODIFIED_BY = @new_lock_by,
            LOCK_DATE = GETDATE()
          WHERE G_LOCK_FILE_PK = @lock_pk;
        END
        ELSE
        BEGIN
          -- Normal update with version check
          UPDATE G_LOCK_FILE 
          SET 
            LOCK_BY = @new_lock_by,
            SESSION_ID = @new_session_id,
            LAST_MODIFIED_BY = @new_lock_by,
            LOCK_DATE = GETDATE()
          WHERE G_LOCK_FILE_PK = @lock_pk 
            AND VERSION_NUMBER = @expected_version;
        END
        
        SET @rows_updated = @@ROWCOUNT;
        
        IF @rows_updated = 1
        BEGIN
          -- Get the new version number (trigger will have incremented it)
          SELECT @new_version = VERSION_NUMBER
          FROM G_LOCK_FILE 
          WHERE G_LOCK_FILE_PK = @lock_pk;
          
          SET @result = 0; -- Success
          COMMIT TRANSACTION;
        END
        ELSE
        BEGIN
          SET @result = 1; -- Conflict or no rows updated
          SET @error_message = ''Update failed - possible version conflict'';
          ROLLBACK TRANSACTION;
        END
        
      END TRY
      BEGIN CATCH
        IF @@TRANCOUNT > 0
          ROLLBACK TRANSACTION;
          
        SET @result = -1;
        SET @error_message = ''Error: '' + ERROR_MESSAGE();
      END CATCH
    END');
    
    PRINT 'RESOLVE_LOCK_CONFLICT procedure created successfully.';
    
    -- Test stored procedures
    PRINT 'Testing stored procedures...';
    
    DECLARE @testPK BIGINT;
    DECLARE @testVersion BIGINT;
    DECLARE @testResult INT;
    
    -- Find a test record
    SELECT TOP 1 @testPK = G_LOCK_FILE_PK, @testVersion = VERSION_NUMBER
    FROM G_LOCK_FILE;
    
    IF @testPK IS NOT NULL
    BEGIN
        -- Test CHECK_LOCK_VERSION_CONFLICT function
        SELECT @testResult = dbo.CHECK_LOCK_VERSION_CONFLICT(@testPK, @testVersion);
        
        IF @testResult = 0
        BEGIN
            PRINT 'Stored procedure test PASSED: Version conflict check working correctly.';
        END
        ELSE
        BEGIN
            PRINT 'Stored procedure test FAILED: Unexpected result ' + CAST(@testResult AS VARCHAR(10));
        END
    END
    ELSE
    BEGIN
        PRINT 'Stored procedure test skipped: No test data available.';
    END
    
    PRINT '';
    PRINT '=============================================='
    PRINT 'G_LOCK_FILE optimistic locking procedures'
    PRINT 'created successfully.'
    PRINT '=============================================='
    PRINT '';
    
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;
        
    DECLARE @ErrorMessage NVARCHAR(4000);
    DECLARE @ErrorSeverity INT;
    DECLARE @ErrorState INT;
    
    SELECT 
        @ErrorMessage = ERROR_MESSAGE(),
        @ErrorSeverity = ERROR_SEVERITY(),
        @ErrorState = ERROR_STATE();
    
    PRINT 'ERROR creating stored procedures:';
    PRINT @ErrorMessage;
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO