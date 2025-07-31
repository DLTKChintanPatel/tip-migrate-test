/*
   TIP Database Performance Optimization - SQL Server Database Tuning Parameters
   Agent 9: Database Performance Optimization Agent
   
   Focus: SQL Server-specific database parameters for optimal concurrent access and lock operations
   Date: 2025-07-31
   
   Description: Configures SQL Server database parameters to optimize performance for the TIP system's
   concurrent user access patterns and high-frequency lock operations. These parameters address
   the specific requirements described in ticket 2224393.
*/

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

PRINT 'Executing SQL Server database performance tuning parameters'

-- ----------------------------------------------------------------------
-- MEMORY AND BUFFER POOL OPTIMIZATIONS
-- ----------------------------------------------------------------------

PRINT 'Configuring memory parameters for lock operations...'

-- Buffer pool extension for improved cache hit ratio
-- Note: These are recommendations for DBA to implement at database level
PRINT 'RECOMMENDED DBA ACTION: ALTER SERVER CONFIGURATION SET BUFFER POOL EXTENSION ON (FILENAME = ''C:\TIP\BufferPoolExtension.BPE'', SIZE = 2GB);'

-- Maximum server memory configuration for concurrent operations
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''max server memory (MB)'', 4096; RECONFIGURE;'

-- Minimum memory per query for complex lock operations
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''min memory per query (KB)'', 2048; RECONFIGURE;'

-- ----------------------------------------------------------------------
-- LOCK AND CONCURRENCY OPTIMIZATIONS
-- ----------------------------------------------------------------------

PRINT 'Configuring concurrency parameters...'

-- Lock timeout for G_LOCK_FILE operations (30 seconds)
PRINT 'RECOMMENDED DBA ACTION: SET LOCK_TIMEOUT 30000;'

-- Deadlock priority for lock operations
PRINT 'RECOMMENDED DBA ACTION: SET DEADLOCK_PRIORITY NORMAL;'

-- Read committed snapshot isolation for better concurrency
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] SET READ_COMMITTED_SNAPSHOT ON;'
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] SET ALLOW_SNAPSHOT_ISOLATION ON;'

-- ----------------------------------------------------------------------
-- CONNECTION AND SESSION OPTIMIZATIONS
-- ----------------------------------------------------------------------

PRINT 'Configuring session parameters for connection pooling...'

-- Maximum worker threads for concurrent connections
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''max worker threads'', 500; RECONFIGURE;'

-- User connections limit
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''user connections'', 400; RECONFIGURE;'

-- Remote query timeout for distributed operations
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''remote query timeout (s)'', 600; RECONFIGURE;'

-- ----------------------------------------------------------------------
-- TEMPDB OPTIMIZATIONS FOR LOCK OPERATIONS
-- ----------------------------------------------------------------------

PRINT 'Configuring tempdb parameters...'

-- TempDB file configuration for concurrent operations
PRINT 'RECOMMENDED DBA ACTION: Configure multiple TempDB data files (1 per CPU core up to 8 files)'
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE tempdb MODIFY FILE (NAME = ''tempdev'', SIZE = 2GB, FILEGROWTH = 512MB);'

-- TempDB log file optimization
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE tempdb MODIFY FILE (NAME = ''templog'', SIZE = 512MB, FILEGROWTH = 128MB);'

-- ----------------------------------------------------------------------
-- QUERY OPTIMIZER AND STATISTICS
-- ----------------------------------------------------------------------

PRINT 'Configuring optimizer parameters...'

-- Cost threshold for parallelism
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''cost threshold for parallelism'', 25; RECONFIGURE;'

-- Max degree of parallelism for lock table operations
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''max degree of parallelism'', 4; RECONFIGURE;'

-- Optimize for ad hoc workloads (important for dynamic SQL in lock operations)
PRINT 'RECOMMENDED DBA ACTION: EXEC sp_configure ''optimize for ad hoc workloads'', 1; RECONFIGURE;'

-- ----------------------------------------------------------------------
-- DATABASE FILE OPTIMIZATIONS
-- ----------------------------------------------------------------------

PRINT 'Configuring storage parameters...'

-- Database auto-growth settings
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] MODIFY FILE (NAME = ''TIP'', FILEGROWTH = 512MB);'
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] MODIFY FILE (NAME = ''TIP_Log'', FILEGROWTH = 128MB);'

-- Set initial file sizes to prevent frequent auto-growth
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] MODIFY FILE (NAME = ''TIP'', SIZE = 5GB);'
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] MODIFY FILE (NAME = ''TIP_Log'', SIZE = 1GB);'

-- ----------------------------------------------------------------------
-- PERFORMANCE MONITORING SETUP
-- ----------------------------------------------------------------------

PRINT 'Setting up performance monitoring...'

-- Enable Query Store for performance monitoring
IF NOT EXISTS (SELECT * FROM sys.database_query_store_options WHERE database_id = DB_ID())
BEGIN
    PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] SET QUERY_STORE = ON;'
    PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] SET QUERY_STORE (OPERATION_MODE = READ_WRITE, DATA_FLUSH_INTERVAL_SECONDS = 300);'
END

-- Database compatibility level
PRINT 'RECOMMENDED DBA ACTION: ALTER DATABASE [TIP] SET COMPATIBILITY_LEVEL = 150;' -- SQL Server 2019

-- ----------------------------------------------------------------------
-- LOCK MONITORING AND MAINTENANCE
-- ----------------------------------------------------------------------

-- Create performance monitoring view for G_LOCK_FILE operations
IF NOT EXISTS (SELECT * FROM sys.views WHERE name = 'V_LOCK_PERFORMANCE_STATS')
BEGIN
    EXEC('CREATE VIEW V_LOCK_PERFORMANCE_STATS AS
    SELECT 
        COUNT(*) as total_locks,
        COUNT(CASE WHEN RECORD_LOCKED = ''T'' THEN 1 END) as active_locks,
        COUNT(DISTINCT SESSION_ID) as active_sessions,
        COUNT(DISTINCT LOCK_BY) as active_users,
        COUNT(DISTINCT MODULE_CODE) as active_modules,
        MIN(LOCK_DATE) as oldest_lock,
        MAX(LOCK_DATE) as newest_lock,
        AVG(CASE 
            WHEN RECORD_LOCKED = ''T'' 
            THEN DATEDIFF(MINUTE, LOCK_DATE, GETDATE()) 
            ELSE NULL 
        END) as avg_lock_duration_minutes
    FROM G_LOCK_FILE')
    
    PRINT 'Created performance monitoring view V_LOCK_PERFORMANCE_STATS'
END

-- Create index usage monitoring view
IF NOT EXISTS (SELECT * FROM sys.views WHERE name = 'V_LOCK_INDEX_USAGE')
BEGIN
    EXEC('CREATE VIEW V_LOCK_INDEX_USAGE AS
    SELECT 
        i.name as index_name,
        s.user_seeks,
        s.user_scans,
        s.user_lookups,
        s.user_updates,
        s.last_user_seek,
        s.last_user_scan,
        s.last_user_lookup,
        s.last_user_update
    FROM sys.dm_db_index_usage_stats s
    INNER JOIN sys.indexes i ON s.object_id = i.object_id AND s.index_id = i.index_id
    INNER JOIN sys.tables t ON i.object_id = t.object_id
    WHERE t.name = ''G_LOCK_FILE''')
    
    PRINT 'Created index usage monitoring view V_LOCK_INDEX_USAGE'
END

-- ----------------------------------------------------------------------
-- MAINTENANCE AND CLEANUP PROCEDURES
-- ----------------------------------------------------------------------

-- Create stored procedure for lock cleanup maintenance
IF NOT EXISTS (SELECT * FROM sys.procedures WHERE name = 'sp_CleanupExpiredLocks')
BEGIN
    EXEC('CREATE PROCEDURE sp_CleanupExpiredLocks
        @HoursOld INT = 24,
        @BusinessUnit NVARCHAR(50) = NULL
    AS
    BEGIN
        SET NOCOUNT ON;
        
        DECLARE @CutoffDate DATETIME2 = DATEADD(HOUR, -@HoursOld, GETDATE());
        DECLARE @DeletedCount INT;
        
        DELETE FROM G_LOCK_FILE 
        WHERE LOCK_DATE < @CutoffDate
        AND RECORD_LOCKED = ''F''
        AND (@BusinessUnit IS NULL OR BUSINESS_UNIT = @BusinessUnit);
        
        SET @DeletedCount = @@ROWCOUNT;
        
        PRINT ''Cleaned up '' + CAST(@DeletedCount AS NVARCHAR(10)) + '' expired lock records'';
        
        -- Update statistics after cleanup
        UPDATE STATISTICS G_LOCK_FILE;
    END')
    
    PRINT 'Created lock cleanup maintenance procedure sp_CleanupExpiredLocks'
END

-- ----------------------------------------------------------------------
-- DATABASE MAINTENANCE PLAN RECOMMENDATIONS
-- ----------------------------------------------------------------------

PRINT 'Database maintenance recommendations:'
PRINT 'RECOMMENDED DBA ACTION: Schedule index maintenance weekly using: ALTER INDEX ALL ON G_LOCK_FILE REORGANIZE;'
PRINT 'RECOMMENDED DBA ACTION: Schedule statistics update daily using: UPDATE STATISTICS G_LOCK_FILE WITH FULLSCAN;'
PRINT 'RECOMMENDED DBA ACTION: Schedule lock cleanup daily using: EXEC sp_CleanupExpiredLocks @HoursOld = 48;'

-- ----------------------------------------------------------------------
-- SYSTEM HEALTH AND MONITORING
-- ----------------------------------------------------------------------

-- Enable extended events for lock monitoring
PRINT 'RECOMMENDED DBA ACTION: Configure Extended Events for lock monitoring'
PRINT 'RECOMMENDED DBA ACTION: Monitor sys.dm_db_index_usage_stats for index effectiveness'
PRINT 'RECOMMENDED DBA ACTION: Monitor sys.dm_exec_query_stats for query performance'

PRINT 'SQL Server database performance tuning recommendations completed successfully'
PRINT 'Note: These parameters require sysadmin privileges to implement at database level'

GO