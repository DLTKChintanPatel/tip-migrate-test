/*
  Filename:     rollback-sqlserver.sql
  Package:      Rollback Script for SQL Server
  Purpose:      Rollback G_LOCK_FILE optimistic locking enhancement
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Rollback script to remove optimistic locking enhancements
                from G_LOCK_FILE table. Use this script if you need to
                revert the database changes.
                
  WARNING:      This script will permanently remove the optimistic locking
                columns and all version history data. Ensure this is what
                you want before proceeding.
                
  Changes Reverted:      
  - Remove VERSION_NUMBER column from G_LOCK_FILE
  - Remove LAST_MODIFIED_DATE column from G_LOCK_FILE
  - Remove LAST_MODIFIED_BY column from G_LOCK_FILE
  - Drop G_LOCK_FILE_VERSION_TRG trigger
  - Drop optimistic locking stored procedures
  
  Dependencies: SQL Server database with G_LOCK_FILE optimistic locking enhancements
*/

PRINT '============================================================';
PRINT 'TIP Quality Assurance System';
PRINT 'G_LOCK_FILE Optimistic Locking Enhancement ROLLBACK';
PRINT 'SQL Server Database Version';
PRINT '============================================================';
PRINT '';
PRINT 'WARNING: This script will permanently remove optimistic locking';
PRINT 'enhancements from the G_LOCK_FILE table, including all version';
PRINT 'history data.';
PRINT '';
PRINT 'Starting rollback at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
PRINT '';

-- Set error handling
SET XACT_ABORT ON;
SET NOCOUNT ON;

