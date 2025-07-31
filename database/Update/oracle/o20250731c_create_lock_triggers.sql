-- --------------------------------------------------------------------------
-- File: o20250731c_create_lock_triggers.sql
-- Purpose: Create database triggers for automatic lock cleanup and maintenance
-- Date: 2025-07-31
-- --------------------------------------------------------------------------

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

declare
  v_result number;
begin
  v_result := update_begin_step('o20250731c', '1.0');
  if v_result = 1 then
    dbms_output.put_line('Update step o20250731c already completed or failed validation.');
    RAISE_APPLICATION_ERROR(-20001, 'Update step already completed or failed validation');
  end if;
  dbms_output.put_line('Starting o20250731c - Create lock management triggers');
end;
/

-- Trigger to automatically set MODIFIED_DATE on updates
CREATE OR REPLACE TRIGGER TRG_LOCK_RECORDS_UPDATE
  BEFORE UPDATE ON LOCK_RECORDS
  FOR EACH ROW
BEGIN
  :NEW.MODIFIED_DATE := SYSDATE;
END TRG_LOCK_RECORDS_UPDATE;
/

-- Trigger to automatically cleanup expired locks when NONCONFORM is accessed
-- This ensures locks are cleaned up during normal NC operations
CREATE OR REPLACE TRIGGER TRG_NONCONFORM_LOCK_CLEANUP
  BEFORE INSERT OR UPDATE ON NONCONFORM
  FOR EACH ROW
DECLARE
  v_cleaned_count NUMBER;
BEGIN
  -- Only cleanup occasionally to avoid performance impact
  -- Use MOD function with NCSN to distribute cleanup across operations
  IF MOD(:NEW.NCSN, 10) = 0 THEN
    -- Clean up expired locks
    DELETE FROM LOCK_RECORDS WHERE EXPIRY_TIME < SYSDATE;
    v_cleaned_count := SQL%ROWCOUNT;
    
    -- Log cleanup if significant number of locks were cleaned
    IF v_cleaned_count > 0 THEN
      INSERT INTO G_AUDIT_HOURLY_CNT (AUDIT_DATE, AUDIT_TYPE, COUNT_VALUE, COMMENTS)
      VALUES (SYSDATE, 'LOCK_CLEANUP', v_cleaned_count, 'Automatic lock cleanup from NONCONFORM trigger');
    END IF;
  END IF;
EXCEPTION
  WHEN OTHERS THEN
    -- Don't fail the main operation if cleanup fails
    NULL;
END TRG_NONCONFORM_LOCK_CLEANUP;
/

-- Trigger to automatically release locks when a NONCONFORM record is closed
CREATE OR REPLACE TRIGGER TRG_NONCONFORM_STATUS_LOCK_RELEASE
  AFTER UPDATE ON NONCONFORM
  FOR EACH ROW
WHEN (NEW.NC_STATUS = 'CLS' AND OLD.NC_STATUS != 'CLS')
BEGIN
  -- When NC is closed, release any locks on this record
  DELETE FROM LOCK_RECORDS 
  WHERE RECORD_ID = TO_CHAR(:NEW.NCSN) 
    AND RECORD_TYPE = 'NC';
    
EXCEPTION
  WHEN OTHERS THEN
    -- Don't fail the main operation if lock release fails
    NULL;
END TRG_NONCONFORM_STATUS_LOCK_RELEASE;
/

-- Create a job to periodically cleanup expired locks
-- This will run every 15 minutes to ensure locks don't accumulate
BEGIN
  -- First try to remove existing job if it exists
  BEGIN
    DBMS_SCHEDULER.DROP_JOB(job_name => 'LOCK_CLEANUP_JOB');
  EXCEPTION
    WHEN OTHERS THEN
      NULL; -- Job doesn't exist, continue
  END;
  
  -- Create the cleanup job
  DBMS_SCHEDULER.CREATE_JOB (
    job_name        => 'LOCK_CLEANUP_JOB',
    job_type        => 'PLSQL_BLOCK',
    job_action      => 'DECLARE
                         v_cleaned_count NUMBER;
                       BEGIN
                         CLEANUP_EXPIRED_LOCKS(v_cleaned_count);
                         IF v_cleaned_count > 0 THEN
                           INSERT INTO G_AUDIT_HOURLY_CNT (AUDIT_DATE, AUDIT_TYPE, COUNT_VALUE, COMMENTS)
                           VALUES (SYSDATE, ''LOCK_CLEANUP_JOB'', v_cleaned_count, ''Scheduled lock cleanup'');
                           COMMIT;
                         END IF;
                       END;',
    start_date      => SYSTIMESTAMP,
    repeat_interval => 'FREQ=MINUTELY;INTERVAL=15',
    enabled         => TRUE,
    comments        => 'Cleanup expired record locks every 15 minutes'
  );
  
  dbms_output.put_line('Lock cleanup job created successfully.');
