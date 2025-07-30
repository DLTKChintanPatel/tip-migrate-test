/*
  Filename:     m250730a.sql
  Package:      Database Update for SQL Server
  Purpose:      Add optimistic locking columns to G_LOCK_FILE table
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Enhance G_LOCK_FILE table with optimistic locking support
                to prevent concurrent user conflicts (Ticket: 2224393)
                
  Changes:      
  - Add VERSION_NUMBER column for optimistic locking
  - Add LAST_MODIFIED_DATE column for audit trail
  - Add LAST_MODIFIED_BY column for audit trail
  
  Dependencies: G_LOCK_FILE table must exist
  
  DB Impact:    Schema change - adds 3 new columns
  App Impact:   Backward compatible - all new columns have defaults
*/

PRINT ''
PRINT '================================================'
PRINT 'Add optimistic locking columns to G_LOCK_FILE'
PRINT '================================================'
PRINT ''

BEGIN TRY
    BEGIN TRANSACTION;
    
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
    
    -- Initialize existing records with default values
    PRINT 'Initializing existing records with default values...';
    
    DECLARE @rowsUpdated INT;
    
    UPDATE G_LOCK_FILE 
    SET LAST_MODIFIED_BY = LOCK_BY 
    WHERE LAST_MODIFIED_BY IS NULL 
      AND LOCK_BY IS NOT NULL;
    
    SET @rowsUpdated = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowsUpdated AS VARCHAR(10)) + ' existing records with LAST_MODIFIED_BY values.';
    
    COMMIT TRANSACTION;
    
    PRINT '';
    PRINT '=============================================='
    PRINT 'G_LOCK_FILE optimistic locking enhancement'
    PRINT 'completed successfully.'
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
    
    PRINT 'ERROR occurred during G_LOCK_FILE enhancement:';
    PRINT @ErrorMessage;
    
    RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO