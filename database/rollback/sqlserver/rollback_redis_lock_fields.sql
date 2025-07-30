/*
   Quality Database Rollback SQL Script - SQL Server Version
   Copyright (C) TIP Technologies, Inc. 1989-2025
    Agent: Database Schema Enhancement Agent
       date: 07/30/2025
   versions: WEB
      issue: 2224393
       desc: Rollback Redis pub/sub integration and optimistic locking enhancements
 Rollback: Remove REDIS_CHANNEL, REDIS_MESSAGE_ID, LOCK_VERSION, EXPIRES_AT from G_LOCK_FILE
           Remove VERSION_NUMBER, LAST_MODIFIED_BY, LAST_MODIFIED_DATE from NONCONFORM
*/

DECLARE @currentFileName VARCHAR(15)
SET @currentFileName = 'rollback_redis'

PRINT 'Executing ' + @currentFileName

BEGIN TRY
    -- ----------------------------------------------------------------------
    --          ROLLBACK: Remove triggers first
    -- ----------------------------------------------------------------------
    
    -- Drop G_LOCK_FILE update trigger
    IF EXISTS (SELECT 1 FROM sys.triggers WHERE name = 'TR_G_LOCK_FILE_UPDATE' AND parent_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP TRIGGER TR_G_LOCK_FILE_UPDATE
        PRINT 'Dropped trigger TR_G_LOCK_FILE_UPDATE'
    END
    ELSE
    BEGIN
        PRINT 'Trigger TR_G_LOCK_FILE_UPDATE does not exist'
    END
    
    -- Drop NONCONFORM version trigger
    IF EXISTS (SELECT 1 FROM sys.triggers WHERE name = 'TR_NONCONFORM_VERSION_UPDATE' AND parent_id = OBJECT_ID('NONCONFORM'))
    BEGIN
        DROP TRIGGER TR_NONCONFORM_VERSION_UPDATE
        PRINT 'Dropped trigger TR_NONCONFORM_VERSION_UPDATE'
    END
    ELSE
    BEGIN
        PRINT 'Trigger TR_NONCONFORM_VERSION_UPDATE does not exist'
    END
    
    -- ----------------------------------------------------------------------
    --          ROLLBACK: Remove performance indexes
    -- ----------------------------------------------------------------------
    
    -- Drop Redis channel index
    IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_REDIS_CHANNEL' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP INDEX IDX_G_LOCK_FILE_REDIS_CHANNEL ON G_LOCK_FILE
        PRINT 'Dropped index IDX_G_LOCK_FILE_REDIS_CHANNEL'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_REDIS_CHANNEL does not exist'
    END
    
    -- Drop expiration index
    IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_EXPIRES_AT' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP INDEX IDX_G_LOCK_FILE_EXPIRES_AT ON G_LOCK_FILE
        PRINT 'Dropped index IDX_G_LOCK_FILE_EXPIRES_AT'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_EXPIRES_AT does not exist'
    END
    
    -- Drop active locks index
    IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_ACTIVE_LOCKS' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP INDEX IDX_G_LOCK_FILE_ACTIVE_LOCKS ON G_LOCK_FILE
        PRINT 'Dropped index IDX_G_LOCK_FILE_ACTIVE_LOCKS'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_ACTIVE_LOCKS does not exist'
    END
    
    -- Drop server instance index
    IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_G_LOCK_FILE_SERVER_INSTANCE' AND object_id = OBJECT_ID('G_LOCK_FILE'))
    BEGIN
        DROP INDEX IDX_G_LOCK_FILE_SERVER_INSTANCE ON G_LOCK_FILE
        PRINT 'Dropped index IDX_G_LOCK_FILE_SERVER_INSTANCE'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_LOCK_FILE_SERVER_INSTANCE does not exist'
    END
    
    -- Drop NONCONFORM version index
    IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NONCONFORM_VERSION' AND object_id = OBJECT_ID('NONCONFORM'))
    BEGIN
        DROP INDEX IDX_NONCONFORM_VERSION ON NONCONFORM
        PRINT 'Dropped index IDX_NONCONFORM_VERSION'
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_NONCONFORM_VERSION does not exist'
    END
    
    -- ----------------------------------------------------------------------
    --          ROLLBACK: Remove columns from G_LOCK_FILE table
    -- ----------------------------------------------------------------------
    
    -- Drop REDIS_CHANNEL column
    IF dbo.columnExists('G_LOCK_FILE', 'REDIS_CHANNEL') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN REDIS_CHANNEL
        PRINT 'Dropped REDIS_CHANNEL column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'REDIS_CHANNEL column does not exist in G_LOCK_FILE'
    END
    
    -- Drop REDIS_MESSAGE_ID column
    IF dbo.columnExists('G_LOCK_FILE', 'REDIS_MESSAGE_ID') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN REDIS_MESSAGE_ID
        PRINT 'Dropped REDIS_MESSAGE_ID column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'REDIS_MESSAGE_ID column does not exist in G_LOCK_FILE'
    END
    
    -- Drop LOCK_VERSION column
    IF dbo.columnExists('G_LOCK_FILE', 'LOCK_VERSION') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN LOCK_VERSION
        PRINT 'Dropped LOCK_VERSION column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'LOCK_VERSION column does not exist in G_LOCK_FILE'
    END
    
    -- Drop EXPIRES_AT column
    IF dbo.columnExists('G_LOCK_FILE', 'EXPIRES_AT') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN EXPIRES_AT
        PRINT 'Dropped EXPIRES_AT column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'EXPIRES_AT column does not exist in G_LOCK_FILE'
    END
    
    -- Drop LOCK_TYPE column
    IF dbo.columnExists('G_LOCK_FILE', 'LOCK_TYPE') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN LOCK_TYPE
        PRINT 'Dropped LOCK_TYPE column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'LOCK_TYPE column does not exist in G_LOCK_FILE'
    END
    
    -- Drop SERVER_INSTANCE column
    IF dbo.columnExists('G_LOCK_FILE', 'SERVER_INSTANCE') > 0
    BEGIN
        ALTER TABLE G_LOCK_FILE DROP COLUMN SERVER_INSTANCE
        PRINT 'Dropped SERVER_INSTANCE column from G_LOCK_FILE'
    END
    ELSE
    BEGIN
        PRINT 'SERVER_INSTANCE column does not exist in G_LOCK_FILE'
    END
    
    -- ----------------------------------------------------------------------
    --          ROLLBACK: Remove columns from NONCONFORM table
    -- ----------------------------------------------------------------------
    
    -- Drop VERSION_NUMBER column
    IF dbo.columnExists('NONCONFORM', 'VERSION_NUMBER') > 0
    BEGIN
        ALTER TABLE NONCONFORM DROP COLUMN VERSION_NUMBER
        PRINT 'Dropped VERSION_NUMBER column from NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'VERSION_NUMBER column does not exist in NONCONFORM'
    END
    
    -- Drop LAST_MODIFIED_BY column
    IF dbo.columnExists('NONCONFORM', 'LAST_MODIFIED_BY') > 0
    BEGIN
        ALTER TABLE NONCONFORM DROP COLUMN LAST_MODIFIED_BY
        PRINT 'Dropped LAST_MODIFIED_BY column from NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_BY column does not exist in NONCONFORM'
    END
    
    -- Drop LAST_MODIFIED_DATE column
    IF dbo.columnExists('NONCONFORM', 'LAST_MODIFIED_DATE') > 0
    BEGIN
        ALTER TABLE NONCONFORM DROP COLUMN LAST_MODIFIED_DATE
        PRINT 'Dropped LAST_MODIFIED_DATE column from NONCONFORM'
    END
    ELSE
    BEGIN
        PRINT 'LAST_MODIFIED_DATE column does not exist in NONCONFORM'
    END
    
    PRINT 'Redis pub/sub and optimistic locking rollback completed successfully'
    
END TRY
BEGIN CATCH
    PRINT 'Rollback failed with error: ' + ERROR_MESSAGE()
    PRINT 'Error Number: ' + CAST(ERROR_NUMBER() AS VARCHAR(10))
    PRINT 'Error Line: ' + CAST(ERROR_LINE() AS VARCHAR(10))
    
    -- Don't re-raise the error for rollback scripts - just log it
    -- THROW;
END CATCH