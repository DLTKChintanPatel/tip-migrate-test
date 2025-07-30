/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Implement NC record locking system to prevent concurrent user overwrites
 New Objects: NC_LOCKS table, triggers, procedures, indexes, views
*/

PRINT 'Execute s250730a.sql - NC Record Locking System Implementation'

-- Check if table already exists
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'NC_LOCKS')
BEGIN
    PRINT 'Creating NC_LOCKS table...'
    
    CREATE TABLE [NC_LOCKS] (
        [LOCK_ID]         NUMERIC(10,0)   IDENTITY(1,1) NOT NULL,
        [NC_ID]           NUMERIC(10,0)   NOT NULL,
        [USER_ID]         NVARCHAR(50)    NOT NULL,
        [SESSION_ID]      NVARCHAR(100)   NOT NULL,
        [LOCK_TIMESTAMP]  DATETIME        NOT NULL,
        [SERVER_ID]       NVARCHAR(50)    NULL,
        [LOCK_TYPE]       NVARCHAR(10)    NOT NULL DEFAULT 'EDIT',
        [EXPIRES_AT]      DATETIME        NOT NULL,
        [CREATED_BY]      NVARCHAR(50)    NOT NULL,
        [CREATED_DATE]    DATETIME        NOT NULL DEFAULT GETDATE(),
        [LAST_HEARTBEAT]  DATETIME        NOT NULL DEFAULT GETDATE(),
        [STATUS]          NVARCHAR(10)    NOT NULL DEFAULT 'ACTIVE',
        [NC_LOCKS_PK]     NUMERIC(10,0)   IDENTITY(1,1) NOT NULL,
        
        CONSTRAINT [PK_NC_LOCKS] PRIMARY KEY ([LOCK_ID]),
        CONSTRAINT [UK_NC_LOCKS_NC_USER] UNIQUE ([NC_ID], [USER_ID]),
        CONSTRAINT [CK_NC_LOCKS_LOCK_TYPE] CHECK ([LOCK_TYPE] IN ('EDIT', 'VIEW', 'ADMIN')),
        CONSTRAINT [CK_NC_LOCKS_STATUS] CHECK ([STATUS] IN ('ACTIVE', 'EXPIRED', 'RELEASED')),
        CONSTRAINT [FK_NC_LOCKS_NONCONFORM] FOREIGN KEY ([NC_ID]) REFERENCES [NONCONFORM]([NCSN])
    );
    
    PRINT 'NC_LOCKS table created successfully'
END
ELSE
BEGIN
    PRINT 'NC_LOCKS table already exists'
END
GO

-- Create indexes for performance optimization
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_NC_ID')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_NC_ID] ON [NC_LOCKS]([NC_ID]);
    PRINT 'Created index IDX_NC_LOCKS_NC_ID'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_USER_ID')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_USER_ID] ON [NC_LOCKS]([USER_ID]);
    PRINT 'Created index IDX_NC_LOCKS_USER_ID'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_SESSION_ID')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_SESSION_ID] ON [NC_LOCKS]([SESSION_ID]);
    PRINT 'Created index IDX_NC_LOCKS_SESSION_ID'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_EXPIRES_AT')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_EXPIRES_AT] ON [NC_LOCKS]([EXPIRES_AT]);
    PRINT 'Created index IDX_NC_LOCKS_EXPIRES_AT'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_STATUS')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_STATUS] ON [NC_LOCKS]([STATUS]);
    PRINT 'Created index IDX_NC_LOCKS_STATUS'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_TIMESTAMP')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_TIMESTAMP] ON [NC_LOCKS]([LOCK_TIMESTAMP]);
    PRINT 'Created index IDX_NC_LOCKS_TIMESTAMP'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_HEARTBEAT')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_HEARTBEAT] ON [NC_LOCKS]([LAST_HEARTBEAT]);
    PRINT 'Created index IDX_NC_LOCKS_HEARTBEAT'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_NC_STATUS')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_NC_STATUS] ON [NC_LOCKS]([NC_ID], [STATUS]);
    PRINT 'Created composite index IDX_NC_LOCKS_NC_STATUS'
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_USER_STATUS')
BEGIN
    CREATE NONCLUSTERED INDEX [IDX_NC_LOCKS_USER_STATUS] ON [NC_LOCKS]([USER_ID], [STATUS]);
    PRINT 'Created composite index IDX_NC_LOCKS_USER_STATUS'
END
GO

-- Create trigger for automatic EXPIRES_AT calculation
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'TRG_NC_LOCKS_EXPIRES')
BEGIN
    DROP TRIGGER [TRG_NC_LOCKS_EXPIRES]
    PRINT 'Dropped existing TRG_NC_LOCKS_EXPIRES trigger'
END

