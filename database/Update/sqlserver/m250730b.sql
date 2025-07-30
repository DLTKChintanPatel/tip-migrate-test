/*
  Filename:     m250730b.sql
  Package:      Database Update for SQL Server
  Purpose:      Create triggers for G_LOCK_FILE optimistic locking
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Create database triggers to automatically manage version
                numbers and timestamps for optimistic locking in G_LOCK_FILE
                
  Changes:      
  - Create G_LOCK_FILE_VERSION_TRG trigger for version management
  - Handle automatic version increment on updates
  - Manage LAST_MODIFIED_DATE automatic updates
  - Set LAST_MODIFIED_BY if not explicitly provided
  
  Dependencies: G_LOCK_FILE table with VERSION_NUMBER, LAST_MODIFIED_DATE, 
                LAST_MODIFIED_BY columns must exist (run m250730a.sql first)
  
  DB Impact:    Creates database trigger
  App Impact:   Transparent - automatic version management
*/

PRINT ''
PRINT '==============================================='
PRINT 'Creating G_LOCK_FILE optimistic locking trigger'
PRINT '==============================================='
PRINT ''

BEGIN TRY
    -- Drop existing trigger if it exists
    IF OBJECT_ID('G_LOCK_FILE_VERSION_TRG', 'TR') IS NOT NULL
    BEGIN
        PRINT 'Dropping existing G_LOCK_FILE_VERSION_TRG trigger...';
        DROP TRIGGER G_LOCK_FILE_VERSION_TRG;
        PRINT 'Existing trigger dropped.';
    END
    ELSE
    BEGIN
        PRINT 'No existing trigger to drop.';
    END
    
    PRINT 'Creating G_LOCK_FILE_VERSION_TRG trigger...';
    
    EXEC('
    CREATE TRIGGER G_LOCK_FILE_VERSION_TRG
      ON G_LOCK_FILE
      AFTER UPDATE
    AS
    BEGIN
      SET NOCOUNT ON;
      
      -- Prevent recursive triggers
      IF @@ROWCOUNT = 0 RETURN;
      
      -- Check if this is a trigger-initiated update (avoid infinite recursion)
      IF UPDATE(VERSION_NUMBER) AND UPDATE(LAST_MODIFIED_DATE)
        RETURN;
      
      -- Update version number, timestamp, and user for modified records
      UPDATE g
      SET 
        VERSION_NUMBER = ISNULL(g.VERSION_NUMBER, 0) + 1,
        LAST_MODIFIED_DATE = GETDATE(),
        LAST_MODIFIED_BY = COALESCE(i.LAST_MODIFIED_BY, i.LOCK_BY, g.LAST_MODIFIED_BY)
      FROM G_LOCK_FILE g
      INNER JOIN inserted i ON g.G_LOCK_FILE_PK = i.G_LOCK_FILE_PK
      WHERE NOT (UPDATE(VERSION_NUMBER) AND UPDATE(LAST_MODIFIED_DATE)); -- Avoid recursive updates
      
      -- Optional: Log version changes for audit (uncomment if needed)
      /*
      INSERT INTO G_AUDIT_LOG (
        TABLE_NAME, 
        RECORD_ID, 
        OLD_VERSION, 
        NEW_VERSION, 
        MODIFIED_BY, 
        MODIFIED_DATE
      )
      SELECT 
        ''G_LOCK_FILE'',
        i.G_LOCK_FILE_PK,
        ISNULL(d.VERSION_NUMBER, 0),
        ISNULL(i.VERSION_NUMBER, 0) + 1,
        COALESCE(i.LAST_MODIFIED_BY, i.LOCK_BY),
        GETDATE()
      FROM inserted i
      INNER JOIN deleted d ON i.G_LOCK_FILE_PK = d.G_LOCK_FILE_PK;
      */
    END');
    
    PRINT 'G_LOCK_FILE_VERSION_TRG trigger created successfully.';
    
    -- Test trigger functionality
    PRINT 'Testing trigger functionality...';
    
    DECLARE @testPK BIGINT;
    DECLARE @versionBefore BIGINT;
    DECLARE @versionAfter BIGINT;
    DECLARE @testResult NVARCHAR(100);
    
    -- Find a test record
    SELECT TOP 1 @testPK = G_LOCK_FILE_PK, @versionBefore = VERSION_NUMBER
    FROM G_LOCK_FILE;
    
    IF @testPK IS NOT NULL
    BEGIN
        BEGIN TRANSACTION TestTrigger;
        
        -- Update the record to test trigger (no-op update)
        UPDATE G_LOCK_FILE 
        SET RECORD_LOCKED = RECORD_LOCKED
        WHERE G_LOCK_FILE_PK = @testPK;
        
        -- Check if version was incremented
        SELECT @versionAfter = VERSION_NUMBER
        FROM G_LOCK_FILE 
        WHERE G_LOCK_FILE_PK = @testPK;
        
        IF @versionAfter = @versionBefore + 1
        BEGIN
            SET @testResult = 'PASSED: Version incremented from ' + 
                             CAST(@versionBefore AS VARCHAR(10)) + ' to ' + 
                             CAST(@versionAfter AS VARCHAR(10));
            PRINT 'Trigger test ' + @testResult;
        END
        ELSE
        BEGIN
            SET @testResult = 'FAILED: Version should be ' + 
                             CAST(@versionBefore + 1 AS VARCHAR(10)) + ' but got ' + 
                             CAST(@versionAfter AS VARCHAR(10));
            PRINT 'Trigger test ' + @testResult;
        END
        
        -- Rollback test changes
        ROLLBACK TRANSACTION TestTrigger;
    END
    ELSE
    BEGIN
        PRINT 'Trigger test skipped: No test data available in G_LOCK_FILE table.';
    END
    
    PRINT '';
    PRINT '=============================================='
    PRINT 'G_LOCK_FILE optimistic locking trigger'
    PRINT 'created successfully.'
    PRINT '=============================================='
    PRINT '';
    
END TRY
BEGIN CATCH
    DECLARE @ErrorMessage NVARCHAR(4000);
    DECLARE @ErrorSeverity INT;
    DECLARE @ErrorState INT;
    
    SELECT 
        @ErrorMessage = ERROR_MESSAGE(),
        @ErrorSeverity = ERROR_SEVERITY(),
        @ErrorState = ERROR_STATE();
    
    PRINT 'ERROR creating trigger:';
    PRINT @ErrorMessage;
    
    -- Check if required columns exist
    IF @ErrorMessage LIKE '%Invalid column name%'
    BEGIN
        PRINT 'Required columns (VERSION_NUMBER, LAST_MODIFIED_DATE, LAST_MODIFIED_BY) may not exist.';
        PRINT 'Please run m250730a.sql first to add the required columns.';
    END
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO