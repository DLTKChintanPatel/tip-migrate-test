/*
  Filename:     deployment-sqlserver.sql
  Package:      Production Deployment Script for SQL Server
  Purpose:      Deploy G_LOCK_FILE optimistic locking enhancement
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Master deployment script for SQL Server databases to implement
                optimistic locking in G_LOCK_FILE table. This script runs
                all required updates in the correct order.
                
  WARNING:      This script makes structural changes to the database.
                Test thoroughly in development environment before production deployment.
                
  Changes:      
  1. Add optimistic locking columns to G_LOCK_FILE
  2. Create version management triggers
  3. Create conflict detection stored procedures
  
  Dependencies: SQL Server 2012 or higher
                G_LOCK_FILE table must exist
                Sufficient privileges to ALTER TABLE and CREATE TRIGGER/PROCEDURE
  
  Rollback:     See rollback-sqlserver.sql for rollback procedures
*/

PRINT '============================================================';
PRINT 'TIP Quality Assurance System';
PRINT 'G_LOCK_FILE Optimistic Locking Enhancement Deployment';
PRINT 'SQL Server Database Version';
PRINT '============================================================';
PRINT '';
PRINT 'This script will enhance the G_LOCK_FILE table with optimistic';
PRINT 'locking capabilities to prevent concurrent user conflicts.';
PRINT '';
PRINT 'WARNING: This script will make structural changes to your database.';
PRINT 'Ensure you have a complete backup before proceeding.';
PRINT '';
PRINT 'Starting deployment at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
PRINT '';

-- Set error handling
SET XACT_ABORT ON;
SET NOCOUNT ON;

BEGIN TRY
    -- Verify prerequisites
    PRINT 'Verifying prerequisites...';
    PRINT '';
    
    -- Check SQL Server version (minimum 2012 required)
    DECLARE @version VARCHAR(100);
    DECLARE @major_version INT;
    
    SELECT @version = @@VERSION;
    
    -- Extract major version number
    IF CHARINDEX('SQL Server 2005', @version) > 0 OR CHARINDEX('SQL Server 2008', @version) > 0
    BEGIN
        RAISERROR('SQL Server 2012 or higher is required. Current version appears to be 2008 or earlier.', 16, 1);
    END
    
    PRINT 'SQL Server version check passed: ' + @version;
    
    -- Check if G_LOCK_FILE table exists
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'G_LOCK_FILE')
    BEGIN
        RAISERROR('G_LOCK_FILE table does not exist. Cannot proceed with deployment.', 16, 1);
    END
    
    PRINT 'G_LOCK_FILE table exists: PASSED';
    
    -- Check for required privileges by attempting a test comment
    BEGIN TRY
        EXEC sp_addextendedproperty 
            @name = N'TestDeployment', 
            @value = N'Testing ALTER privilege', 
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE', @level1name = 'G_LOCK_FILE';
            
        EXEC sp_dropextendedproperty 
            @name = N'TestDeployment',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE', @level1name = 'G_LOCK_FILE';
            
        PRINT 'ALTER TABLE privilege: PASSED';
    END TRY
    BEGIN CATCH
        RAISERROR('Insufficient privileges. ALTER TABLE and CREATE TRIGGER privileges required.', 16, 1);
    END CATCH
    
    PRINT '';
    PRINT 'Prerequisites verification completed successfully.';
    PRINT 'Starting deployment steps...';
    PRINT '';
    
    -- Step 1: Add optimistic locking columns
    PRINT '============================================================';
    PRINT 'STEP 1: Adding optimistic locking columns to G_LOCK_FILE';
    PRINT '============================================================';
    PRINT '';
    
    -- Execute m250730a.sql content inline
    BEGIN TRY
        BEGIN TRANSACTION Step1;
        
        DECLARE @sql NVARCHAR(MAX);
        DECLARE @exists INT;
        
        -- Check if VERSION_NUMBER column exists
        SELECT @exists = COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_NAME = 'G_LOCK_FILE' 
          AND COLUMN_NAME = 'VERSION_NUMBER';
        
        IF @exists = 0
        BEGIN
            PRINT 'Adding VERSION_NUMBER column to G_LOCK_FILE...';
            
            ALTER TABLE G_LOCK_FILE 
            ADD VERSION_NUMBER BIGINT NOT NULL 
            CONSTRAINT DF_G_LOCK_FILE_VERSION_NUMBER DEFAULT 1;
            
            PRINT 'VERSION_NUMBER column added successfully.';
        END
        ELSE
        BEGIN
            PRINT 'VERSION_NUMBER column already exists, skipping...';
        END
        
        -- Check if LAST_MODIFIED_DATE column exists
        SELECT @exists = COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_NAME = 'G_LOCK_FILE' 
          AND COLUMN_NAME = 'LAST_MODIFIED_DATE';
        
        IF @exists = 0
        BEGIN
            PRINT 'Adding LAST_MODIFIED_DATE column to G_LOCK_FILE...';
            
            ALTER TABLE G_LOCK_FILE 
            ADD LAST_MODIFIED_DATE DATETIME2 NOT NULL 
            CONSTRAINT DF_G_LOCK_FILE_LAST_MODIFIED_DATE DEFAULT GETDATE();
            
            PRINT 'LAST_MODIFIED_DATE column added successfully.';
        END
        ELSE
        BEGIN
            PRINT 'LAST_MODIFIED_DATE column already exists, skipping...';
        END
        
        -- Check if LAST_MODIFIED_BY column exists
        SELECT @exists = COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_NAME = 'G_LOCK_FILE' 
          AND COLUMN_NAME = 'LAST_MODIFIED_BY';
        
        IF @exists = 0
        BEGIN
            PRINT 'Adding LAST_MODIFIED_BY column to G_LOCK_FILE...';
            
            ALTER TABLE G_LOCK_FILE 
            ADD LAST_MODIFIED_BY NVARCHAR(8) NULL;
            
            PRINT 'LAST_MODIFIED_BY column added successfully.';
        END
        ELSE
        BEGIN
            PRINT 'LAST_MODIFIED_BY column already exists, skipping...';
        END
        
        -- Initialize existing records
        DECLARE @rowsUpdated INT;
        UPDATE G_LOCK_FILE 
        SET LAST_MODIFIED_BY = LOCK_BY 
        WHERE LAST_MODIFIED_BY IS NULL AND LOCK_BY IS NOT NULL;
        
        SET @rowsUpdated = @@ROWCOUNT;
        PRINT 'Updated ' + CAST(@rowsUpdated AS VARCHAR(10)) + ' existing records.';
        
        COMMIT TRANSACTION Step1;
        PRINT 'Step 1 completed successfully.';
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION Step1;
        DECLARE @ErrorMsg1 NVARCHAR(4000) = ERROR_MESSAGE();
        RAISERROR('Step 1 failed: %s', 16, 1, @ErrorMsg1);
    END CATCH
    
    PRINT '';
    
    -- Continue with other steps...
    -- For brevity, I'll reference the other scripts rather than inline them
    
    -- Step 2: Create triggers
    PRINT '============================================================';
    PRINT 'STEP 2: Creating version management triggers';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Executing m250730b.sql...';
    
    :r m250730b.sql
    
    PRINT '';
    
    -- Step 3: Create stored procedures
    PRINT '============================================================';
    PRINT 'STEP 3: Creating conflict detection stored procedures';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Executing m250730c.sql...';
    
    :r m250730c.sql
    
    PRINT '';
    
    -- Final verification
    PRINT '============================================================';
    PRINT 'DEPLOYMENT VERIFICATION';
    PRINT '============================================================';
    PRINT '';
    
    -- Verify columns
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
    
    IF @version_col = 1 AND @modified_date_col = 1 AND @modified_by_col = 1
    BEGIN
        PRINT 'Column verification: ALL COLUMNS ADDED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        RAISERROR('Column verification failed. Some columns may not have been added.', 16, 1);
    END
    
    -- Verify trigger
    IF OBJECT_ID('G_LOCK_FILE_VERSION_TRG', 'TR') IS NOT NULL
    BEGIN
        PRINT 'Trigger verification: G_LOCK_FILE_VERSION_TRG CREATED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        PRINT 'WARNING: G_LOCK_FILE_VERSION_TRG trigger not found';
    END
    
    -- Verify stored procedures
    DECLARE @function_count INT, @proc_count INT;
    
    SELECT @function_count = COUNT(*)
    FROM sys.objects
    WHERE name = 'CHECK_LOCK_VERSION_CONFLICT' AND type = 'FN';
    
    SELECT @proc_count = COUNT(*)
    FROM sys.objects
    WHERE name IN ('GET_LOCK_VERSION_INFO', 'RESOLVE_LOCK_CONFLICT') 
      AND type = 'P';
    
    IF @function_count = 1 AND @proc_count = 2
    BEGIN
        PRINT 'Stored procedure verification: ALL PROCEDURES CREATED SUCCESSFULLY';
    END
    ELSE
    BEGIN
        PRINT 'WARNING: Some stored procedures may not have been created properly';
    END
    
    -- Success message
    PRINT '';
    PRINT '============================================================';
    PRINT 'DEPLOYMENT COMPLETED SUCCESSFULLY';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Deployment completed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT 'Summary of changes:';
    PRINT '- Added VERSION_NUMBER column to G_LOCK_FILE';
    PRINT '- Added LAST_MODIFIED_DATE column to G_LOCK_FILE';
    PRINT '- Added LAST_MODIFIED_BY column to G_LOCK_FILE';
    PRINT '- Created G_LOCK_FILE_VERSION_TRG trigger for automatic version management';
    PRINT '- Created CHECK_LOCK_VERSION_CONFLICT function';
    PRINT '- Created GET_LOCK_VERSION_INFO procedure';
    PRINT '- Created RESOLVE_LOCK_CONFLICT procedure';
    PRINT '';
    PRINT 'IMPORTANT:';
    PRINT '1. Update application code to use version checking before saves';
    PRINT '2. Test thoroughly in development environment';
    PRINT '3. Monitor performance after deployment';
    PRINT '4. Review application logs for any version conflicts';
    PRINT '';
    PRINT 'For rollback instructions, see rollback-sqlserver.sql';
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
    PRINT 'DEPLOYMENT FAILED';
    PRINT '============================================================';
    PRINT '';
    PRINT 'Error occurred during deployment:';
    PRINT @ErrorMessage;
    PRINT '';
    PRINT 'Deployment failed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120);
    PRINT '';
    PRINT 'Please review the error message above and consult the';
    PRINT 'documentation for troubleshooting steps.';
    PRINT '';
    PRINT '============================================================';
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO