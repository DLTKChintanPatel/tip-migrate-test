/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create database triggers for automatic lock cleanup and maintenance
*/

-- Trigger to automatically clean up locks when NC records are deleted
-- This ensures referential integrity and prevents orphaned locks
GO
CREATE OR ALTER TRIGGER TRG_NC_LOCKS_CLEANUP_ON_DELETE
ON NONCONFORM
AFTER DELETE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Remove any locks associated with the NC being deleted
    DELETE NC_LOCKS 
    FROM NC_LOCKS l
    INNER JOIN deleted d ON l.NC_ID = d.NCSN;
END
GO

-- Trigger to automatically update LAST_ACTIVITY when NC records are modified
-- This helps detect active editing sessions
CREATE OR ALTER TRIGGER TRG_NC_LOCKS_UPDATE_ACTIVITY
ON NONCONFORM
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update last activity for any existing lock on modified NCs
    UPDATE NC_LOCKS 
    SET LAST_ACTIVITY = GETUTCDATE()
    FROM NC_LOCKS l
    INNER JOIN inserted i ON l.NC_ID = i.NCSN;
END
GO

-- Trigger to validate lock data integrity
-- Ensures lock records are properly formatted and valid
CREATE OR ALTER TRIGGER TRG_NC_LOCKS_VALIDATE
ON NC_LOCKS
INSTEAD OF INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @nc_exists INT;
    DECLARE @max_session_length INT = 100;
    DECLARE @max_user_length INT = 50;
    
    -- Check for invalid data in inserted/updated records
    IF EXISTS (
        SELECT 1 FROM inserted i
        LEFT JOIN NONCONFORM n ON i.NC_ID = n.NCSN
        WHERE n.NCSN IS NULL
    )
    BEGIN
        RAISERROR('NC_ID does not exist in NONCONFORM table', 16, 1);
        RETURN;
    END
    
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE USER_ID IS NULL OR LEN(LTRIM(RTRIM(USER_ID))) = 0
    )
    BEGIN
        RAISERROR('USER_ID cannot be null or empty', 16, 1);
        RETURN;
    END
    
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE SESSION_ID IS NULL OR LEN(LTRIM(RTRIM(SESSION_ID))) = 0
    )
    BEGIN
        RAISERROR('SESSION_ID cannot be null or empty', 16, 1);
        RETURN;
    END
    
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE LOCK_TYPE IS NULL OR LOCK_TYPE NOT IN ('EDIT', 'VIEW', 'EXCLUSIVE')
    )
    BEGIN
        RAISERROR('LOCK_TYPE must be EDIT, VIEW, or EXCLUSIVE', 16, 1);
        RETURN;
    END
    
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE LEN(USER_ID) > @max_user_length
    )
    BEGIN
        RAISERROR('USER_ID exceeds maximum length of 50 characters', 16, 1);
        RETURN;
    END
    
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE LEN(SESSION_ID) > @max_session_length
    )
    BEGIN
        RAISERROR('SESSION_ID exceeds maximum length of 100 characters', 16, 1);
        RETURN;
    END
    
    -- Handle INSERT operations
    IF EXISTS (SELECT 1 FROM inserted) AND NOT EXISTS (SELECT 1 FROM deleted)
    BEGIN
        INSERT INTO NC_LOCKS (
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TIMESTAMP,
            LAST_ACTIVITY,
            LOCK_TYPE
        )
        SELECT 
            NC_ID,
            USER_ID,
            SESSION_ID,
            ISNULL(LOCK_TIMESTAMP, GETUTCDATE()),
            ISNULL(LAST_ACTIVITY, GETUTCDATE()),
            LOCK_TYPE
        FROM inserted;
    END
    
    -- Handle UPDATE operations
    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
    BEGIN
        UPDATE NC_LOCKS
        SET 
            NC_ID = i.NC_ID,
            USER_ID = i.USER_ID,
            SESSION_ID = i.SESSION_ID,
            LOCK_TIMESTAMP = ISNULL(i.LOCK_TIMESTAMP, GETUTCDATE()),
            LAST_ACTIVITY = CASE 
                WHEN i.LAST_ACTIVITY < i.LOCK_TIMESTAMP THEN i.LOCK_TIMESTAMP
                ELSE ISNULL(i.LAST_ACTIVITY, GETUTCDATE())
            END,
            LOCK_TYPE = i.LOCK_TYPE
        FROM NC_LOCKS l
        INNER JOIN inserted i ON l.LOCK_ID = i.LOCK_ID;
    END
END
GO

