SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Creating lock management stored procedures');
end;
/

-- Procedure to acquire a record lock
CREATE OR REPLACE PROCEDURE ACQUIRE_RECORD_LOCK(
    p_record_type VARCHAR2,
    p_record_key VARCHAR2,
    p_lock_type VARCHAR2 DEFAULT 'EDIT',
    p_session_id VARCHAR2,
    p_user_id VARCHAR2,
    p_client_ip VARCHAR2 DEFAULT NULL,
    p_user_agent VARCHAR2 DEFAULT NULL,
    p_server_node VARCHAR2 DEFAULT NULL,
    p_timeout_minutes NUMBER DEFAULT 30,
    p_force_acquire CHAR DEFAULT 'N',
    p_lock_token OUT VARCHAR2,
    p_lock_id OUT NUMBER,
    p_result OUT VARCHAR2,
    p_error_message OUT VARCHAR2
)
IS
    v_existing_lock_count NUMBER := 0;
    v_existing_lock_user VARCHAR2(50);
    v_existing_lock_id NUMBER;
    v_existing_session VARCHAR2(100);
    v_conflict_count NUMBER := 0;
    v_new_lock_token VARCHAR2(100);
    v_new_lock_id NUMBER;
    v_expires_date DATE;
    v_start_time TIMESTAMP := SYSTIMESTAMP;
    v_processing_time NUMBER;
    
BEGIN
    p_result := 'SUCCESS';
    p_error_message := NULL;
    
    -- Generate unique lock token
    v_new_lock_token := 'LOCK_' || p_record_type || '_' || p_record_key || '_' || 
                        TO_CHAR(SYSDATE, 'YYYYMMDDHH24MISS') || '_' || 
                        SUBSTR(RAWTOHEX(SYS_GUID()), 1, 8);
    
    -- Check for existing active locks
    SELECT COUNT(*), 
           MAX(USER_ID), 
           MAX(LOCK_ID),
           MAX(SESSION_ID)
    INTO v_existing_lock_count, 
         v_existing_lock_user, 
         v_existing_lock_id,
         v_existing_session
    FROM NC_RECORD_LOCKS
    WHERE RECORD_TYPE = p_record_type
      AND RECORD_KEY = p_record_key
      AND LOCK_STATUS = 'ACTIVE'
      AND EXPIRES_DATE > SYSDATE
      AND LAST_HEARTBEAT > SYSDATE - INTERVAL '10' MINUTE;
    
    -- If lock exists and it's not the same session, handle conflict
    IF v_existing_lock_count > 0 AND v_existing_session != p_session_id THEN
        IF p_force_acquire = 'Y' THEN
            -- Force release existing lock
            UPDATE NC_RECORD_LOCKS
            SET LOCK_STATUS = 'RELEASED',
                RELEASED_DATE = SYSDATE,
                RELEASED_BY = p_user_id,
                RELEASE_REASON = 'FORCE_RELEASE',
                MODIFIED_BY = p_user_id,
                MODIFIED_DATE = SYSDATE
            WHERE LOCK_ID = v_existing_lock_id;
            
            -- Log the forced release
            INSERT INTO NC_LOCK_AUDIT_TRAIL (
                AUDIT_ID, LOCK_ID, RECORD_TYPE, RECORD_KEY, ACTION_TYPE, ACTION_STATUS,
                USER_ID, SESSION_ID, PREVIOUS_LOCK_ID, PREVIOUS_USER_ID, CONFLICT_REASON,
                ACTION_DETAILS, SERVER_NODE, CREATED_DATE
            ) VALUES (
                SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, NULL, p_record_type, p_record_key, 'FORCE_RELEASE', 'SUCCESS',
                p_user_id, p_session_id, v_existing_lock_id, v_existing_lock_user, 'FORCED_BY_USER',
                '{"forced_by": "' || p_user_id || '", "original_user": "' || v_existing_lock_user || '"}',
                p_server_node, SYSDATE
            );
        ELSE
            -- Lock conflict - cannot acquire
            p_result := 'CONFLICT';
            p_error_message := 'Record is currently locked by user ' || v_existing_lock_user || 
                              ' (Lock ID: ' || v_existing_lock_id || ')';
            
            -- Log the conflict
            INSERT INTO NC_LOCK_AUDIT_TRAIL (
                AUDIT_ID, RECORD_TYPE, RECORD_KEY, ACTION_TYPE, ACTION_STATUS,
                USER_ID, SESSION_ID, PREVIOUS_LOCK_ID, PREVIOUS_USER_ID, CONFLICT_REASON,
                ERROR_MESSAGE, SERVER_NODE, CREATED_DATE
            ) VALUES (
                SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, p_record_type, p_record_key, 'CONFLICT', 'WARNING',
                p_user_id, p_session_id, v_existing_lock_id, v_existing_lock_user, 'LOCK_ALREADY_HELD',
                p_error_message, p_server_node, SYSDATE
            );
            
            RETURN;
        END IF;
    END IF;
    
    -- Calculate expiry date
    v_expires_date := SYSDATE + (p_timeout_minutes / 1440); -- Convert minutes to days
    
    -- Acquire the lock
    INSERT INTO NC_RECORD_LOCKS (
        LOCK_ID, RECORD_TYPE, RECORD_KEY, LOCK_TYPE, LOCK_STATUS, SESSION_ID,
        USER_ID, CLIENT_IP, USER_AGENT, LOCK_TOKEN, ACQUIRED_DATE, LAST_HEARTBEAT,
        EXPIRES_DATE, SERVER_NODE, CREATED_BY, CREATED_DATE, MODIFIED_BY, MODIFIED_DATE
    ) VALUES (
        SEQ_NC_RECORD_LOCKS_ID.NEXTVAL, p_record_type, p_record_key, p_lock_type, 'ACTIVE', p_session_id,
        p_user_id, p_client_ip, p_user_agent, v_new_lock_token, SYSDATE, SYSDATE,
        v_expires_date, p_server_node, p_user_id, SYSDATE, p_user_id, SYSDATE
    ) RETURNING LOCK_ID INTO v_new_lock_id;
    
    -- Set output parameters
    p_lock_token := v_new_lock_token;
    p_lock_id := v_new_lock_id;
    
    -- Calculate processing time
    v_processing_time := EXTRACT(SECOND FROM (SYSTIMESTAMP - v_start_time)) * 1000;
    
    -- Update the audit trail with processing time (the trigger already logged basic info)
    UPDATE NC_LOCK_AUDIT_TRAIL
    SET PROCESSING_TIME_MS = v_processing_time,
        ACTION_DETAILS = '{"timeout_minutes": ' || p_timeout_minutes || 
                        ', "expires_date": "' || TO_CHAR(v_expires_date, 'YYYY-MM-DD HH24:MI:SS') || '"}'
    WHERE LOCK_ID = v_new_lock_id
      AND ACTION_TYPE = 'ACQUIRE'
      AND CREATED_DATE >= SYSDATE - INTERVAL '1' MINUTE;
    
    COMMIT;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        p_result := 'ERROR';
        p_error_message := 'Failed to acquire lock: ' || SQLERRM;
        
        -- Log the error
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID, RECORD_TYPE, RECORD_KEY, ACTION_TYPE, ACTION_STATUS,
            USER_ID, SESSION_ID, ERROR_MESSAGE, SERVER_NODE, CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, p_record_type, p_record_key, 'ACQUIRE', 'FAILED',
            p_user_id, p_session_id, p_error_message, p_server_node, SYSDATE
        );
        COMMIT;
END ACQUIRE_RECORD_LOCK;
/

-- Procedure to release a record lock
CREATE OR REPLACE PROCEDURE RELEASE_RECORD_LOCK(
    p_lock_token VARCHAR2,
    p_session_id VARCHAR2 DEFAULT NULL,
    p_user_id VARCHAR2 DEFAULT NULL,
    p_force_release CHAR DEFAULT 'N',
    p_result OUT VARCHAR2,
    p_error_message OUT VARCHAR2
)
IS
    v_lock_id NUMBER;
    v_record_type VARCHAR2(10);
    v_record_key VARCHAR2(50);
    v_lock_user VARCHAR2(50);
    v_lock_session VARCHAR2(100);
    v_lock_count NUMBER := 0;
    
BEGIN
    p_result := 'SUCCESS';
    p_error_message := NULL;
    
    -- Find the lock by token
    SELECT LOCK_ID, RECORD_TYPE, RECORD_KEY, USER_ID, SESSION_ID
    INTO v_lock_id, v_record_type, v_record_key, v_lock_user, v_lock_session
    FROM NC_RECORD_LOCKS
    WHERE LOCK_TOKEN = p_lock_token
      AND LOCK_STATUS = 'ACTIVE';
    
    -- Verify ownership unless force release
    IF p_force_release = 'N' THEN
        IF (p_user_id IS NOT NULL AND v_lock_user != p_user_id) OR 
           (p_session_id IS NOT NULL AND v_lock_session != p_session_id) THEN
            p_result := 'UNAUTHORIZED';
            p_error_message := 'Cannot release lock owned by another user/session';
            
            -- Log unauthorized attempt
            INSERT INTO NC_LOCK_AUDIT_TRAIL (
                AUDIT_ID, LOCK_ID, RECORD_TYPE, RECORD_KEY, ACTION_TYPE, ACTION_STATUS,
                USER_ID, SESSION_ID, ERROR_MESSAGE, CREATED_DATE
            ) VALUES (
                SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, v_lock_id, v_record_type, v_record_key, 'RELEASE', 'FAILED',
                NVL(p_user_id, USER), p_session_id, p_error_message, SYSDATE
            );
            COMMIT;
            RETURN;
        END IF;
    END IF;
    
    -- Release the lock
    UPDATE NC_RECORD_LOCKS
    SET LOCK_STATUS = 'RELEASED',
        RELEASED_DATE = SYSDATE,
        RELEASED_BY = NVL(p_user_id, USER),
        RELEASE_REASON = CASE WHEN p_force_release = 'Y' THEN 'FORCE_RELEASE' ELSE 'MANUAL' END,
        MODIFIED_BY = NVL(p_user_id, USER),
        MODIFIED_DATE = SYSDATE
    WHERE LOCK_ID = v_lock_id;
    
    IF SQL%ROWCOUNT = 0 THEN
        p_result := 'NOT_FOUND';
        p_error_message := 'Lock not found or already released';
    END IF;
    
    COMMIT;
    
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_result := 'NOT_FOUND';
        p_error_message := 'Lock not found with provided token';
    WHEN OTHERS THEN
        ROLLBACK;
        p_result := 'ERROR';
        p_error_message := 'Failed to release lock: ' || SQLERRM;
        
        -- Log the error
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID, ACTION_TYPE, ACTION_STATUS, USER_ID, SESSION_ID,
            ERROR_MESSAGE, CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, 'RELEASE', 'FAILED', NVL(p_user_id, USER), p_session_id,
            p_error_message, SYSDATE
        );
        COMMIT;
END RELEASE_RECORD_LOCK;
/

-- Procedure to extend/refresh a lock (heartbeat)
CREATE OR REPLACE PROCEDURE EXTEND_RECORD_LOCK(
    p_lock_token VARCHAR2,
    p_session_id VARCHAR2 DEFAULT NULL,
    p_extend_minutes NUMBER DEFAULT 30,
    p_result OUT VARCHAR2,
    p_error_message OUT VARCHAR2
)
IS
    v_lock_id NUMBER;
    v_record_type VARCHAR2(10);
    v_record_key VARCHAR2(50);
    v_new_expires_date DATE;
    
BEGIN
    p_result := 'SUCCESS';
    p_error_message := NULL;
    
    -- Find and update the lock
    SELECT LOCK_ID, RECORD_TYPE, RECORD_KEY
    INTO v_lock_id, v_record_type, v_record_key
    FROM NC_RECORD_LOCKS
    WHERE LOCK_TOKEN = p_lock_token
      AND LOCK_STATUS = 'ACTIVE'
      AND (p_session_id IS NULL OR SESSION_ID = p_session_id);
    
    -- Calculate new expiry date
    v_new_expires_date := SYSDATE + (p_extend_minutes / 1440);
    
    -- Update the lock
    UPDATE NC_RECORD_LOCKS
    SET LAST_HEARTBEAT = SYSDATE,
        EXPIRES_DATE = v_new_expires_date,
        MODIFIED_DATE = SYSDATE
    WHERE LOCK_ID = v_lock_id;
    
    -- Log the heartbeat
    INSERT INTO NC_LOCK_AUDIT_TRAIL (
        AUDIT_ID, LOCK_ID, RECORD_TYPE, RECORD_KEY, ACTION_TYPE, ACTION_STATUS,
        USER_ID, SESSION_ID, ACTION_DETAILS, CREATED_DATE
    ) VALUES (
        SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, v_lock_id, v_record_type, v_record_key, 'HEARTBEAT', 'SUCCESS',
        USER, p_session_id, 
        '{"extended_minutes": ' || p_extend_minutes || ', "new_expires": "' || TO_CHAR(v_new_expires_date, 'YYYY-MM-DD HH24:MI:SS') || '"}',
        SYSDATE
    );
    
    COMMIT;
    
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_result := 'NOT_FOUND';
        p_error_message := 'Active lock not found with provided token';
    WHEN OTHERS THEN
        ROLLBACK;
        p_result := 'ERROR';
        p_error_message := 'Failed to extend lock: ' || SQLERRM;
        
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID, ACTION_TYPE, ACTION_STATUS, ERROR_MESSAGE, CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, 'EXTEND', 'FAILED', p_error_message, SYSDATE
        );
        COMMIT;
END EXTEND_RECORD_LOCK;
/

-- Procedure to cleanup expired locks
CREATE OR REPLACE PROCEDURE CLEANUP_EXPIRED_LOCKS(
    p_server_node VARCHAR2 DEFAULT NULL,
    p_max_age_hours NUMBER DEFAULT 24,
    p_locks_cleaned OUT NUMBER
)
IS
    v_cutoff_date DATE;
    v_heartbeat_cutoff DATE;
    
BEGIN
    p_locks_cleaned := 0;
    
    -- Calculate cutoff dates
    v_cutoff_date := SYSDATE - (p_max_age_hours / 24);
    v_heartbeat_cutoff := SYSDATE - INTERVAL '10' MINUTE;
    
    -- Mark expired locks
    UPDATE NC_RECORD_LOCKS
    SET LOCK_STATUS = 'EXPIRED',
        RELEASED_DATE = SYSDATE,
        RELEASE_REASON = 'AUTO_CLEANUP',
        MODIFIED_BY = 'SYSTEM',
        MODIFIED_DATE = SYSDATE
    WHERE LOCK_STATUS = 'ACTIVE'
      AND (EXPIRES_DATE < SYSDATE OR LAST_HEARTBEAT < v_heartbeat_cutoff)
      AND (p_server_node IS NULL OR SERVER_NODE = p_server_node);
    
    p_locks_cleaned := SQL%ROWCOUNT;
    
    -- Log cleanup activity
    IF p_locks_cleaned > 0 THEN
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID, ACTION_TYPE, ACTION_STATUS, USER_ID, ACTION_DETAILS,
            SERVER_NODE, CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, 'CLEANUP', 'SUCCESS', 'SYSTEM',
            '{"locks_cleaned": ' || p_locks_cleaned || ', "max_age_hours": ' || p_max_age_hours || '}',
            p_server_node, SYSDATE
        );
    END IF;
    
    COMMIT;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        -- Log cleanup error
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID, ACTION_TYPE, ACTION_STATUS, USER_ID, ERROR_MESSAGE,
            SERVER_NODE, CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL, 'CLEANUP', 'FAILED', 'SYSTEM',
            'Cleanup failed: ' || SQLERRM, p_server_node, SYSDATE
        );
        COMMIT;
        RAISE;
END CLEANUP_EXPIRED_LOCKS;
/

-- Function to check if record is locked
CREATE OR REPLACE FUNCTION IS_RECORD_LOCKED(
    p_record_type VARCHAR2,
    p_record_key VARCHAR2,
    p_exclude_session VARCHAR2 DEFAULT NULL
) RETURN VARCHAR2
IS
    v_lock_count NUMBER := 0;
    v_lock_user VARCHAR2(50);
    v_lock_session VARCHAR2(100);
    v_lock_type VARCHAR2(20);
    v_expires_date DATE;
    
BEGIN
    SELECT COUNT(*), 
           MAX(USER_ID), 
           MAX(SESSION_ID), 
           MAX(LOCK_TYPE),
           MAX(EXPIRES_DATE)
    INTO v_lock_count, 
         v_lock_user, 
         v_lock_session, 
         v_lock_type,
         v_expires_date
    FROM NC_RECORD_LOCKS
    WHERE RECORD_TYPE = p_record_type
      AND RECORD_KEY = p_record_key
      AND LOCK_STATUS = 'ACTIVE'
      AND EXPIRES_DATE > SYSDATE
      AND LAST_HEARTBEAT > SYSDATE - INTERVAL '10' MINUTE
      AND (p_exclude_session IS NULL OR SESSION_ID != p_exclude_session);
    
    IF v_lock_count > 0 THEN
        RETURN 'LOCKED|' || v_lock_user || '|' || v_lock_session || '|' || v_lock_type || '|' || TO_CHAR(v_expires_date, 'YYYY-MM-DD HH24:MI:SS');
    ELSE
        RETURN 'UNLOCKED';
    END IF;
    
EXCEPTION
    WHEN OTHERS THEN
        RETURN 'ERROR|' || SQLERRM;
END IS_RECORD_LOCKED;
/

-- Procedure to get lock status with detailed information
CREATE OR REPLACE PROCEDURE GET_LOCK_STATUS(
    p_record_type VARCHAR2,
    p_record_key VARCHAR2,
    p_session_id VARCHAR2 DEFAULT NULL,
    p_result OUT SYS_REFCURSOR
)
IS
BEGIN
    OPEN p_result FOR
        SELECT 
            LOCK_ID,
            LOCK_TYPE,
            LOCK_STATUS,
            SESSION_ID,
            USER_ID,
            CLIENT_IP,
            LOCK_TOKEN,
            ACQUIRED_DATE,
            LAST_HEARTBEAT,
            EXPIRES_DATE,
            RELEASE_REASON,
            SERVER_NODE,
            CASE 
                WHEN LOCK_STATUS = 'ACTIVE' AND EXPIRES_DATE > SYSDATE AND LAST_HEARTBEAT > SYSDATE - INTERVAL '10' MINUTE 
                THEN 'ACTIVE'
                WHEN LOCK_STATUS = 'ACTIVE' AND (EXPIRES_DATE <= SYSDATE OR LAST_HEARTBEAT <= SYSDATE - INTERVAL '10' MINUTE)
                THEN 'STALE'
                ELSE LOCK_STATUS
            END AS COMPUTED_STATUS,
            CASE 
                WHEN SESSION_ID = p_session_id THEN 'OWNED'
                ELSE 'OTHER'
            END AS OWNERSHIP
        FROM NC_RECORD_LOCKS
        WHERE RECORD_TYPE = p_record_type
          AND RECORD_KEY = p_record_key
        ORDER BY 
            CASE WHEN LOCK_STATUS = 'ACTIVE' THEN 1 ELSE 2 END,
            ACQUIRED_DATE DESC;
END GET_LOCK_STATUS;
/

dbms_output.put_line('Lock management stored procedures created successfully');

/