CREATE TRIGGER [TRG_NC_LOCKS_EXPIRES]
ON [NC_LOCKS]
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE nc
    SET EXPIRES_AT = CASE 
        WHEN i.LOCK_TYPE = 'EDIT' THEN DATEADD(MINUTE, 30, i.LOCK_TIMESTAMP)
        WHEN i.LOCK_TYPE = 'VIEW' THEN DATEADD(MINUTE, 15, i.LOCK_TIMESTAMP)
        WHEN i.LOCK_TYPE = 'ADMIN' THEN DATEADD(MINUTE, 60, i.LOCK_TIMESTAMP)
        ELSE DATEADD(MINUTE, 30, i.LOCK_TIMESTAMP)
    END
    FROM [NC_LOCKS] nc
    INNER JOIN inserted i ON nc.LOCK_ID = i.LOCK_ID
    WHERE nc.EXPIRES_AT IS NULL OR nc.EXPIRES_AT != CASE 
        WHEN i.LOCK_TYPE = 'EDIT' THEN DATEADD(MINUTE, 30, i.LOCK_TIMESTAMP)
        WHEN i.LOCK_TYPE = 'VIEW' THEN DATEADD(MINUTE, 15, i.LOCK_TIMESTAMP)
        WHEN i.LOCK_TYPE = 'ADMIN' THEN DATEADD(MINUTE, 60, i.LOCK_TIMESTAMP)
        ELSE DATEADD(MINUTE, 30, i.LOCK_TIMESTAMP)
    END;
END;
GO

PRINT 'TRG_NC_LOCKS_EXPIRES trigger created successfully'

-- Create cleanup stored procedure
IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_CLEANUP_EXPIRED_LOCKS')
BEGIN
    DROP PROCEDURE [SP_CLEANUP_EXPIRED_LOCKS]
    PRINT 'Dropped existing SP_CLEANUP_EXPIRED_LOCKS procedure'
END

CREATE PROCEDURE [SP_CLEANUP_EXPIRED_LOCKS]
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @ExpiredCount INT;
    DECLARE @DeletedCount INT;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Mark expired locks
        UPDATE [NC_LOCKS] 
        SET [STATUS] = 'EXPIRED'
        WHERE [STATUS] = 'ACTIVE' 
          AND [EXPIRES_AT] < GETDATE();
          
        SET @ExpiredCount = @@ROWCOUNT;
        
        -- Remove very old expired locks (older than 24 hours)
        DELETE FROM [NC_LOCKS] 
        WHERE [STATUS] = 'EXPIRED' 
          AND [EXPIRES_AT] < DATEADD(HOUR, -24, GETDATE());
          
        SET @DeletedCount = @@ROWCOUNT;
        
        COMMIT TRANSACTION;
        
        PRINT 'NC_LOCKS Cleanup: Marked ' + CAST(@ExpiredCount AS VARCHAR(10)) + ' locks as expired, removed ' + CAST(@DeletedCount AS VARCHAR(10)) + ' old expired locks';
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        PRINT 'NC_LOCKS Cleanup Error: ' + @ErrorMessage;
        
        THROW;
    END CATCH
END;
GO

PRINT 'SP_CLEANUP_EXPIRED_LOCKS procedure created successfully'

-- Create utility functions
IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_IS_LOCK_ACTIVE' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_IS_LOCK_ACTIVE]
    PRINT 'Dropped existing FN_IS_LOCK_ACTIVE function'
END

CREATE FUNCTION [FN_IS_LOCK_ACTIVE](@LockId NUMERIC(10,0))
RETURNS BIT
AS
BEGIN
    DECLARE @IsActive BIT = 0;
    
    SELECT @IsActive = CASE 
        WHEN [STATUS] = 'ACTIVE' AND [EXPIRES_AT] > GETDATE() THEN 1
        ELSE 0
    END
    FROM [NC_LOCKS]
    WHERE [LOCK_ID] = @LockId;
    
    RETURN ISNULL(@IsActive, 0);
END;
GO

PRINT 'FN_IS_LOCK_ACTIVE function created successfully'

-- Create view for active locks
IF EXISTS (SELECT * FROM sys.views WHERE name = 'VW_ACTIVE_NC_LOCKS')
BEGIN
    DROP VIEW [VW_ACTIVE_NC_LOCKS]
    PRINT 'Dropped existing VW_ACTIVE_NC_LOCKS view'
END

CREATE VIEW [VW_ACTIVE_NC_LOCKS]
AS
SELECT 
    [LOCK_ID],
    [NC_ID],
    [USER_ID],
    [SESSION_ID],
    [LOCK_TIMESTAMP],
    [SERVER_ID],
    [LOCK_TYPE],
    [EXPIRES_AT],
    [CREATED_BY],
    [CREATED_DATE],
    [LAST_HEARTBEAT],
    [STATUS],
    DATEDIFF(MINUTE, GETDATE(), [EXPIRES_AT]) AS [MINUTES_UNTIL_EXPIRY]
FROM [NC_LOCKS]
WHERE [STATUS] = 'ACTIVE' 
  AND [EXPIRES_AT] > GETDATE();
GO

PRINT 'VW_ACTIVE_NC_LOCKS view created successfully'

PRINT 'NC Record Locking System Implementation completed successfully'