-- Create audit table for logging lock operations
CREATE TABLE NC_LOCKS_AUDIT (
    AUDIT_ID        INT IDENTITY(1,1)   NOT NULL,
    OPERATION       VARCHAR(20)         NOT NULL,
    NC_ID           INT                 NOT NULL,
    USER_ID         VARCHAR(50)         NOT NULL,
    SESSION_ID      VARCHAR(100)        NOT NULL,
    LOCK_TYPE       VARCHAR(20),
    OPERATION_TIME  DATETIME2           NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT PK_NC_LOCKS_AUDIT PRIMARY KEY (AUDIT_ID)
);
GO

-- Audit trigger for NC_LOCKS operations
CREATE OR ALTER TRIGGER TRG_NC_LOCKS_AUDIT
ON NC_LOCKS
AFTER INSERT, DELETE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Log INSERT operations (lock acquisition)
    IF EXISTS (SELECT 1 FROM inserted) AND NOT EXISTS (SELECT 1 FROM deleted)
    BEGIN
        INSERT INTO NC_LOCKS_AUDIT (
            OPERATION,
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TYPE,
            OPERATION_TIME
        )
        SELECT 
            'ACQUIRE',
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TYPE,
            GETUTCDATE()
        FROM inserted;
    END
    
    -- Log DELETE operations (lock release)
    IF EXISTS (SELECT 1 FROM deleted) AND NOT EXISTS (SELECT 1 FROM inserted)
    BEGIN
        INSERT INTO NC_LOCKS_AUDIT (
            OPERATION,
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TYPE,
            OPERATION_TIME
        )
        SELECT 
            'RELEASE',
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TYPE,
            GETUTCDATE()
        FROM deleted;
    END
END
GO

-- Create a view for easy monitoring of current locks
CREATE OR ALTER VIEW V_NC_LOCKS_STATUS AS
SELECT 
    l.NC_ID,
    l.USER_ID,
    l.SESSION_ID,
    l.LOCK_TYPE,
    l.LOCK_TIMESTAMP,
    l.LAST_ACTIVITY,
    DATEDIFF(MINUTE, l.LAST_ACTIVITY, GETUTCDATE()) AS MINUTES_SINCE_ACTIVITY,
    CASE 
        WHEN DATEDIFF(MINUTE, l.LAST_ACTIVITY, GETUTCDATE()) > 30 THEN 'EXPIRED'
        WHEN DATEDIFF(MINUTE, l.LAST_ACTIVITY, GETUTCDATE()) > 15 THEN 'WARNING'
        ELSE 'ACTIVE'
    END AS LOCK_STATUS,
    n.NC_STATUS,
    n.NC_PN,
    n.NCNUMBER
FROM NC_LOCKS l
LEFT JOIN NONCONFORM n ON l.NC_ID = n.NCSN;
GO

-- Add extended properties for audit table documentation
EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Audit trail for NC lock operations',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS_AUDIT';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Real-time view of current NC locks with status information',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'VIEW', @level1name = N'V_NC_LOCKS_STATUS';

-- Create a SQL Server Agent Job for automatic cleanup (if SQL Server Agent is available)
-- This job runs every 15 minutes to clean locks older than 30 minutes
IF EXISTS (SELECT 1 FROM msdb.dbo.sysjobs WHERE name = 'NC_LOCKS_CLEANUP_JOB')
BEGIN
    EXEC msdb.dbo.sp_delete_job @job_name = 'NC_LOCKS_CLEANUP_JOB';
END

-- Note: This job creation requires SQL Server Agent and appropriate permissions
-- It should be created by DBA or system administrator
/*
EXEC msdb.dbo.sp_add_job
    @job_name = 'NC_LOCKS_CLEANUP_JOB',
    @description = 'Automatically clean up expired NC locks (older than 30 minutes)';

EXEC msdb.dbo.sp_add_jobstep
    @job_name = 'NC_LOCKS_CLEANUP_JOB',
    @step_name = 'Cleanup Expired Locks',
    @command = 'DECLARE @cleaned INT; EXEC CLEANUP_EXPIRED_LOCKS @timeout_minutes = 30, @locks_cleaned = @cleaned OUTPUT;',
    @database_name = 'TIP_Quality'; -- Adjust database name as needed

EXEC msdb.dbo.sp_add_schedule
    @schedule_name = 'Every_15_Minutes',
    @freq_type = 4, -- Daily
    @freq_interval = 1,
    @freq_subday_type = 4, -- Minutes
    @freq_subday_interval = 15;

EXEC msdb.dbo.sp_attach_schedule
    @job_name = 'NC_LOCKS_CLEANUP_JOB',
    @schedule_name = 'Every_15_Minutes';

EXEC msdb.dbo.sp_add_jobserver
    @job_name = 'NC_LOCKS_CLEANUP_JOB';
*/