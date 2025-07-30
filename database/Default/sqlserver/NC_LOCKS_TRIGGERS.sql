PRINT 'execute NC_LOCKS_TRIGGERS.sql'

-- SQL Server triggers and cleanup procedures for NC_LOCKS table

-- Trigger to automatically set EXPIRES_AT based on LOCK_TYPE
CREATE TRIGGER [TRG_NC_LOCKS_EXPIRES]
ON [NC_LOCKS]
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update EXPIRES_AT based on lock type for newly inserted/updated records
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

-- Stored procedure for periodic cleanup of expired locks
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
        
        -- Log cleanup activity
        PRINT 'NC_LOCKS Cleanup: Marked ' + CAST(@ExpiredCount AS VARCHAR(10)) + ' locks as expired, removed ' + CAST(@DeletedCount AS VARCHAR(10)) + ' old expired locks';
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        -- Log error
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        PRINT 'NC_LOCKS Cleanup Error: ' + @ErrorMessage;
        
        -- Re-raise the error
        THROW;
    END CATCH
END;
GO

-- Create SQL Server Agent Job for periodic cleanup (to be run by DBA)
-- This script creates the job definition - actual job creation requires SQL Agent
/*
EXEC msdb.dbo.sp_add_job
    @job_name = N'NC_LOCKS_Cleanup_Job',
    @description = N'Cleanup expired NC locks every 5 minutes';

EXEC msdb.dbo.sp_add_jobstep
    @job_name = N'NC_LOCKS_Cleanup_Job',
    @step_name = N'Cleanup_Expired_Locks',
    @command = N'EXEC SP_CLEANUP_EXPIRED_LOCKS;',
    @database_name = N'YourDatabaseName';

EXEC msdb.dbo.sp_add_schedule
    @schedule_name = N'Every_5_Minutes',
    @freq_type = 4,
    @freq_interval = 1,
    @freq_subday_type = 4,
    @freq_subday_interval = 5;

EXEC msdb.dbo.sp_attach_schedule
    @job_name = N'NC_LOCKS_Cleanup_Job',
    @schedule_name = N'Every_5_Minutes';

EXEC msdb.dbo.sp_add_jobserver
    @job_name = N'NC_LOCKS_Cleanup_Job';
*/

-- Function to check if a lock is still active (not expired)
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

-- View to show only active (non-expired) locks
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