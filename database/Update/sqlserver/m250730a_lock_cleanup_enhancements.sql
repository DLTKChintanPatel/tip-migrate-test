-- LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
-- Lock Cleanup Service Database Enhancements
-- SQL Server Version

-- Add indexes for better performance of lock cleanup operations
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_G_LOCK_FILE_CLEANUP_ORPHANED')
BEGIN
    CREATE INDEX IX_G_LOCK_FILE_CLEANUP_ORPHANED ON G_LOCK_FILE (LOCK_DATE, RECORD_LOCKED, SESSION_ID)
    INCLUDE (LOCK_BY, MODULE_CODE, BUSINESS_UNIT, LOCK_SN);
    PRINT 'Created index IX_G_LOCK_FILE_CLEANUP_ORPHANED';
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_G_LOCK_FILE_SESSION_CLEANUP')
BEGIN
    CREATE INDEX IX_G_LOCK_FILE_SESSION_CLEANUP ON G_LOCK_FILE (SESSION_ID, RECORD_LOCKED, LOCK_DATE)
    INCLUDE (LOCK_BY, MODULE_CODE, BUSINESS_UNIT, LOCK_SN);
    PRINT 'Created index IX_G_LOCK_FILE_SESSION_CLEANUP';
END

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_G_LOCK_FILE_MODULE_BUSINESS_UNIT')
BEGIN
    CREATE INDEX IX_G_LOCK_FILE_MODULE_BUSINESS_UNIT ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED)
    INCLUDE (LOCK_SN, LOCK_BY, LOCK_DATE, SESSION_ID);
    PRINT 'Created index IX_G_LOCK_FILE_MODULE_BUSINESS_UNIT';
END

-- Create stored procedure for efficient orphaned lock cleanup
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_cleanup_orphaned_locks')
BEGIN
    DROP PROCEDURE sp_cleanup_orphaned_locks;
END
GO

CREATE PROCEDURE sp_cleanup_orphaned_locks
    @threshold_minutes INT = 30,
    @batch_size INT = 100,
    @max_deletions INT = 1000
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @threshold_date DATETIME;
    DECLARE @deleted_count INT = 0;
    DECLARE @total_deleted INT = 0;
    
    -- Calculate threshold date
    SET @threshold_date = DATEADD(MINUTE, -@threshold_minutes, GETUTCDATE());
    
    PRINT 'Starting orphaned lock cleanup with threshold: ' + CAST(@threshold_date AS VARCHAR(50));
    
    -- Clean up locks in batches
    WHILE @total_deleted < @max_deletions
    BEGIN
        DELETE TOP(@batch_size) FROM G_LOCK_FILE 
        WHERE LOCK_DATE < @threshold_date 
        AND RECORD_LOCKED = 'T'
        AND (SESSION_ID IS NULL OR SESSION_ID NOT IN (
            SELECT DISTINCT SESSION_ID FROM AC_LOGGED_IN_USERS WHERE SESSION_ID IS NOT NULL
        ));
        
        SET @deleted_count = @@ROWCOUNT;
        SET @total_deleted = @total_deleted + @deleted_count;
        
        IF @deleted_count = 0
            BREAK;
            
        PRINT 'Deleted ' + CAST(@deleted_count AS VARCHAR(10)) + ' orphaned locks (Total: ' + CAST(@total_deleted AS VARCHAR(10)) + ')';
        
        -- Prevent infinite loops
        IF @deleted_count < @batch_size
            BREAK;
    END
    
    PRINT 'Orphaned lock cleanup completed. Total deleted: ' + CAST(@total_deleted AS VARCHAR(10));
    
    RETURN @total_deleted;
END
GO

-- Create stored procedure for session-based lock cleanup
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'sp_cleanup_session_locks')
BEGIN
    DROP PROCEDURE sp_cleanup_session_locks;
END
GO

