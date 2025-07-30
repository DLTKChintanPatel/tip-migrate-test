/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create stored procedures for atomic lock acquisition and release operations
*/

-- Procedure to acquire a lock on an NC record
-- Returns: 0 = Success, 1 = Already locked by another user, 2 = Error
CREATE OR REPLACE PROCEDURE ACQUIRE_NC_LOCK (
    p_nc_id         IN NUMBER,
    p_user_id       IN VARCHAR2,
    p_session_id    IN VARCHAR2,
    p_lock_type     IN VARCHAR2 DEFAULT 'EDIT',
    p_result        OUT NUMBER,
    p_existing_user OUT VARCHAR2
) AS
    v_existing_user VARCHAR2(50);
    v_existing_session VARCHAR2(100);
    v_lock_id NUMBER;
    v_count NUMBER;
BEGIN
    -- Initialize output parameters
    p_result := 0;
    p_existing_user := NULL;
    
    -- Check if the NC record is already locked
    BEGIN
        SELECT USER_ID, SESSION_ID 
        INTO v_existing_user, v_existing_session
        FROM NC_LOCKS 
        WHERE NC_ID = p_nc_id;
        
        -- If same user and session, update the activity timestamp
        IF v_existing_user = p_user_id AND v_existing_session = p_session_id THEN
            UPDATE NC_LOCKS 
            SET LAST_ACTIVITY = SYSDATE,
                LOCK_TYPE = p_lock_type
            WHERE NC_ID = p_nc_id;
            COMMIT;
            p_result := 0; -- Success - lock refreshed
            RETURN;
        ELSE
            -- Already locked by different user/session
            p_result := 1;
            p_existing_user := v_existing_user;
            RETURN;
        END IF;
        
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            -- No existing lock, proceed to create new lock
            NULL;
    END;
    
    -- Verify NC record exists before creating lock
    SELECT COUNT(1) INTO v_count FROM NONCONFORM WHERE NCSN = p_nc_id;
    IF v_count = 0 THEN
        p_result := 2; -- Error - NC record not found
        RETURN;
    END IF;
    
    -- Generate new lock ID
    SELECT SEQ_NC_LOCKS_ID.NEXTVAL INTO v_lock_id FROM DUAL;
    
    -- Create new lock
    BEGIN
        INSERT INTO NC_LOCKS (
            LOCK_ID,
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TIMESTAMP,
            LAST_ACTIVITY,
            LOCK_TYPE
        ) VALUES (
            v_lock_id,
            p_nc_id,
            p_user_id,
            p_session_id,
            SYSDATE,
            SYSDATE,
            p_lock_type
        );
        COMMIT;
        p_result := 0; -- Success
        
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            -- Race condition - another process created lock first
            ROLLBACK;
            -- Try to get the existing lock info
            BEGIN
                SELECT USER_ID INTO v_existing_user FROM NC_LOCKS WHERE NC_ID = p_nc_id;
                p_result := 1;
                p_existing_user := v_existing_user;
            EXCEPTION
                WHEN NO_DATA_FOUND THEN
                    p_result := 2; -- Unexpected error
            END;
        WHEN OTHERS THEN
            ROLLBACK;
            p_result := 2; -- General error
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        p_result := 2; -- General error
END ACQUIRE_NC_LOCK;
/

-- Procedure to release a lock on an NC record
-- Returns: 0 = Success, 1 = Not locked or not owner, 2 = Error
CREATE OR REPLACE PROCEDURE RELEASE_NC_LOCK (
    p_nc_id         IN NUMBER,
    p_user_id       IN VARCHAR2,
    p_session_id    IN VARCHAR2,
    p_result        OUT NUMBER
) AS
    v_existing_user VARCHAR2(50);
    v_existing_session VARCHAR2(100);
    v_rows_deleted NUMBER;
BEGIN
    p_result := 0;
    
    -- Check if lock exists and belongs to the requesting user/session
    BEGIN
        SELECT USER_ID, SESSION_ID 
        INTO v_existing_user, v_existing_session
        FROM NC_LOCKS 
        WHERE NC_ID = p_nc_id;
        
        -- Verify ownership
        IF v_existing_user = p_user_id AND v_existing_session = p_session_id THEN
            -- Delete the lock
            DELETE FROM NC_LOCKS 
            WHERE NC_ID = p_nc_id 
            AND USER_ID = p_user_id 
            AND SESSION_ID = p_session_id;
            
            v_rows_deleted := SQL%ROWCOUNT;
            
            IF v_rows_deleted > 0 THEN
                COMMIT;
                p_result := 0; -- Success
            ELSE
                ROLLBACK;
                p_result := 1; -- Not found or not owner
            END IF;
        ELSE
            -- Lock exists but not owned by requesting user
            p_result := 1;
        END IF;
        
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            -- No lock exists
            p_result := 1;
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        p_result := 2; -- General error
END RELEASE_NC_LOCK;
/

-- Procedure to check lock status
-- Returns lock information if exists
CREATE OR REPLACE PROCEDURE CHECK_NC_LOCK (
    p_nc_id         IN NUMBER,
    p_is_locked     OUT NUMBER,
    p_lock_user     OUT VARCHAR2,
    p_lock_session  OUT VARCHAR2,
    p_lock_type     OUT VARCHAR2,
    p_lock_time     OUT DATE,
    p_last_activity OUT DATE
) AS
BEGIN
    -- Initialize output parameters
    p_is_locked := 0;
    p_lock_user := NULL;
    p_lock_session := NULL;
    p_lock_type := NULL;
    p_lock_time := NULL;
    p_last_activity := NULL;
    
    BEGIN
        SELECT 
            USER_ID,
            SESSION_ID,
            LOCK_TYPE,
            LOCK_TIMESTAMP,
            LAST_ACTIVITY
        INTO 
            p_lock_user,
            p_lock_session,
            p_lock_type,
            p_lock_time,
            p_last_activity
        FROM NC_LOCKS 
        WHERE NC_ID = p_nc_id;
        
        p_is_locked := 1;
        
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            p_is_locked := 0;
    END;
    
EXCEPTION
    WHEN OTHERS THEN
        -- Return not locked on error
        p_is_locked := 0;
END CHECK_NC_LOCK;
/

-- Procedure to clean up expired locks
-- Should be called periodically to remove stale locks
CREATE OR REPLACE PROCEDURE CLEANUP_EXPIRED_LOCKS (
    p_timeout_minutes   IN NUMBER DEFAULT 30,
    p_locks_cleaned     OUT NUMBER
) AS
    v_cutoff_time DATE;
BEGIN
    -- Calculate cutoff time
    v_cutoff_time := SYSDATE - (p_timeout_minutes / 1440); -- Convert minutes to days
    
    -- Delete expired locks
    DELETE FROM NC_LOCKS 
    WHERE LAST_ACTIVITY < v_cutoff_time;
    
    p_locks_cleaned := SQL%ROWCOUNT;
    COMMIT;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        p_locks_cleaned := 0;
END CLEANUP_EXPIRED_LOCKS;
/

-- Procedure to force release all locks for a specific user session
-- Useful when a user session ends unexpectedly
CREATE OR REPLACE PROCEDURE RELEASE_SESSION_LOCKS (
    p_user_id       IN VARCHAR2,
    p_session_id    IN VARCHAR2,
    p_locks_released OUT NUMBER
) AS
BEGIN
    DELETE FROM NC_LOCKS 
    WHERE USER_ID = p_user_id 
    AND SESSION_ID = p_session_id;
    
    p_locks_released := SQL%ROWCOUNT;
    COMMIT;
    
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        p_locks_released := 0;
END RELEASE_SESSION_LOCKS;
/