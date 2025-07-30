-- LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
-- Lock Cleanup Service Database Enhancements
-- Oracle Version

-- Add indexes for better performance of lock cleanup operations
DECLARE
    index_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO index_count FROM user_indexes WHERE index_name = 'IX_G_LOCK_FILE_CLEANUP_ORPHANED';
    IF index_count = 0 THEN
        EXECUTE IMMEDIATE 'CREATE INDEX IX_G_LOCK_FILE_CLEANUP_ORPHANED ON G_LOCK_FILE (LOCK_DATE, RECORD_LOCKED, SESSION_ID)';
        DBMS_OUTPUT.PUT_LINE('Created index IX_G_LOCK_FILE_CLEANUP_ORPHANED');
    END IF;
END;
/

DECLARE
    index_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO index_count FROM user_indexes WHERE index_name = 'IX_G_LOCK_FILE_SESSION_CLEANUP';
    IF index_count = 0 THEN
        EXECUTE IMMEDIATE 'CREATE INDEX IX_G_LOCK_FILE_SESSION_CLEANUP ON G_LOCK_FILE (SESSION_ID, RECORD_LOCKED, LOCK_DATE)';
        DBMS_OUTPUT.PUT_LINE('Created index IX_G_LOCK_FILE_SESSION_CLEANUP');
    END IF;
END;
/

DECLARE
    index_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO index_count FROM user_indexes WHERE index_name = 'IX_G_LOCK_FILE_MODULE_BU';
    IF index_count = 0 THEN
        EXECUTE IMMEDIATE 'CREATE INDEX IX_G_LOCK_FILE_MODULE_BU ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED)';
        DBMS_OUTPUT.PUT_LINE('Created index IX_G_LOCK_FILE_MODULE_BU');
    END IF;
END;
/

-- Create stored procedure for efficient orphaned lock cleanup
CREATE OR REPLACE PROCEDURE sp_cleanup_orphaned_locks(
    p_threshold_minutes IN NUMBER DEFAULT 30,
    p_batch_size IN NUMBER DEFAULT 100,
    p_max_deletions IN NUMBER DEFAULT 1000,
    p_deleted_count OUT NUMBER
)
AS
    v_threshold_date DATE;
    v_batch_deleted NUMBER;
    v_total_deleted NUMBER := 0;
    v_loop_count NUMBER := 0;
    v_max_loops NUMBER := 50; -- Prevent infinite loops
BEGIN
    -- Calculate threshold date
    v_threshold_date := SYSTIMESTAMP - INTERVAL '1' MINUTE * p_threshold_minutes;
    
    DBMS_OUTPUT.PUT_LINE('Starting orphaned lock cleanup with threshold: ' || TO_CHAR(v_threshold_date, 'YYYY-MM-DD HH24:MI:SS'));
    
    -- Clean up locks in batches
    LOOP
        DELETE FROM G_LOCK_FILE 
        WHERE ROWNUM <= p_batch_size
        AND LOCK_DATE < v_threshold_date 
        AND RECORD_LOCKED = 'T'
        AND (SESSION_ID IS NULL OR SESSION_ID NOT IN (
            SELECT DISTINCT SESSION_ID FROM AC_LOGGED_IN_USERS WHERE SESSION_ID IS NOT NULL
        ));
        
        v_batch_deleted := SQL%ROWCOUNT;
        v_total_deleted := v_total_deleted + v_batch_deleted;
        v_loop_count := v_loop_count + 1;
        
        COMMIT;
        
        DBMS_OUTPUT.PUT_LINE('Deleted ' || v_batch_deleted || ' orphaned locks (Total: ' || v_total_deleted || ')');
        
        -- Exit conditions
        EXIT WHEN v_batch_deleted = 0 OR v_total_deleted >= p_max_deletions OR v_loop_count >= v_max_loops;
        
    END LOOP;
    
    p_deleted_count := v_total_deleted;
    
    DBMS_OUTPUT.PUT_LINE('Orphaned lock cleanup completed. Total deleted: ' || v_total_deleted);
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error in orphaned lock cleanup: ' || SQLERRM);
        RAISE;
END sp_cleanup_orphaned_locks;
/

-- Create stored procedure for session-based lock cleanup
CREATE OR REPLACE PROCEDURE sp_cleanup_session_locks(
    p_session_id IN VARCHAR2 DEFAULT NULL,
    p_user_id IN VARCHAR2 DEFAULT NULL,
    p_business_unit IN VARCHAR2 DEFAULT NULL,
    p_deleted_count OUT NUMBER
)
AS
    v_sql VARCHAR2(4000);
    v_deleted NUMBER := 0;
BEGIN
    -- Build dynamic WHERE clause based on parameters
    v_sql := 'DELETE FROM G_LOCK_FILE WHERE RECORD_LOCKED = ''T''';
    
    IF p_session_id IS NOT NULL THEN
        v_sql := v_sql || ' AND SESSION_ID = :session_id';
    END IF;
        
    IF p_user_id IS NOT NULL THEN
        v_sql := v_sql || ' AND LOCK_BY = :user_id';
    END IF;
        
    IF p_business_unit IS NOT NULL THEN
        v_sql := v_sql || ' AND BUSINESS_UNIT = :business_unit';
    END IF;
    
    -- Execute dynamic SQL with appropriate parameters
    IF p_session_id IS NOT NULL AND p_user_id IS NOT NULL AND p_business_unit IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_session_id, p_user_id, p_business_unit;
    ELSIF p_session_id IS NOT NULL AND p_user_id IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_session_id, p_user_id;
    ELSIF p_session_id IS NOT NULL AND p_business_unit IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_session_id, p_business_unit;
    ELSIF p_user_id IS NOT NULL AND p_business_unit IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_user_id, p_business_unit;
    ELSIF p_session_id IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_session_id;
    ELSIF p_user_id IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_user_id;
    ELSIF p_business_unit IS NOT NULL THEN
        EXECUTE IMMEDIATE v_sql USING p_business_unit;
    ELSE
        EXECUTE IMMEDIATE v_sql;
    END IF;
    
    v_deleted := SQL%ROWCOUNT;
    COMMIT;
    
    p_deleted_count := v_deleted;
    
    DBMS_OUTPUT.PUT_LINE('Session lock cleanup completed. Deleted: ' || v_deleted || ' locks');
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error in session lock cleanup: ' || SQLERRM);
        RAISE;
END sp_cleanup_session_locks;
/

-- Create function to get lock health metrics
CREATE OR REPLACE FUNCTION fn_get_lock_health_metrics
RETURN SYS_REFCURSOR
AS
    metrics_cursor SYS_REFCURSOR;
BEGIN
    OPEN metrics_cursor FOR
        SELECT 
            COUNT(*) as total_active_locks,
            COUNT(CASE WHEN LOCK_DATE < SYSTIMESTAMP - INTERVAL '30' MINUTE THEN 1 END) as orphaned_locks,
            COUNT(CASE WHEN LOCK_DATE < SYSTIMESTAMP - INTERVAL '1' HOUR THEN 1 END) as stale_locks,
            COUNT(DISTINCT MODULE_CODE) as modules_with_locks,
            COUNT(DISTINCT LOCK_BY) as users_with_locks,
            COUNT(DISTINCT BUSINESS_UNIT) as business_units_with_locks,
            ROUND(AVG(EXTRACT(HOUR FROM (SYSTIMESTAMP - LOCK_DATE)) * 60 + 
                     EXTRACT(MINUTE FROM (SYSTIMESTAMP - LOCK_DATE))), 2) as avg_lock_age_minutes,
            MAX(LOCK_DATE) as newest_lock_date,
            MIN(LOCK_DATE) as oldest_lock_date
        FROM G_LOCK_FILE 
        WHERE RECORD_LOCKED = 'T';
    
    RETURN metrics_cursor;
END fn_get_lock_health_metrics;
/

-- Create view for lock statistics
CREATE OR REPLACE VIEW v_lock_statistics AS
SELECT 
    MODULE_CODE,
    BUSINESS_UNIT,
    LOCK_BY,
    COUNT(*) as lock_count,
    MIN(LOCK_DATE) as first_lock_date,
    MAX(LOCK_DATE) as last_lock_date,
    ROUND(AVG(EXTRACT(HOUR FROM (SYSTIMESTAMP - LOCK_DATE)) * 60 + 
             EXTRACT(MINUTE FROM (SYSTIMESTAMP - LOCK_DATE))), 2) as avg_lock_duration_minutes
FROM G_LOCK_FILE 
WHERE RECORD_LOCKED = 'T'
GROUP BY MODULE_CODE, BUSINESS_UNIT, LOCK_BY;
/

-- Create a package for lock cleanup utilities
CREATE OR REPLACE PACKAGE pkg_lock_cleanup AS
    PROCEDURE cleanup_orphaned_locks(
        p_threshold_minutes IN NUMBER DEFAULT 30,
        p_batch_size IN NUMBER DEFAULT 100,
        p_max_deletions IN NUMBER DEFAULT 1000,
        p_deleted_count OUT NUMBER
    );
    
    PROCEDURE cleanup_session_locks(
        p_session_id IN VARCHAR2 DEFAULT NULL,
        p_user_id IN VARCHAR2 DEFAULT NULL,
        p_business_unit IN VARCHAR2 DEFAULT NULL,
        p_deleted_count OUT NUMBER
    );
    
    FUNCTION get_lock_health_metrics RETURN SYS_REFCURSOR;
    
    PROCEDURE log_cleanup_activity(
        p_cleanup_type IN VARCHAR2,
        p_deleted_count IN NUMBER,
        p_duration_seconds IN NUMBER
    );
END pkg_lock_cleanup;
/

CREATE OR REPLACE PACKAGE BODY pkg_lock_cleanup AS
    
    PROCEDURE cleanup_orphaned_locks(
        p_threshold_minutes IN NUMBER DEFAULT 30,
        p_batch_size IN NUMBER DEFAULT 100,
        p_max_deletions IN NUMBER DEFAULT 1000,
        p_deleted_count OUT NUMBER
    ) AS
    BEGIN
        sp_cleanup_orphaned_locks(p_threshold_minutes, p_batch_size, p_max_deletions, p_deleted_count);
    END cleanup_orphaned_locks;
    
    PROCEDURE cleanup_session_locks(
        p_session_id IN VARCHAR2 DEFAULT NULL,
        p_user_id IN VARCHAR2 DEFAULT NULL,
        p_business_unit IN VARCHAR2 DEFAULT NULL,
        p_deleted_count OUT NUMBER
    ) AS
    BEGIN
        sp_cleanup_session_locks(p_session_id, p_user_id, p_business_unit, p_deleted_count);
    END cleanup_session_locks;
    
    FUNCTION get_lock_health_metrics RETURN SYS_REFCURSOR AS
    BEGIN
        RETURN fn_get_lock_health_metrics;
    END get_lock_health_metrics;
    
    PROCEDURE log_cleanup_activity(
        p_cleanup_type IN VARCHAR2,
        p_deleted_count IN NUMBER,
        p_duration_seconds IN NUMBER
    ) AS
        PRAGMA AUTONOMOUS_TRANSACTION;
    BEGIN
        -- Log cleanup activity (you might want to create a separate log table)
        INSERT INTO G_AUDIT_LOG (
            AUDIT_DATE,
            MODULE_CODE,
            ACTION_TYPE,
            DESCRIPTION,
            USER_ID
        ) VALUES (
            SYSTIMESTAMP,
            'LOCK_CLEANUP',
            p_cleanup_type,
            'Deleted ' || p_deleted_count || ' locks in ' || p_duration_seconds || ' seconds',
            'SYSTEM'
        );
        COMMIT;
    EXCEPTION
        WHEN OTHERS THEN
            -- Don't fail cleanup if logging fails
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Warning: Could not log cleanup activity: ' || SQLERRM);
    END log_cleanup_activity;
    
END pkg_lock_cleanup;
/

-- Create scheduler job for automatic cleanup (Oracle DBMS_SCHEDULER)
-- Note: This requires appropriate privileges

BEGIN
    -- Drop job if it exists
    BEGIN
        DBMS_SCHEDULER.DROP_JOB(job_name => 'TIPQA_LOCK_CLEANUP_ORPHANED');
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
    
    -- Create job for orphaned lock cleanup
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'TIPQA_LOCK_CLEANUP_ORPHANED',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'DECLARE v_deleted NUMBER; BEGIN pkg_lock_cleanup.cleanup_orphaned_locks(30, 100, 1000, v_deleted); END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=MINUTELY;INTERVAL=15', -- Every 15 minutes
        enabled         => TRUE,
        comments        => 'TIP QA Lock Cleanup - Orphaned Locks'
    );
    
    DBMS_OUTPUT.PUT_LINE('Created scheduled job: TIPQA_LOCK_CLEANUP_ORPHANED');
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Note: Could not create scheduler job (may require privileges): ' || SQLERRM);
END;
/

-- Grant permissions if needed
GRANT EXECUTE ON pkg_lock_cleanup TO PUBLIC;
/

COMMIT;

DBMS_OUTPUT.PUT_LINE('Lock cleanup database enhancements completed successfully');
/