CREATE PROCEDURE sp_cleanup_session_locks
    @session_id NVARCHAR(255) = NULL,
    @user_id NVARCHAR(255) = NULL,
    @business_unit NVARCHAR(255) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @deleted_count INT = 0;
    
    -- Build dynamic WHERE clause based on parameters
    DECLARE @sql NVARCHAR(MAX) = 'DELETE FROM G_LOCK_FILE WHERE RECORD_LOCKED = ''T''';
    
    IF @session_id IS NOT NULL
        SET @sql = @sql + ' AND SESSION_ID = @session_id';
        
    IF @user_id IS NOT NULL
        SET @sql = @sql + ' AND LOCK_BY = @user_id';
        
    IF @business_unit IS NOT NULL
        SET @sql = @sql + ' AND BUSINESS_UNIT = @business_unit';
    
    EXEC sp_executesql @sql, 
        N'@session_id NVARCHAR(255), @user_id NVARCHAR(255), @business_unit NVARCHAR(255)',
        @session_id, @user_id, @business_unit;
    
    SET @deleted_count = @@ROWCOUNT;
    
    PRINT 'Session lock cleanup completed. Deleted: ' + CAST(@deleted_count AS VARCHAR(10)) + ' locks';
    
    RETURN @deleted_count;
END
GO

-- Create function to get lock health metrics
IF EXISTS (SELECT * FROM sys.objects WHERE type = 'FN' AND name = 'fn_get_lock_health_metrics')
BEGIN
    DROP FUNCTION fn_get_lock_health_metrics;
END
GO

CREATE FUNCTION fn_get_lock_health_metrics()
RETURNS TABLE
AS
RETURN
(
    SELECT 
        COUNT(*) as total_active_locks,
        COUNT(CASE WHEN LOCK_DATE < DATEADD(MINUTE, -30, GETUTCDATE()) THEN 1 END) as orphaned_locks,
        COUNT(CASE WHEN LOCK_DATE < DATEADD(HOUR, -1, GETUTCDATE()) THEN 1 END) as stale_locks,
        COUNT(DISTINCT MODULE_CODE) as modules_with_locks,
        COUNT(DISTINCT LOCK_BY) as users_with_locks,
        COUNT(DISTINCT BUSINESS_UNIT) as business_units_with_locks,
        AVG(DATEDIFF(MINUTE, LOCK_DATE, GETUTCDATE())) as avg_lock_age_minutes,
        MAX(LOCK_DATE) as newest_lock_date,
        MIN(LOCK_DATE) as oldest_lock_date
    FROM G_LOCK_FILE 
    WHERE RECORD_LOCKED = 'T'
);
GO

-- Create view for lock statistics
IF EXISTS (SELECT * FROM sys.views WHERE name = 'v_lock_statistics')
BEGIN
    DROP VIEW v_lock_statistics;
END
GO

CREATE VIEW v_lock_statistics AS
SELECT 
    MODULE_CODE,
    BUSINESS_UNIT,
    LOCK_BY,
    COUNT(*) as lock_count,
    MIN(LOCK_DATE) as first_lock_date,
    MAX(LOCK_DATE) as last_lock_date,
    AVG(DATEDIFF(MINUTE, LOCK_DATE, GETUTCDATE())) as avg_lock_duration_minutes
FROM G_LOCK_FILE 
WHERE RECORD_LOCKED = 'T'
GROUP BY MODULE_CODE, BUSINESS_UNIT, LOCK_BY;
GO

-- Create scheduled job for automatic cleanup (SQL Server Agent)
-- Note: This would typically be created through SQL Server Management Studio or T-SQL job scripts
-- This is a template for reference

/*
-- Template for SQL Server Agent Job
USE msdb;
GO

EXEC dbo.sp_add_job
    @job_name = N'TIP_Lock_Cleanup_Orphaned';

EXEC sp_add_jobstep
    @job_name = N'TIP_Lock_Cleanup_Orphaned',
    @step_name = N'Cleanup_Orphaned_Locks',
    @command = N'EXEC sp_cleanup_orphaned_locks @threshold_minutes=30, @batch_size=100, @max_deletions=1000',
    @database_name = N'TipQA';

EXEC dbo.sp_add_schedule
    @schedule_name = N'Every_15_Minutes',
    @freq_type = 4,
    @freq_interval = 1,
    @freq_subday_type = 4,
    @freq_subday_interval = 15;

EXEC sp_attach_schedule
    @job_name = N'TIP_Lock_Cleanup_Orphaned',
    @schedule_name = N'Every_15_Minutes';

EXEC dbo.sp_add_jobserver
    @job_name = N'TIP_Lock_Cleanup_Orphaned';
*/

PRINT 'Lock cleanup database enhancements completed successfully';
GO