BEGIN TRY
    
    -- Step 1: Drop stored procedures and functions
    PRINT '============================================================';
    PRINT 'STEP 1: Dropping optimistic locking stored procedures';
    PRINT '============================================================';
    PRINT '';
    
    -- Drop CHECK_LOCK_VERSION_CONFLICT function
    PRINT 'Dropping CHECK_LOCK_VERSION_CONFLICT function...';
    
    IF OBJECT_ID('dbo.CHECK_LOCK_VERSION_CONFLICT', 'FN') IS NOT NULL
    BEGIN
        DROP FUNCTION dbo.CHECK_LOCK_VERSION_CONFLICT;
        PRINT 'CHECK_LOCK_VERSION_CONFLICT function dropped successfully.';
    END
    ELSE
    BEGIN
        PRINT 'CHECK_LOCK_VERSION_CONFLICT function does not exist, skipping...';
    END
    
    -- Drop GET_LOCK_VERSION_INFO procedure
    PRINT 'Dropping GET_LOCK_VERSION_INFO procedure...';
    
    IF OBJECT_ID('dbo.GET_LOCK_VERSION_INFO', 'P') IS NOT NULL
    BEGIN
        DROP PROCEDURE dbo.GET_LOCK_VERSION_INFO;
        PRINT 'GET_LOCK_VERSION_INFO procedure dropped successfully.';
    END
    ELSE
    BEGIN
        PRINT 'GET_LOCK_VERSION_INFO procedure does not exist, skipping...';
    END
    
    -- Drop RESOLVE_LOCK_CONFLICT procedure
    PRINT 'Dropping RESOLVE_LOCK_CONFLICT procedure...';
    
    IF OBJECT_ID('dbo.RESOLVE_LOCK_CONFLICT', 'P') IS NOT NULL
    BEGIN
        DROP PROCEDURE dbo.RESOLVE_LOCK_CONFLICT;
        PRINT 'RESOLVE_LOCK_CONFLICT procedure dropped successfully.';
    END
    ELSE
    BEGIN
        PRINT 'RESOLVE_LOCK_CONFLICT procedure does not exist, skipping...';
    END
    
    PRINT '';
    
    -- Step 2: Drop trigger
    PRINT '============================================================';
    PRINT 'STEP 2: Dropping version management trigger';
    PRINT '============================================================';
    PRINT '';
    
    PRINT 'Dropping G_LOCK_FILE_VERSION_TRG trigger...';
    
    IF OBJECT_ID('G_LOCK_FILE_VERSION_TRG', 'TR') IS NOT NULL
    BEGIN
        DROP TRIGGER G_LOCK_FILE_VERSION_TRG;
        PRINT 'G_LOCK_FILE_VERSION_TRG trigger dropped successfully.';
    END
    ELSE
    BEGIN
        PRINT 'G_LOCK_FILE_VERSION_TRG trigger does not exist, skipping...';
    END
    
    PRINT '';
    
    -- Step 3: Drop columns
    PRINT '============================================================';
    PRINT 'STEP 3: Removing optimistic locking columns from G_LOCK_FILE';
    PRINT '============================================================';
    PRINT '';
    
    BEGIN TRANSACTION DropColumns;
    
    -- Check and drop VERSION_NUMBER column
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'VERSION_NUMBER')
    BEGIN
        PRINT 'Removing VERSION_NUMBER column...';
        
        -- Drop default constraint first if it exists
        DECLARE @constraintName NVARCHAR(128);
        SELECT @constraintName = dc.name
        FROM sys.default_constraints dc
        INNER JOIN sys.columns c ON dc.parent_column_id = c.column_id
        INNER JOIN sys.tables t ON dc.parent_object_id = t.object_id
        WHERE t.name = 'G_LOCK_FILE' AND c.name = 'VERSION_NUMBER';
        
        IF @constraintName IS NOT NULL
        BEGIN
            EXEC('ALTER TABLE G_LOCK_FILE DROP CONSTRAINT ' + @constraintName);
            PRINT 'Dropped default constraint: ' + @constraintName;
        END
        
        ALTER TABLE G_LOCK_FILE DROP COLUMN VERSION_NUMBER;
        PRINT 'VERSION_NUMBER column removed successfully.';
    END
    ELSE
    BEGIN
        PRINT 'VERSION_NUMBER column does not exist, skipping...';
    END
    
    -- Check and drop LAST_MODIFIED_DATE column
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_DATE')
    BEGIN
        PRINT 'Removing LAST_MODIFIED_DATE column...';
        
        -- Drop default constraint first if it exists
        SET @constraintName = NULL;
        SELECT @constraintName = dc.name
        FROM sys.default_constraints dc
        INNER JOIN sys.columns c ON dc.parent_column_id = c.column_id
        INNER JOIN sys.tables t ON dc.parent_object_id = t.object_id
        WHERE t.name = 'G_LOCK_FILE' AND c.name = 'LAST_MODIFIED_DATE';
        
        IF @constraintName IS NOT NULL
        BEGIN
            EXEC('ALTER TABLE G_LOCK_FILE DROP CONSTRAINT ' + @constraintName);
            PRINT 'Dropped default constraint: ' + @constraintName;
        END
        
        ALTER TABLE G_LOCK_FILE DROP COLUMN LAST_MODIFIED_DATE;
        PRINT 'LAST_MODIFIED_DATE column removed successfully.';
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_DATE column does not exist, skipping...';
    END
    
    -- Check and drop LAST_MODIFIED_BY column
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
               WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_BY')
    BEGIN
        PRINT 'Removing LAST_MODIFIED_BY column...';
        
        ALTER TABLE G_LOCK_FILE DROP COLUMN LAST_MODIFIED_BY;
        PRINT 'LAST_MODIFIED_BY column removed successfully.';
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_BY column does not exist, skipping...';
    END
    
    COMMIT TRANSACTION DropColumns;
    
    PRINT '';
    
    -- Verification
    PRINT '============================================================';
    PRINT 'ROLLBACK VERIFICATION';
    PRINT '============================================================';
    PRINT '';
    
    -- Verify columns were removed
    DECLARE @version_col INT, @modified_date_col INT, @modified_by_col INT;
    
    SELECT @version_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'VERSION_NUMBER';
    
    SELECT @modified_date_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_DATE';
    
    SELECT @modified_by_col = COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_BY';
    
    IF @version_col = 0 AND @modified_date_col = 0 AND @modified_by_col = 0
    BEGIN
        PRINT 'Column verification: ALL COLUMNS REMOVED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        PRINT 'WARNING: Some columns may not have been removed:';
        IF @version_col > 0
            PRINT '- VERSION_NUMBER column still exists';
        IF @modified_date_col > 0
            PRINT '- LAST_MODIFIED_DATE column still exists';
        IF @modified_by_col > 0
            PRINT '- LAST_MODIFIED_BY column still exists';
    END
    
    -- Verify trigger was removed
    IF OBJECT_ID('G_LOCK_FILE_VERSION_TRG', 'TR') IS NULL
    BEGIN
        PRINT 'Trigger verification: G_LOCK_FILE_VERSION_TRG REMOVED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        PRINT 'WARNING: G_LOCK_FILE_VERSION_TRG trigger still exists';
    END
    
    -- Verify stored procedures were removed
    DECLARE @function_count INT, @proc_count INT;
    
    SELECT @function_count = COUNT(*)
    FROM sys.objects
    WHERE name = 'CHECK_LOCK_VERSION_CONFLICT' AND type = 'FN';
    
    SELECT @proc_count = COUNT(*)
    FROM sys.objects
    WHERE name IN ('GET_LOCK_VERSION_INFO', 'RESOLVE_LOCK_CONFLICT') 
      AND type = 'P';
    
    IF @function_count = 0 AND @proc_count = 0
    BEGIN
        PRINT 'Stored procedure verification: ALL PROCEDURES REMOVED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        PRINT 'WARNING: Some stored procedures may still exist:';
        IF @function_count > 0
            PRINT '- CHECK_LOCK_VERSION_CONFLICT function still exists';
        IF @proc_count > 0
            PRINT '- Some procedures (GET_LOCK_VERSION_INFO, RESOLVE_LOCK_CONFLICT) still exist';
    END
    
    -- Success message
    PRINT '';
    PRINT '============================================================';
    PRINT 'ROLLBACK COMPLETED SUCCESSFULLY';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Rollback completed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT 'Summary of changes reverted:';
    PRINT '- Removed VERSION_NUMBER column from G_LOCK_FILE';
    PRINT '- Removed LAST_MODIFIED_DATE column from G_LOCK_FILE';
    PRINT '- Removed LAST_MODIFIED_BY column from G_LOCK_FILE';
    PRINT '- Dropped G_LOCK_FILE_VERSION_TRG trigger';
    PRINT '- Dropped CHECK_LOCK_VERSION_CONFLICT function';
    PRINT '- Dropped GET_LOCK_VERSION_INFO procedure';
    PRINT '- Dropped RESOLVE_LOCK_CONFLICT procedure';
    PRINT '';
    PRINT 'IMPORTANT:';
    PRINT '1. All version history data has been permanently lost';
    PRINT '2. Application code using optimistic locking will need to be reverted';
    PRINT '3. The G_LOCK_FILE table is now back to its original structure';
    PRINT '4. Monitor applications for any errors related to missing columns';
    PRINT '';
    PRINT '============================================================';
    
END TRY
BEGIN CATCH
    -- Error handling
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;
        
    DECLARE @ErrorMessage NVARCHAR(4000);
    DECLARE @ErrorSeverity INT;
    DECLARE @ErrorState INT;
    
    SELECT 
        @ErrorMessage = ERROR_MESSAGE(),
        @ErrorSeverity = ERROR_SEVERITY(),
        @ErrorState = ERROR_STATE();
    
    PRINT '';
    PRINT '============================================================';
    PRINT 'ROLLBACK FAILED';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Error occurred during rollback:';
    PRINT @ErrorMessage;
    PRINT '';
    PRINT 'Rollback failed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT 'Please review the error message above and manually verify';
    PRINT 'which components were successfully removed.';
    PRINT '';
    PRINT '============================================================';
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO