SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Creating performance indexes and constraints');
end;
/

-- Additional performance indexes for NC_RECORD_LOCKS table
-- (Some basic indexes were already created in the table creation script)

-- Composite index for lock cleanup operations
CREATE INDEX IX_NC_LOCKS_CLEANUP_COMPOSITE ON NC_RECORD_LOCKS 
    (LOCK_STATUS, EXPIRES_DATE, LAST_HEARTBEAT, SERVER_NODE)
WHERE LOCK_STATUS = 'ACTIVE';

-- Index for lock monitoring and reporting
CREATE INDEX IX_NC_LOCKS_MONITORING ON NC_RECORD_LOCKS 
    (ACQUIRED_DATE, LOCK_STATUS, USER_ID, RECORD_TYPE);

-- Index for session-based lock queries
CREATE INDEX IX_NC_LOCKS_SESSION_COMPOSITE ON NC_RECORD_LOCKS 
    (SESSION_ID, LOCK_STATUS, RECORD_TYPE, RECORD_KEY);

-- Index for server node management in multi-node deployments
CREATE INDEX IX_NC_LOCKS_SERVER_NODE_ACTIVE ON NC_RECORD_LOCKS 
    (SERVER_NODE, LOCK_STATUS, ACQUIRED_DATE)
WHERE LOCK_STATUS = 'ACTIVE';

-- Partitioned index for large-scale deployments (commented out - enable if needed)
-- CREATE INDEX IX_NC_LOCKS_PARTITIONED ON NC_RECORD_LOCKS 
--     (RECORD_TYPE, ACQUIRED_DATE, LOCK_STATUS) LOCAL;

-- Additional indexes for NC_LOCK_AUDIT_TRAIL table
CREATE INDEX IX_NC_AUDIT_COMPOSITE_REPORTING ON NC_LOCK_AUDIT_TRAIL 
    (CREATED_DATE, ACTION_TYPE, ACTION_STATUS, USER_ID, RECORD_TYPE);

-- Index for conflict analysis
CREATE INDEX IX_NC_AUDIT_CONFLICT_ANALYSIS ON NC_LOCK_AUDIT_TRAIL 
    (ACTION_TYPE, CREATED_DATE, RECORD_TYPE, RECORD_KEY)
WHERE ACTION_TYPE IN ('CONFLICT', 'FORCE_RELEASE');

-- Index for performance monitoring
CREATE INDEX IX_NC_AUDIT_PERFORMANCE ON NC_LOCK_AUDIT_TRAIL 
    (PROCESSING_TIME_MS, CREATED_DATE, ACTION_TYPE)
WHERE PROCESSING_TIME_MS IS NOT NULL;

-- Index for server node audit analysis
CREATE INDEX IX_NC_AUDIT_SERVER_NODE ON NC_LOCK_AUDIT_TRAIL 
    (SERVER_NODE, CREATED_DATE, ACTION_TYPE, ACTION_STATUS);

-- Additional indexes for NC_VERSION_AUDIT_TRAIL table
CREATE INDEX IX_NC_VER_AUDIT_PERFORMANCE ON NC_VERSION_AUDIT_TRAIL 
    (CREATED_DATE, CHANGE_TYPE, RECORD_TYPE, CONFLICT_DETECTED);

-- Index for version conflict reporting
CREATE INDEX IX_NC_VER_AUDIT_CONFLICT_REPORTING ON NC_VERSION_AUDIT_TRAIL 
    (CONFLICT_DETECTED, CREATED_DATE, USER_ID, RECORD_TYPE, RECORD_KEY)
WHERE CONFLICT_DETECTED = 'Y';

-- Composite index for version history analysis
CREATE INDEX IX_NC_VER_AUDIT_HISTORY ON NC_VERSION_AUDIT_TRAIL 
    (RECORD_TYPE, RECORD_KEY, NEW_VERSION, CREATED_DATE);

-- Function-based index for faster JSON queries (if using JSON data frequently)
-- CREATE INDEX IX_NC_LOCKS_JSON_FUNCTIONAL ON NC_RECORD_LOCKS 
--     (JSON_VALUE(LOCK_DATA, '$.application_context'));

-- Create materialized view for lock statistics (useful for monitoring dashboards)
CREATE MATERIALIZED VIEW MV_LOCK_STATISTICS
BUILD IMMEDIATE
REFRESH COMPLETE ON DEMAND
AS
SELECT 
    RECORD_TYPE,
    COUNT(*) AS TOTAL_LOCKS,
    COUNT(CASE WHEN LOCK_STATUS = 'ACTIVE' THEN 1 END) AS ACTIVE_LOCKS,
    COUNT(CASE WHEN LOCK_STATUS = 'EXPIRED' THEN 1 END) AS EXPIRED_LOCKS,
    COUNT(CASE WHEN LOCK_STATUS = 'RELEASED' THEN 1 END) AS RELEASED_LOCKS,
    COUNT(DISTINCT USER_ID) AS UNIQUE_USERS,
    COUNT(DISTINCT SERVER_NODE) AS UNIQUE_SERVERS,
    AVG(CASE WHEN RELEASED_DATE IS NOT NULL 
        THEN (RELEASED_DATE - ACQUIRED_DATE) * 24 * 60 END) AS AVG_LOCK_DURATION_MINUTES,
    MAX(ACQUIRED_DATE) AS LAST_LOCK_TIME,
    SYSDATE AS LAST_REFRESH
FROM NC_RECORD_LOCKS
GROUP BY RECORD_TYPE;

-- Create index on materialized view
CREATE INDEX IX_MV_LOCK_STATS_TYPE ON MV_LOCK_STATISTICS (RECORD_TYPE, ACTIVE_LOCKS);

-- Create materialized view for conflict analysis
CREATE MATERIALIZED VIEW MV_LOCK_CONFLICTS
BUILD IMMEDIATE
REFRESH COMPLETE ON DEMAND
AS
SELECT 
    RECORD_TYPE,
    RECORD_KEY,
    COUNT(*) AS CONFLICT_COUNT,
    COUNT(DISTINCT USER_ID) AS USERS_INVOLVED,
    MIN(CREATED_DATE) AS FIRST_CONFLICT,
    MAX(CREATED_DATE) AS LAST_CONFLICT,
    LISTAGG(DISTINCT USER_ID, ', ') WITHIN GROUP (ORDER BY USER_ID) AS CONFLICTING_USERS
FROM NC_LOCK_AUDIT_TRAIL
WHERE ACTION_TYPE = 'CONFLICT'
  AND CREATED_DATE >= SYSDATE - 30  -- Last 30 days
GROUP BY RECORD_TYPE, RECORD_KEY
HAVING COUNT(*) > 1;

-- Database constraints to ensure data integrity

-- Constraint to ensure lock token uniqueness across active locks
-- ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT UK_NC_LOCKS_ACTIVE_TOKEN 
--     UNIQUE (LOCK_TOKEN) DEFERRABLE INITIALLY DEFERRED;

-- Constraint to ensure session consistency
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_SESSION_CONSISTENCY
    CHECK (
        (SESSION_ID IS NOT NULL AND USER_ID IS NOT NULL) OR 
        (SESSION_ID IS NULL AND USER_ID IS NULL)
    );

-- Constraint to ensure release information consistency
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_RELEASE_CONSISTENCY
    CHECK (
        (LOCK_STATUS = 'RELEASED' AND RELEASED_DATE IS NOT NULL AND RELEASED_BY IS NOT NULL) OR
        (LOCK_STATUS != 'RELEASED' AND RELEASED_DATE IS NULL)
    );

-- Constraint to ensure heartbeat is not in the future
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_HEARTBEAT_VALID
    CHECK (LAST_HEARTBEAT <= SYSDATE + INTERVAL '1' MINUTE);

-- Constraint to ensure reasonable expiry times (not more than 24 hours)
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_REASONABLE_EXPIRY
    CHECK (EXPIRES_DATE <= ACQUIRED_DATE + 1); -- Max 1 day

-- Add constraint to audit trail for reasonable processing times
ALTER TABLE NC_LOCK_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_AUDIT_PROCESSING_TIME
    CHECK (PROCESSING_TIME_MS IS NULL OR PROCESSING_TIME_MS >= 0);

-- Add constraint to version audit for valid version numbers
ALTER TABLE NC_VERSION_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_VER_AUDIT_VALID_VERSIONS
    CHECK (NEW_VERSION > 0 AND (OLD_VERSION IS NULL OR OLD_VERSION > 0));

-- Create database job for automatic cleanup of expired locks
BEGIN
    -- Drop job if it exists
    BEGIN
        DBMS_SCHEDULER.DROP_JOB(job_name => 'JOB_CLEANUP_EXPIRED_LOCKS', force => TRUE);
    EXCEPTION
        WHEN OTHERS THEN NULL; -- Ignore if job doesn't exist
    END;
    
    -- Create the cleanup job
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'JOB_CLEANUP_EXPIRED_LOCKS',
        job_type        => 'PLSQL_BLOCK',
        job_action      => '
        DECLARE
            v_locks_cleaned NUMBER;
        BEGIN
            CLEANUP_EXPIRED_LOCKS(
                p_server_node => NULL,
                p_max_age_hours => 24,
                p_locks_cleaned => v_locks_cleaned
            );
            
            -- Also refresh statistics materialized views
            DBMS_MVIEW.REFRESH(''MV_LOCK_STATISTICS'', ''C'');
            DBMS_MVIEW.REFRESH(''MV_LOCK_CONFLICTS'', ''C'');
        END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=HOURLY;INTERVAL=1', -- Run every hour
        end_date        => NULL,
        enabled         => TRUE,
        comments        => 'Cleanup expired locks and refresh statistics'
    );
    
    dbms_output.put_line('Created scheduled job for automatic lock cleanup');
END;
/

-- Create database job for statistics refresh
BEGIN
    -- Drop job if it exists
    BEGIN
        DBMS_SCHEDULER.DROP_JOB(job_name => 'JOB_REFRESH_LOCK_STATS', force => TRUE);
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
    
    -- Create the statistics refresh job
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'JOB_REFRESH_LOCK_STATS',
        job_type        => 'PLSQL_BLOCK',
        job_action      => '
        BEGIN
            DBMS_MVIEW.REFRESH(''MV_LOCK_STATISTICS'', ''C'');
            DBMS_MVIEW.REFRESH(''MV_LOCK_CONFLICTS'', ''C'');
        END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=MINUTELY;INTERVAL=15', -- Run every 15 minutes
        end_date        => NULL,
        enabled         => TRUE,
        comments        => 'Refresh lock statistics materialized views'
    );
    
    dbms_output.put_line('Created scheduled job for statistics refresh');
END;
/

-- Grant necessary permissions for lock operations (adjust as needed for your security model)
-- GRANT SELECT, INSERT, UPDATE ON NC_RECORD_LOCKS TO [APPLICATION_ROLE];
-- GRANT SELECT, INSERT ON NC_LOCK_AUDIT_TRAIL TO [APPLICATION_ROLE];
-- GRANT SELECT, INSERT ON NC_VERSION_AUDIT_TRAIL TO [APPLICATION_ROLE];
-- GRANT EXECUTE ON ACQUIRE_RECORD_LOCK TO [APPLICATION_ROLE];
-- GRANT EXECUTE ON RELEASE_RECORD_LOCK TO [APPLICATION_ROLE];
-- GRANT EXECUTE ON EXTEND_RECORD_LOCK TO [APPLICATION_ROLE];
-- GRANT EXECUTE ON IS_RECORD_LOCKED TO [APPLICATION_ROLE];
-- GRANT EXECUTE ON GET_LOCK_STATUS TO [APPLICATION_ROLE];

dbms_output.put_line('Performance indexes and constraints created successfully');
dbms_output.put_line('Database jobs for maintenance created successfully');

/