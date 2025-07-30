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
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_CLEANUP_ON_DELETE
    BEFORE DELETE ON NONCONFORM
    FOR EACH ROW
BEGIN
    -- Remove any locks associated with the NC being deleted
    DELETE FROM NC_LOCKS WHERE NC_ID = :OLD.NCSN;
END TRG_NC_LOCKS_CLEANUP_ON_DELETE;
/

-- Trigger to automatically update LAST_ACTIVITY when NC records are modified
-- This helps detect active editing sessions
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_UPDATE_ACTIVITY
    AFTER UPDATE ON NONCONFORM
    FOR EACH ROW
BEGIN
    -- Update last activity for any existing lock on this NC
    UPDATE NC_LOCKS 
    SET LAST_ACTIVITY = SYSDATE
    WHERE NC_ID = :NEW.NCSN;
END TRG_NC_LOCKS_UPDATE_ACTIVITY;
/

-- Trigger to validate lock data integrity
-- Ensures lock records are properly formatted and valid
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_VALIDATE
    BEFORE INSERT OR UPDATE ON NC_LOCKS
    FOR EACH ROW
DECLARE
    v_nc_exists NUMBER;
    v_max_session_length NUMBER := 100;
    v_max_user_length NUMBER := 50;
BEGIN
    -- Validate NC_ID exists
    SELECT COUNT(1) INTO v_nc_exists FROM NONCONFORM WHERE NCSN = :NEW.NC_ID;
    IF v_nc_exists = 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'NC_ID does not exist in NONCONFORM table: ' || :NEW.NC_ID);
    END IF;
    
    -- Validate required fields are not empty
    IF :NEW.USER_ID IS NULL OR LENGTH(TRIM(:NEW.USER_ID)) = 0 THEN
        RAISE_APPLICATION_ERROR(-20002, 'USER_ID cannot be null or empty');
    END IF;
    
    IF :NEW.SESSION_ID IS NULL OR LENGTH(TRIM(:NEW.SESSION_ID)) = 0 THEN
        RAISE_APPLICATION_ERROR(-20003, 'SESSION_ID cannot be null or empty');
    END IF;
    
    IF :NEW.LOCK_TYPE IS NULL OR :NEW.LOCK_TYPE NOT IN ('EDIT', 'VIEW', 'EXCLUSIVE') THEN
        RAISE_APPLICATION_ERROR(-20004, 'LOCK_TYPE must be EDIT, VIEW, or EXCLUSIVE');
    END IF;
    
    -- Validate field lengths
    IF LENGTH(:NEW.USER_ID) > v_max_user_length THEN
        RAISE_APPLICATION_ERROR(-20005, 'USER_ID exceeds maximum length of ' || v_max_user_length);
    END IF;
    
    IF LENGTH(:NEW.SESSION_ID) > v_max_session_length THEN
        RAISE_APPLICATION_ERROR(-20006, 'SESSION_ID exceeds maximum length of ' || v_max_session_length);
    END IF;
    
    -- Ensure timestamps are set
    IF :NEW.LOCK_TIMESTAMP IS NULL THEN
        :NEW.LOCK_TIMESTAMP := SYSDATE;
    END IF;
    
    IF :NEW.LAST_ACTIVITY IS NULL THEN
        :NEW.LAST_ACTIVITY := SYSDATE;
    END IF;
    
    -- Ensure LAST_ACTIVITY is not earlier than LOCK_TIMESTAMP
    IF :NEW.LAST_ACTIVITY < :NEW.LOCK_TIMESTAMP THEN
        :NEW.LAST_ACTIVITY := :NEW.LOCK_TIMESTAMP;
    END IF;
    
END TRG_NC_LOCKS_VALIDATE;
/

-- Create a scheduled job to automatically clean up expired locks
-- This job runs every 15 minutes to clean locks older than 30 minutes
BEGIN
    -- Drop the job if it already exists
    BEGIN
        DBMS_SCHEDULER.DROP_JOB(job_name => 'JOB_CLEANUP_EXPIRED_NC_LOCKS');
    EXCEPTION
        WHEN OTHERS THEN
            NULL; -- Job doesn't exist, continue
    END;
    
    -- Create the cleanup job
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'JOB_CLEANUP_EXPIRED_NC_LOCKS',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'DECLARE v_cleaned NUMBER; BEGIN CLEANUP_EXPIRED_LOCKS(30, v_cleaned); END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=MINUTELY;INTERVAL=15', -- Every 15 minutes
        enabled         => TRUE,
        comments        => 'Automatically clean up expired NC locks (older than 30 minutes)'
    );
END;
/

-- Create audit trigger to log lock operations for monitoring
-- This helps with debugging and monitoring lock usage patterns
CREATE TABLE NC_LOCKS_AUDIT (
    AUDIT_ID        NUMBER(10)      NOT NULL,
    OPERATION       VARCHAR2(20)    NOT NULL,
    NC_ID           NUMBER(10)      NOT NULL,
    USER_ID         VARCHAR2(50)    NOT NULL,
    SESSION_ID      VARCHAR2(100)   NOT NULL,
    LOCK_TYPE       VARCHAR2(20),
    OPERATION_TIME  DATE            NOT NULL,
    CONSTRAINT PK_NC_LOCKS_AUDIT PRIMARY KEY (AUDIT_ID)
);

-- Create sequence for audit table
CREATE SEQUENCE SEQ_NC_LOCKS_AUDIT_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOMAXVALUE;

-- Audit trigger for NC_LOCKS operations
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_AUDIT
    AFTER INSERT OR DELETE ON NC_LOCKS
    FOR EACH ROW
DECLARE
    v_operation VARCHAR2(20);
    v_nc_id NUMBER(10);
    v_user_id VARCHAR2(50);
    v_session_id VARCHAR2(100);
    v_lock_type VARCHAR2(20);
BEGIN
    IF INSERTING THEN
        v_operation := 'ACQUIRE';
        v_nc_id := :NEW.NC_ID;
        v_user_id := :NEW.USER_ID;
        v_session_id := :NEW.SESSION_ID;
        v_lock_type := :NEW.LOCK_TYPE;
    ELSIF DELETING THEN
        v_operation := 'RELEASE';
        v_nc_id := :OLD.NC_ID;
        v_user_id := :OLD.USER_ID;
        v_session_id := :OLD.SESSION_ID;
        v_lock_type := :OLD.LOCK_TYPE;
    END IF;
    
    INSERT INTO NC_LOCKS_AUDIT (
        AUDIT_ID,
        OPERATION,
        NC_ID,
        USER_ID,
        SESSION_ID,
        LOCK_TYPE,
        OPERATION_TIME
    ) VALUES (
        SEQ_NC_LOCKS_AUDIT_ID.NEXTVAL,
        v_operation,
        v_nc_id,
        v_user_id,
        v_session_id,
        v_lock_type,
        SYSDATE
    );
END TRG_NC_LOCKS_AUDIT;
/

-- Create a view for easy monitoring of current locks
CREATE OR REPLACE VIEW V_NC_LOCKS_STATUS AS
SELECT 
    l.NC_ID,
    l.USER_ID,
    l.SESSION_ID,
    l.LOCK_TYPE,
    l.LOCK_TIMESTAMP,
    l.LAST_ACTIVITY,
    ROUND((SYSDATE - l.LAST_ACTIVITY) * 1440, 2) AS MINUTES_SINCE_ACTIVITY,
    CASE 
        WHEN (SYSDATE - l.LAST_ACTIVITY) * 1440 > 30 THEN 'EXPIRED'
        WHEN (SYSDATE - l.LAST_ACTIVITY) * 1440 > 15 THEN 'WARNING'
        ELSE 'ACTIVE'
    END AS LOCK_STATUS,
    n.NC_STATUS,
    n.NC_PN,
    n.NCNUMBER
FROM NC_LOCKS l
LEFT JOIN NONCONFORM n ON l.NC_ID = n.NCSN
ORDER BY l.LAST_ACTIVITY DESC;

-- Add comments for audit table
COMMENT ON TABLE NC_LOCKS_AUDIT IS 'Audit trail for NC lock operations';
COMMENT ON COLUMN NC_LOCKS_AUDIT.AUDIT_ID IS 'Unique identifier for audit record';
COMMENT ON COLUMN NC_LOCKS_AUDIT.OPERATION IS 'Type of operation: ACQUIRE or RELEASE';
COMMENT ON COLUMN NC_LOCKS_AUDIT.NC_ID IS 'NC record that was locked/unlocked';
COMMENT ON COLUMN NC_LOCKS_AUDIT.USER_ID IS 'User who performed the operation';
COMMENT ON COLUMN NC_LOCKS_AUDIT.SESSION_ID IS 'Session ID of the operation';
COMMENT ON COLUMN NC_LOCKS_AUDIT.LOCK_TYPE IS 'Type of lock that was acquired/released';
COMMENT ON COLUMN NC_LOCKS_AUDIT.OPERATION_TIME IS 'When the operation occurred';

COMMENT ON VIEW V_NC_LOCKS_STATUS IS 'Real-time view of current NC locks with status information';