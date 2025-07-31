/*
   TIP Database Performance Optimization - Oracle Database Tuning Parameters
   Agent 9: Database Performance Optimization Agent
   
   Focus: Oracle-specific database parameters for optimal concurrent access and lock operations
   Date: 2025-07-31
   
   Description: Configures Oracle database parameters to optimize performance for the TIP system's
   concurrent user access patterns and high-frequency lock operations. These parameters address
   the specific requirements described in ticket 2224393.
*/

set serveroutput on;

DECLARE 
  filename varchar(50);
BEGIN
  filename := 'oracle_performance_tuning';
  dbms_output.put_line(concat('Executing Oracle database performance tuning: ', filename));
  
  -- ----------------------------------------------------------------------
  -- MEMORY AND BUFFER POOL OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  -- Buffer Cache Hit Ratio Optimization
  -- Ensures sufficient buffer cache for G_LOCK_FILE and related tables
  dbms_output.put_line('Configuring memory parameters for lock operations...');
  
  -- SGA (System Global Area) optimizations for concurrent access
  -- Note: These are recommendations for DBA to implement at database level
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET SGA_TARGET = 2G SCOPE=BOTH;');
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET PGA_AGGREGATE_TARGET = 1G SCOPE=BOTH;');
  
  -- Buffer pool configuration for frequently accessed lock tables
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET DB_CACHE_SIZE = 1G SCOPE=BOTH;');
  
  -- ----------------------------------------------------------------------
  -- LOCK AND CONCURRENCY OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  -- Row-level locking optimizations for G_LOCK_FILE table
  dbms_output.put_line('Configuring concurrency parameters...');
  
  -- Increase lock timeout for complex lock operations
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET DDL_LOCK_TIMEOUT = 300 SCOPE=BOTH;');
  
  -- Optimize for high concurrent access patterns
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET CURSOR_SHARING = EXACT SCOPE=BOTH;');
  
  -- ----------------------------------------------------------------------
  -- SESSION AND CONNECTION OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  -- Optimize for HikariCP connection pooling
  dbms_output.put_line('Configuring session parameters for connection pooling...');
  
  -- Session cached cursors for prepared statement optimization
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET SESSION_CACHED_CURSORS = 200 SCOPE=BOTH;');
  
  -- Open cursors limit for concurrent operations
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET OPEN_CURSORS = 1000 SCOPE=BOTH;');
  
  -- Process and session limits for concurrent users
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET PROCESSES = 500 SCOPE=SPFILE;');
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET SESSIONS = 450 SCOPE=SPFILE;');
  
  -- ----------------------------------------------------------------------
  -- UNDO AND TRANSACTION OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  -- Undo tablespace optimization for lock operations
  dbms_output.put_line('Configuring transaction parameters...');
  
  -- Undo retention for long-running lock operations
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET UNDO_RETENTION = 3600 SCOPE=BOTH;');
  
  -- Automatic undo management
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET UNDO_MANAGEMENT = AUTO SCOPE=SPFILE;');
  
  -- ----------------------------------------------------------------------
  -- OPTIMIZER STATISTICS AND QUERY PERFORMANCE
  -- ----------------------------------------------------------------------
  
  -- Automatic statistics gathering for performance indexes
  dbms_output.put_line('Configuring optimizer parameters...');
  
  -- Cost-based optimizer settings
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET OPTIMIZER_MODE = ALL_ROWS SCOPE=BOTH;');
  
  -- Statistics gathering for lock table
  dbms_output.put_line('RECOMMENDED DBA ACTION: EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, ''G_LOCK_FILE'', CASCADE=>TRUE);');
  
  -- ----------------------------------------------------------------------
  -- ARCHIVE LOG AND RECOVERY OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  -- Archive log optimization for high-frequency inserts/deletes
  dbms_output.put_line('Configuring logging parameters...');
  
  -- Log buffer size for frequent lock operations
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET LOG_BUFFER = 32M SCOPE=SPFILE;');
  
  -- Checkpoint frequency optimization
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET LOG_CHECKPOINT_INTERVAL = 10000 SCOPE=BOTH;');
  
  -- ----------------------------------------------------------------------
  -- TABLESPACE AND STORAGE OPTIMIZATIONS
  -- ----------------------------------------------------------------------
  
  dbms_output.put_line('Configuring storage parameters...');
  
  -- Temporary tablespace optimization for sorting operations
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER DATABASE TEMPFILE RESIZE 2G;');
  
  -- ----------------------------------------------------------------------
  -- CONNECTION AND NETWORK OPTIMIZATIONS  
  -- ----------------------------------------------------------------------
  
  dbms_output.put_line('Configuring network parameters...');
  
  -- SQL*Net optimizations for HikariCP
  dbms_output.put_line('RECOMMENDED DBA ACTION: Set SDU=32767 and TDU=32767 in listener.ora');
  dbms_output.put_line('RECOMMENDED DBA ACTION: Set SQLNET.RECV_BUF_SIZE=65536 in sqlnet.ora');
  dbms_output.put_line('RECOMMENDED DBA ACTION: Set SQLNET.SEND_BUF_SIZE=65536 in sqlnet.ora');
  
  -- ----------------------------------------------------------------------
  -- PERFORMANCE MONITORING SETUP
  -- ----------------------------------------------------------------------
  
  dbms_output.put_line('Setting up performance monitoring...');
  
  -- Enable SQL trace for lock operations monitoring
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET SQL_TRACE = TRUE SCOPE=SPFILE;');
  
  -- Statistics level for monitoring
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET STATISTICS_LEVEL = TYPICAL SCOPE=BOTH;');
  
  -- Enable timed statistics
  dbms_output.put_line('RECOMMENDED DBA ACTION: ALTER SYSTEM SET TIMED_STATISTICS = TRUE SCOPE=BOTH;');
  
  commit;
  dbms_output.put_line('Oracle database performance tuning recommendations completed successfully');
  dbms_output.put_line('Note: These parameters require DBA privileges to implement at database level');
  
Exception
  When Others Then
    dbms_output.put_line('Error during parameter configuration: ' || SQLERRM);
    rollback;
    raise;
End;
/

-- ----------------------------------------------------------------------
-- ADDITIONAL PERFORMANCE HINTS FOR APPLICATION QUERIES
-- ----------------------------------------------------------------------

-- Create performance monitoring view for G_LOCK_FILE operations
CREATE OR REPLACE VIEW V_LOCK_PERFORMANCE_STATS AS
SELECT 
    COUNT(*) as total_locks,
    COUNT(CASE WHEN RECORD_LOCKED = 'T' THEN 1 END) as active_locks,
    COUNT(DISTINCT SESSION_ID) as active_sessions,
    COUNT(DISTINCT LOCK_BY) as active_users,
    COUNT(DISTINCT MODULE_CODE) as active_modules,
    MIN(LOCK_DATE) as oldest_lock,
    MAX(LOCK_DATE) as newest_lock,
    ROUND(AVG(CASE 
        WHEN RECORD_LOCKED = 'T' 
        THEN (SYSDATE - LOCK_DATE) * 24 * 60 
        ELSE NULL 
    END), 2) as avg_lock_duration_minutes
FROM G_LOCK_FILE
WHERE BUSINESS_UNIT = USER;

-- Grant access to performance view
GRANT SELECT ON V_LOCK_PERFORMANCE_STATS TO PUBLIC;

COMMENT ON TABLE V_LOCK_PERFORMANCE_STATS IS 'Performance monitoring view for G_LOCK_FILE operations - Agent 9 Database Optimization';

Exit;