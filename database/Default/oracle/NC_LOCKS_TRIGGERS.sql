SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('NC_LOCKS_TRIGGERS');
end;
/

-- Trigger to auto-populate LOCK_ID using sequence
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_ID
    BEFORE INSERT ON NC_LOCKS
    FOR EACH ROW
BEGIN
    IF :NEW.LOCK_ID IS NULL THEN
        SELECT SEQ_NC_LOCKS_ID.NEXTVAL INTO :NEW.LOCK_ID FROM DUAL;
    END IF;
END;
/

-- Trigger to automatically set EXPIRES_AT based on LOCK_TYPE
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_EXPIRES
    BEFORE INSERT OR UPDATE ON NC_LOCKS
    FOR EACH ROW
BEGIN
    -- Set expiration time based on lock type (default: 30 minutes)
    IF :NEW.LOCK_TYPE = 'EDIT' THEN
        :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL '30' MINUTE;
    ELSIF :NEW.LOCK_TYPE = 'VIEW' THEN
        :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL '15' MINUTE;
    ELSIF :NEW.LOCK_TYPE = 'ADMIN' THEN
        :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL '60' MINUTE;
    END IF;
END;
/

-- Trigger to update STATUS when lock expires
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_CLEANUP
    BEFORE SELECT ON NC_LOCKS
BEGIN
    -- Clean up expired locks before any SELECT operation
    UPDATE NC_LOCKS 
    SET STATUS = 'EXPIRED'
    WHERE STATUS = 'ACTIVE' 
      AND EXPIRES_AT < SYSDATE;
      
    -- Remove very old expired locks (older than 24 hours)
    DELETE FROM NC_LOCKS 
    WHERE STATUS = 'EXPIRED' 
      AND EXPIRES_AT < SYSDATE - INTERVAL '24' HOUR;
END;
/

-- Procedure to be called by scheduler for periodic cleanup
CREATE OR REPLACE PROCEDURE SP_CLEANUP_EXPIRED_LOCKS
AS
BEGIN
    -- Mark expired locks
    UPDATE NC_LOCKS 
    SET STATUS = 'EXPIRED'
    WHERE STATUS = 'ACTIVE' 
      AND EXPIRES_AT < SYSDATE;
      
    -- Log cleanup activity
    DBMS_OUTPUT.PUT_LINE('Marked ' || SQL%ROWCOUNT || ' locks as expired');
    
    -- Remove old expired locks (older than 24 hours)
    DELETE FROM NC_LOCKS 
    WHERE STATUS = 'EXPIRED' 
      AND EXPIRES_AT < SYSDATE - INTERVAL '24' HOUR;
      
    -- Log cleanup activity
    DBMS_OUTPUT.PUT_LINE('Removed ' || SQL%ROWCOUNT || ' old expired locks');
    
    COMMIT;
END;
/

-- Create database job to run cleanup every 5 minutes
BEGIN
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'JOB_NC_LOCKS_CLEANUP',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'BEGIN SP_CLEANUP_EXPIRED_LOCKS; END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=MINUTELY;INTERVAL=5',
        enabled         => TRUE,
        comments        => 'Cleanup expired NC locks every 5 minutes'
    );
END;
/

COMMIT;
EXIT;