END;
/

-- Create audit trigger to track lock operations for troubleshooting
CREATE OR REPLACE TRIGGER TRG_LOCK_RECORDS_AUDIT
  AFTER INSERT OR UPDATE OR DELETE ON LOCK_RECORDS
  FOR EACH ROW
DECLARE
  v_operation VARCHAR2(10);
  v_record_id VARCHAR2(50);
  v_user_id VARCHAR2(50);
BEGIN
  -- Determine operation type
  IF INSERTING THEN
    v_operation := 'INSERT';
    v_record_id := :NEW.RECORD_ID;
    v_user_id := :NEW.USER_ID;
  ELSIF UPDATING THEN
    v_operation := 'UPDATE';
    v_record_id := :NEW.RECORD_ID;
    v_user_id := :NEW.USER_ID;
  ELSIF DELETING THEN
    v_operation := 'DELETE';
    v_record_id := :OLD.RECORD_ID;
    v_user_id := :OLD.USER_ID;
  END IF;
  
  -- Log the operation (only log occasionally to avoid performance impact)
  IF MOD(EXTRACT(SECOND FROM SYSTIMESTAMP), 10) = 0 THEN
    INSERT INTO G_AUDIT_HOURLY_CNT (AUDIT_DATE, AUDIT_TYPE, COUNT_VALUE, COMMENTS)
    VALUES (SYSDATE, 'LOCK_' || v_operation, 1, 
            'Record: ' || v_record_id || ', User: ' || v_user_id);
  END IF;
  
EXCEPTION
  WHEN OTHERS THEN
    -- Don't fail the main operation if audit fails
    NULL;
END TRG_LOCK_RECORDS_AUDIT;
/

-- Create a view to easily see current locks with user information
CREATE OR REPLACE VIEW V_CURRENT_LOCKS AS
SELECT 
  lr.LOCK_ID,
  lr.RECORD_ID,
  lr.RECORD_TYPE,
  lr.USER_ID,
  ac.FIRSTNAME || ' ' || ac.LASTNAME AS USER_NAME,
  ac.EMAIL AS USER_EMAIL,
  lr.SESSION_ID,
  lr.LOCK_TIMESTAMP,
  lr.LOCK_TYPE,
  lr.EXPIRY_TIME,
  CASE 
    WHEN lr.EXPIRY_TIME < SYSDATE THEN 'EXPIRED'
    WHEN lr.EXPIRY_TIME < SYSDATE + (5/1440) THEN 'EXPIRING_SOON'
    ELSE 'ACTIVE'
  END AS LOCK_STATUS,
  lr.HOST_NAME,
  lr.CLIENT_IP,
  ROUND((lr.EXPIRY_TIME - SYSDATE) * 1440, 2) AS MINUTES_REMAINING
FROM LOCK_RECORDS lr
LEFT JOIN AC_IDS ac ON lr.USER_ID = ac.LOGINID
WHERE lr.EXPIRY_TIME >= SYSDATE - 1 -- Include recently expired for troubleshooting
ORDER BY lr.LOCK_TIMESTAMP DESC;
/

-- Create a view to show lock conflicts and potential issues
CREATE OR REPLACE VIEW V_LOCK_CONFLICTS AS
SELECT 
  nc.NCSN,
  nc.NCNUMBER,
  nc.NC_STATUS,
  nc.NC_WHO_RESP AS CURRENT_OWNER,
  lr.USER_ID AS LOCK_OWNER,
  lr.LOCK_TIMESTAMP,
  lr.EXPIRY_TIME,
  lr.LOCK_TYPE,
  CASE 
    WHEN nc.NC_WHO_RESP != lr.USER_ID THEN 'OWNERSHIP_MISMATCH'
    WHEN lr.EXPIRY_TIME < SYSDATE THEN 'EXPIRED_LOCK'
    ELSE 'OK'
  END AS CONFLICT_TYPE
FROM NONCONFORM nc
INNER JOIN LOCK_RECORDS lr ON TO_CHAR(nc.NCSN) = lr.RECORD_ID AND lr.RECORD_TYPE = 'NC'
WHERE nc.NC_STATUS NOT IN ('CLS', 'CAN')
  AND (nc.NC_WHO_RESP != lr.USER_ID OR lr.EXPIRY_TIME < SYSDATE);
/

Commit;

-- Mark the update step as completed
begin
  update_end_step('o20250731c');
  dbms_output.put_line('Update step o20250731c completed successfully.');
end;
/

Commit;
Exit;