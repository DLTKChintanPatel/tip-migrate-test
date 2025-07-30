/*
   Quality Database Modification SQL Script - SQL Server Version
   Copyright (C) TIP Technologies, Inc. 1989-2025
    Agent: Database Schema Enhancement Agent
       date: 07/30/2025
   versions: WEB
      issue: 2224393
       desc: Enhance G_LOCK_FILE table for Redis pub/sub integration and add optimistic locking support
 New Fields: REDIS_CHANNEL, REDIS_MESSAGE_ID, LOCK_VERSION, EXPIRES_AT for G_LOCK_FILE
             VERSION_NUMBER for NONCONFORM table (optimistic locking)
*/

DECLARE @res INT
DECLARE @ex INT
DECLARE @currentFileName VARCHAR(15)
DECLARE @version VARCHAR(10)

SET @currentFileName = 'redis_enh'
SET @version = '11.0.0.1'

EXEC @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version
IF @res = 0
BEGIN
    PRINT 'Executing ' + @currentFileName
    
    -- ----------------------------------------------------------------------
    --          Enhance G_LOCK_FILE table for Redis pub/sub integration
    -- ----------------------------------------------------------------------
    
    -- Add REDIS_CHANNEL column for pub/sub channel identification
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'REDIS_CHANNEL')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD REDIS_CHANNEL NVARCHAR(100) NULL
        PRINT 'Added REDIS_CHANNEL column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'REDIS_CHANNEL column already exists in G_LOCK_FILE'
    END
    
    -- Add REDIS_MESSAGE_ID column for tracking Redis messages
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'REDIS_MESSAGE_ID')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD REDIS_MESSAGE_ID NVARCHAR(100) NULL
        PRINT 'Added REDIS_MESSAGE_ID column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'REDIS_MESSAGE_ID column already exists in G_LOCK_FILE'
    END
    
    -- Add LOCK_VERSION column for optimistic locking
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'LOCK_VERSION')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD LOCK_VERSION BIGINT NOT NULL DEFAULT 1
        PRINT 'Added LOCK_VERSION column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'LOCK_VERSION column already exists in G_LOCK_FILE'
    END
    
    -- Add EXPIRES_AT column for lock expiration
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'EXPIRES_AT')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD EXPIRES_AT DATETIME2 NULL
        PRINT 'Added EXPIRES_AT column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'EXPIRES_AT column already exists in G_LOCK_FILE'
    END
    
    -- Add LOCK_TYPE column to distinguish between local and distributed locks
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'LOCK_TYPE')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD LOCK_TYPE NVARCHAR(20) NOT NULL DEFAULT 'LOCAL'
        PRINT 'Added LOCK_TYPE column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'LOCK_TYPE column already exists in G_LOCK_FILE'
    END
    
    -- Add SERVER_INSTANCE column to track which server instance created the lock
    SET @ex = dbo.columnExists('G_LOCK_FILE', 'SERVER_INSTANCE')
    IF @ex = 0
    BEGIN
        ALTER TABLE G_LOCK_FILE ADD SERVER_INSTANCE NVARCHAR(50) NULL
        PRINT 'Added SERVER_INSTANCE column to G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'SERVER_INSTANCE column already exists in G_LOCK_FILE'
    END
    
    -- ----------------------------------------------------------------------
    --          Add optimistic locking support to NONCONFORM table
    -- ----------------------------------------------------------------------
    
    -- Add VERSION_NUMBER column for optimistic locking
    SET @ex = dbo.columnExists('NONCONFORM', 'VERSION_NUMBER')
    IF @ex = 0
    BEGIN
        ALTER TABLE NONCONFORM ADD VERSION_NUMBER BIGINT NOT NULL DEFAULT 1
        PRINT 'Added VERSION_NUMBER column to NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'VERSION_NUMBER column already exists in NONCONFORM'
    END
    
    -- Add LAST_MODIFIED_BY column to track who made the last change
    SET @ex = dbo.columnExists('NONCONFORM', 'LAST_MODIFIED_BY')
    IF @ex = 0
    BEGIN
        ALTER TABLE NONCONFORM ADD LAST_MODIFIED_BY NVARCHAR(8) NULL
        PRINT 'Added LAST_MODIFIED_BY column to NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_BY column already exists in NONCONFORM'
    END
    
    -- Add LAST_MODIFIED_DATE column for tracking modification timestamp
    SET @ex = dbo.columnExists('NONCONFORM', 'LAST_MODIFIED_DATE')
    IF @ex = 0
    BEGIN
        ALTER TABLE NONCONFORM ADD LAST_MODIFIED_DATE DATETIME2 NULL DEFAULT GETDATE()
        PRINT 'Added LAST_MODIFIED_DATE column to NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_DATE column already exists in NONCONFORM'
    END
    
    -- ----------------------------------------------------------------------
    --          Create performance indexes for lock queries
    -- ----------------------------------------------------------------------
    
    -- Index for Redis channel queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_REDIS_CHANNEL' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_G_LOCK_FILE_REDIS_CHANNEL ON G_LOCK_FILE (REDIS_CHANNEL)
        PRINT 'Created index IDX_G_LOCK_FILE_REDIS_CHANNEL'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_REDIS_CHANNEL already exists'
    END
    
    -- Index for lock expiration queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_EXPIRES_AT' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_G_LOCK_FILE_EXPIRES_AT ON G_LOCK_FILE (EXPIRES_AT)
        PRINT 'Created index IDX_G_LOCK_FILE_EXPIRES_AT'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_EXPIRES_AT already exists'
    END
    
    -- Composite index for active lock queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_ACTIVE_LOCKS' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_G_LOCK_FILE_ACTIVE_LOCKS ON G_LOCK_FILE (RECORD_LOCKED, BUSINESS_UNIT, LOCK_SN)
        PRINT 'Created index IDX_G_LOCK_FILE_ACTIVE_LOCKS'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_ACTIVE_LOCKS already exists'
    END
    
    -- Index for server instance queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_SERVER_INSTANCE' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_G_LOCK_FILE_SERVER_INSTANCE ON G_LOCK_FILE (SERVER_INSTANCE, LOCK_TYPE)
        PRINT 'Created index IDX_G_LOCK_FILE_SERVER_INSTANCE'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_SERVER_INSTANCE already exists'
    END
    
    -- Index for NONCONFORM optimistic locking
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NONCONFORM_VERSION' AND object_id = OBJECT_ID('NONCONFORM'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NONCONFORM_VERSION ON NONCONFORM (NCSN, VERSION_NUMBER)
        PRINT 'Created index IDX_NONCONFORM_VERSION'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_NONCONFORM_VERSION already exists'
    END
    
    -- ----------------------------------------------------------------------
    --          Create or update triggers for new fields
    -- ----------------------------------------------------------------------
    
    -- Drop existing trigger if it exists
    IF EXISTS (SELECT 1 FROM sys.triggers WHERE name = 'TR_G_LOCK_FILE_UPDATE' AND parent_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP TRIGGER TR_G_LOCK_FILE_UPDATE
    END
    
    -- Create trigger for G_LOCK_FILE updates
    EXEC('
    CREATE TRIGGER TR_G_LOCK_FILE_UPDATE
    ON G_LOCK_FILE
    AFTER UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;
        
        -- Increment version on UPDATE
        UPDATE G_LOCK_FILE 
        SET LOCK_VERSION = ISNULL(d.LOCK_VERSION, 0) + 1,
            REDIS_CHANNEL = CASE 
                WHEN G_LOCK_FILE.LOCK_TYPE = ''DISTRIBUTED'' AND G_LOCK_FILE.REDIS_CHANNEL IS NULL 
                THEN ''lock_record'' 
                ELSE G_LOCK_FILE.REDIS_CHANNEL 
            END
        FROM G_LOCK_FILE
        INNER JOIN deleted d ON G_LOCK_FILE.G_LOCK_FILE_PK = d.G_LOCK_FILE_PK
        WHERE G_LOCK_FILE.G_LOCK_FILE_PK IN (SELECT G_LOCK_FILE_PK FROM inserted);
    END')
    PRINT 'Created TR_G_LOCK_FILE_UPDATE trigger'
    
    -- Drop existing NONCONFORM trigger if it exists
    IF EXISTS (SELECT 1 FROM sys.triggers WHERE name = 'TR_NONCONFORM_VERSION_UPDATE' AND parent_id = OBJECT_ID('NONCONFORM'))
    BEGIN
        DROP TRIGGER TR_NONCONFORM_VERSION_UPDATE
    END
    
    -- Create trigger for NONCONFORM version updates
    EXEC('
    CREATE TRIGGER TR_NONCONFORM_VERSION_UPDATE
    ON NONCONFORM
    AFTER UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;
        
        -- Increment version and update timestamp on UPDATE
        UPDATE NONCONFORM 
        SET VERSION_NUMBER = ISNULL(d.VERSION_NUMBER, 0) + 1,
            LAST_MODIFIED_DATE = GETDATE()
        FROM NONCONFORM
        INNER JOIN deleted d ON NONCONFORM.NCSN = d.NCSN
        WHERE NONCONFORM.NCSN IN (SELECT NCSN FROM inserted);
    END')
    PRINT 'Created TR_NONCONFORM_VERSION_UPDATE trigger'
    
    -- ----------------------------------------------------------------------
    --          Update existing data with default values
    -- ----------------------------------------------------------------------
    
    -- Set default LOCK_VERSION for existing records
    BEGIN TRY
        UPDATE G_LOCK_FILE SET LOCK_VERSION = 1 WHERE LOCK_VERSION IS NULL OR LOCK_VERSION = 0
        PRINT 'Updated existing G_LOCK_FILE records with default LOCK_VERSION'
    END TRY
    BEGIN CATCH
        PRINT 'Error updating G_LOCK_FILE LOCK_VERSION: ' + ERROR_MESSAGE()
    END CATCH
    
    -- Set default VERSION_NUMBER for existing NONCONFORM records
    BEGIN TRY
        UPDATE NONCONFORM SET VERSION_NUMBER = 1 WHERE VERSION_NUMBER IS NULL OR VERSION_NUMBER = 0
        PRINT 'Updated existing NONCONFORM records with default VERSION_NUMBER'
    END TRY
    BEGIN CATCH
        PRINT 'Error updating NONCONFORM VERSION_NUMBER: ' + ERROR_MESSAGE()
    END CATCH
    
    PRINT 'Redis pub/sub and optimistic locking enhancements completed successfully'
    
    EXEC update_end_step @p_update_filename = @currentFileName
END
ELSE
BEGIN
    PRINT 'Skipped ' + @currentFileName
END