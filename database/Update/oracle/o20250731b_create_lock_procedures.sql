-- --------------------------------------------------------------------------
-- File: o20250731b_create_lock_procedures.sql
-- Purpose: Create stored procedures for atomic lock operations
-- Date: 2025-07-31
-- --------------------------------------------------------------------------

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

declare
  v_result number;
begin
  v_result := update_begin_step('o20250731b', '1.0');
  if v_result = 1 then
    dbms_output.put_line('Update step o20250731b already completed or failed validation.');
    RAISE_APPLICATION_ERROR(-20001, 'Update step already completed or failed validation');
  end if;
  dbms_output.put_line('Starting o20250731b - Create lock management procedures');
end;
/

-- Function to get next LOCK_ID from Z_GLOBAL_ID
CREATE OR REPLACE FUNCTION GET_NEXT_LOCK_ID
RETURN NUMBER
IS
  v_next_id NUMBER;
BEGIN
  UPDATE Z_GLOBAL_ID 
  SET NEXT_ID = NEXT_ID + 1 
  WHERE NAME = 'LOCK_RECORDS_ID' 
  RETURNING NEXT_ID INTO v_next_id;
  
  RETURN v_next_id;
END GET_NEXT_LOCK_ID;
/

-- Procedure to acquire a record lock
CREATE OR REPLACE PROCEDURE ACQUIRE_RECORD_LOCK (
  p_record_id IN VARCHAR2,
  p_record_type IN VARCHAR2,
  p_user_id IN VARCHAR2,
  p_session_id IN VARCHAR2,
  p_lock_type IN VARCHAR2 DEFAULT 'EDIT',
  p_timeout_minutes IN NUMBER DEFAULT 30,
  p_host_name IN VARCHAR2 DEFAULT NULL,
  p_client_ip IN VARCHAR2 DEFAULT NULL,
  p_browser_info IN VARCHAR2 DEFAULT NULL,
  p_result OUT NUMBER,
  p_message OUT VARCHAR2,
  p_lock_owner OUT VARCHAR2
)
IS
  v_existing_count NUMBER;
  v_existing_user VARCHAR2(50);
  v_existing_session VARCHAR2(100);
  v_existing_expiry DATE;
  v_lock_id NUMBER;
  v_expiry_time DATE;
BEGIN
  -- Set default result to failure
  p_result := 0;
  p_message := '';
  p_lock_owner := '';
  
  -- Calculate expiry time
  v_expiry_time := SYSDATE + (p_timeout_minutes / 1440); -- Convert minutes to days
  
  -- Clean up expired locks first
  DELETE FROM LOCK_RECORDS 
  WHERE EXPIRY_TIME < SYSDATE;
  
  -- Check if record is already locked
  SELECT COUNT(*), MAX(USER_ID), MAX(SESSION_ID), MAX(EXPIRY_TIME)
  INTO v_existing_count, v_existing_user, v_existing_session, v_existing_expiry
  FROM LOCK_RECORDS 
  WHERE RECORD_ID = p_record_id 
    AND RECORD_TYPE = p_record_type;
  
  IF v_existing_count > 0 THEN
    -- Record is already locked
    IF v_existing_user = p_user_id AND v_existing_session = p_session_id THEN
      -- Same user and session - extend the lock
      UPDATE LOCK_RECORDS 
      SET EXPIRY_TIME = v_expiry_time,
          LOCK_TIMESTAMP = SYSDATE,
          MODIFIED_DATE = SYSDATE,
          HOST_NAME = NVL(p_host_name, HOST_NAME),
          CLIENT_IP = NVL(p_client_ip, CLIENT_IP),
          BROWSER_INFO = NVL(p_browser_info, BROWSER_INFO)
      WHERE RECORD_ID = p_record_id 
        AND RECORD_TYPE = p_record_type;
      
      p_result := 1;
      p_message := 'Lock extended successfully';
      p_lock_owner := p_user_id;
    ELSE
      -- Different user has the lock
      p_result := 0;
      p_message := 'Record is locked by another user until ' || TO_CHAR(v_existing_expiry, 'YYYY-MM-DD HH24:MI:SS');
      p_lock_owner := v_existing_user;
    END IF;
  ELSE
    -- Record is not locked - acquire new lock
    v_lock_id := GET_NEXT_LOCK_ID();
    
    INSERT INTO LOCK_RECORDS (
      LOCK_ID, RECORD_ID, RECORD_TYPE, USER_ID, SESSION_ID,
      LOCK_TIMESTAMP, LOCK_TYPE, EXPIRY_TIME, HOST_NAME, CLIENT_IP,
      BROWSER_INFO, CREATED_DATE, MODIFIED_DATE, WHO_MODIFIED
    ) VALUES (
      v_lock_id, p_record_id, p_record_type, p_user_id, p_session_id,
      SYSDATE, p_lock_type, v_expiry_time, p_host_name, p_client_ip,
      p_browser_info, SYSDATE, SYSDATE, p_user_id
    );
    
    p_result := 1;
    p_message := 'Lock acquired successfully until ' || TO_CHAR(v_expiry_time, 'YYYY-MM-DD HH24:MI:SS');
    p_lock_owner := p_user_id;
  END IF;
  
  COMMIT;
  
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    p_result := 0;
    p_message := 'Error acquiring lock: ' || SQLERRM;
    p_lock_owner := '';
END ACQUIRE_RECORD_LOCK;
/

-- Procedure to release a record lock
CREATE OR REPLACE PROCEDURE RELEASE_RECORD_LOCK (
  p_record_id IN VARCHAR2,
  p_record_type IN VARCHAR2,
  p_user_id IN VARCHAR2,
  p_session_id IN VARCHAR2,
  p_result OUT NUMBER,
  p_message OUT VARCHAR2
)
IS
  v_existing_count NUMBER;
  v_existing_user VARCHAR2(50);
  v_existing_session VARCHAR2(100);
BEGIN
  -- Set default result to failure
  p_result := 0;
  p_message := '';
  
  -- Check if record is locked by this user/session
  SELECT COUNT(*), MAX(USER_ID), MAX(SESSION_ID)
  INTO v_existing_count, v_existing_user, v_existing_session
  FROM LOCK_RECORDS 
  WHERE RECORD_ID = p_record_id 
    AND RECORD_TYPE = p_record_type;
  
  IF v_existing_count = 0 THEN
    -- No lock exists
    p_result := 1;
    p_message := 'No lock exists for this record';
  ELSIF v_existing_user = p_user_id AND v_existing_session = p_session_id THEN
    -- User owns the lock - release it
    DELETE FROM LOCK_RECORDS 
    WHERE RECORD_ID = p_record_id 
      AND RECORD_TYPE = p_record_type
      AND USER_ID = p_user_id
      AND SESSION_ID = p_session_id;
    
    p_result := 1;
    p_message := 'Lock released successfully';
  ELSE
    -- Lock is owned by different user/session
    p_result := 0;
    p_message := 'Cannot release lock owned by different user/session';
  END IF;
  
  COMMIT;
  
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    p_result := 0;
    p_message := 'Error releasing lock: ' || SQLERRM;
END RELEASE_RECORD_LOCK;
/

-- Procedure to check if a record is locked
CREATE OR REPLACE PROCEDURE CHECK_RECORD_LOCK (
  p_record_id IN VARCHAR2,
  p_record_type IN VARCHAR2,
  p_is_locked OUT NUMBER,
  p_lock_owner OUT VARCHAR2,
  p_lock_timestamp OUT DATE,
  p_expiry_time OUT DATE,
  p_lock_type OUT VARCHAR2,
  p_can_edit OUT NUMBER,
  p_requesting_user IN VARCHAR2 DEFAULT NULL,
  p_requesting_session IN VARCHAR2 DEFAULT NULL
)
IS
  v_existing_count NUMBER;
BEGIN
  -- Clean up expired locks first
  DELETE FROM LOCK_RECORDS 
  WHERE EXPIRY_TIME < SYSDATE;
  
  -- Check current lock status
  SELECT COUNT(*), MAX(USER_ID), MAX(LOCK_TIMESTAMP), MAX(EXPIRY_TIME), MAX(LOCK_TYPE)
  INTO v_existing_count, p_lock_owner, p_lock_timestamp, p_expiry_time, p_lock_type
  FROM LOCK_RECORDS 
  WHERE RECORD_ID = p_record_id 
    AND RECORD_TYPE = p_record_type;
  
  IF v_existing_count > 0 THEN
    p_is_locked := 1;
    -- Check if requesting user can edit
    IF p_requesting_user IS NOT NULL AND p_requesting_session IS NOT NULL THEN
      IF p_lock_owner = p_requesting_user THEN
        -- Check if same session
        SELECT COUNT(*) INTO v_existing_count
        FROM LOCK_RECORDS 
        WHERE RECORD_ID = p_record_id 
          AND RECORD_TYPE = p_record_type
          AND USER_ID = p_requesting_user
          AND SESSION_ID = p_requesting_session;
        
        p_can_edit := CASE WHEN v_existing_count > 0 THEN 1 ELSE 0 END;
      ELSE
        p_can_edit := 0;
      END IF;
    ELSE
      p_can_edit := 0;
    END IF;
  ELSE
    p_is_locked := 0;
    p_lock_owner := NULL;
    p_lock_timestamp := NULL;
    p_expiry_time := NULL;
    p_lock_type := NULL;
    p_can_edit := 1;
  END IF;
  
  COMMIT;
  
EXCEPTION
  WHEN OTHERS THEN
    p_is_locked := -1; -- Error indicator
    p_lock_owner := 'ERROR: ' || SQLERRM;
    p_can_edit := 0;
END CHECK_RECORD_LOCK;
/

-- Procedure to cleanup expired locks
CREATE OR REPLACE PROCEDURE CLEANUP_EXPIRED_LOCKS (
  p_records_cleaned OUT NUMBER
)
IS
BEGIN
  -- Delete expired locks
  DELETE FROM LOCK_RECORDS 
  WHERE EXPIRY_TIME < SYSDATE;
  
  p_records_cleaned := SQL%ROWCOUNT;
  
  COMMIT;
  
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    p_records_cleaned := -1;
END CLEANUP_EXPIRED_LOCKS;
/

-- Procedure to force release all locks for a user/session
CREATE OR REPLACE PROCEDURE FORCE_RELEASE_USER_LOCKS (
  p_user_id IN VARCHAR2 DEFAULT NULL,
  p_session_id IN VARCHAR2 DEFAULT NULL,
  p_records_released OUT NUMBER
)
IS
BEGIN
  IF p_user_id IS NOT NULL AND p_session_id IS NOT NULL THEN
    -- Release locks for specific user and session
    DELETE FROM LOCK_RECORDS 
    WHERE USER_ID = p_user_id 
      AND SESSION_ID = p_session_id;
  ELSIF p_user_id IS NOT NULL THEN
    -- Release all locks for specific user
    DELETE FROM LOCK_RECORDS 
    WHERE USER_ID = p_user_id;
  ELSIF p_session_id IS NOT NULL THEN
    -- Release all locks for specific session
    DELETE FROM LOCK_RECORDS 
    WHERE SESSION_ID = p_session_id;
  ELSE
    -- No parameters provided - error
    RAISE_APPLICATION_ERROR(-20001, 'Must provide either user_id or session_id or both');
  END IF;
  
  p_records_released := SQL%ROWCOUNT;
  
  COMMIT;
  
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    p_records_released := -1;
END FORCE_RELEASE_USER_LOCKS;
/

Commit;

-- Mark the update step as completed
begin
  update_end_step('o20250731b');
  dbms_output.put_line('Update step o20250731b completed successfully.');
end;
/

Commit;
Exit;