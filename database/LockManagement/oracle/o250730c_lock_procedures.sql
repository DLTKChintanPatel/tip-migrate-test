/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create stored procedures for NC record lock management
 New Procedures: Lock acquisition, release, conflict detection, cleanup
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250730c';
  res := update_begin_step(filename, '8.0.0');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Create NC Lock Management Procedures
	  -- ----------------------------------------------------------------------

      -- Procedure to acquire a lock on an NC record
      Execute Immediate 
      'CREATE OR REPLACE PROCEDURE ACQUIRE_NC_LOCK (
        p_ncsn IN NUMBER,
        p_lock_type IN VARCHAR2,
        p_session_id IN VARCHAR2,
        p_user_id IN VARCHAR2,
        p_timeout_minutes IN NUMBER DEFAULT 30,
        p_client_info IN VARCHAR2 DEFAULT NULL,
        p_business_unit IN VARCHAR2,
        p_result OUT NUMBER,
        p_message OUT VARCHAR2
      ) AS
        v_existing_lock_count NUMBER;
        v_lock_id NUMBER;
        v_version_id NUMBER;
        v_version_number NUMBER;
        v_expiry_time TIMESTAMP;
      BEGIN
        -- Set expiry time
        v_expiry_time := CURRENT_TIMESTAMP + INTERVAL ''''''''|| p_timeout_minutes ||'''''''' MINUTE;
        
        -- Check for existing locks
        SELECT COUNT(*) INTO v_existing_lock_count
        FROM NC_RECORD_LOCKS
        WHERE NCSN = p_ncsn AND LOCK_STATUS = ''''ACTIVE'''';
        
        -- Handle lock acquisition logic
        IF v_existing_lock_count = 0 THEN
          -- No existing lock, acquire new lock
          SELECT SEQ_NC_RECORD_LOCKS.NEXTVAL INTO v_lock_id FROM DUAL;
          
          INSERT INTO NC_RECORD_LOCKS (
            LOCK_ID, NCSN, LOCK_TYPE, LOCK_STATUS, SESSION_ID, USER_ID,
            LOCK_TIMESTAMP, LAST_ACTIVITY, EXPIRY_TIME, CLIENT_INFO, BUSINESS_UNIT
          ) VALUES (
            v_lock_id, p_ncsn, p_lock_type, ''''ACTIVE'''', p_session_id, p_user_id,
            CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, v_expiry_time, p_client_info, p_business_unit
          );
          
          -- Log history
          SELECT SEQ_NC_LOCK_HISTORY.NEXTVAL INTO v_lock_id FROM DUAL;
          INSERT INTO NC_LOCK_HISTORY (
            HISTORY_ID, NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
            ACTION_TIMESTAMP, CLIENT_INFO, BUSINESS_UNIT, SUCCESS_FLAG
          ) VALUES (
            v_lock_id, p_ncsn, p_lock_type, ''''ACQUIRE'''', p_session_id, p_user_id,
            CURRENT_TIMESTAMP, p_client_info, p_business_unit, ''''Y''''
          );
          
          -- Create version record
          SELECT NVL(MAX(VERSION_NUMBER), 0) + 1 INTO v_version_number
          FROM NC_RECORD_VERSIONS WHERE NCSN = p_ncsn;
          
          SELECT SEQ_NC_RECORD_VERSIONS.NEXTVAL INTO v_version_id FROM DUAL;
          INSERT INTO NC_RECORD_VERSIONS (
            VERSION_ID, NCSN, VERSION_NUMBER, MODIFICATION_TIMESTAMP, MODIFIED_BY,
            SESSION_ID, MODIFICATION_TYPE, BUSINESS_UNIT, IS_CURRENT
          ) VALUES (
            v_version_id, p_ncsn, v_version_number, CURRENT_TIMESTAMP, p_user_id,
            p_session_id, ''''LOCK'''', p_business_unit, ''''Y''''
          );
          
          COMMIT;
          p_result := 1; -- Success
          p_message := ''''Lock acquired successfully'''';
          
        ELSE
          -- Check if lock is held by same session
          SELECT COUNT(*) INTO v_existing_lock_count
          FROM NC_RECORD_LOCKS
          WHERE NCSN = p_ncsn AND SESSION_ID = p_session_id AND LOCK_STATUS = ''''ACTIVE'''';
          
          IF v_existing_lock_count > 0 THEN
            -- Update existing lock activity
            UPDATE NC_RECORD_LOCKS 
            SET LAST_ACTIVITY = CURRENT_TIMESTAMP,
                EXPIRY_TIME = v_expiry_time
            WHERE NCSN = p_ncsn AND SESSION_ID = p_session_id AND LOCK_STATUS = ''''ACTIVE'''';
            
            COMMIT;
            p_result := 1; -- Success (renewed)
            p_message := ''''Lock renewed successfully'''';
          ELSE
            -- Lock conflict
            p_result := 0; -- Failure
            p_message := ''''Record is locked by another user'''';
            
            -- Log failed attempt
            SELECT SEQ_NC_LOCK_HISTORY.NEXTVAL INTO v_lock_id FROM DUAL;
            INSERT INTO NC_LOCK_HISTORY (
              HISTORY_ID, NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
              ACTION_TIMESTAMP, CLIENT_INFO, BUSINESS_UNIT, SUCCESS_FLAG, ERROR_MESSAGE
            ) VALUES (
              v_lock_id, p_ncsn, p_lock_type, ''''CONFLICT'''', p_session_id, p_user_id,
              CURRENT_TIMESTAMP, p_client_info, p_business_unit, ''''N'''', p_message
            );
            COMMIT;
          END IF;
        END IF;
        
      EXCEPTION
        WHEN OTHERS THEN
          ROLLBACK;
          p_result := -1; -- Error
          p_message := ''''Error acquiring lock: '''' || SQLERRM;
      END;';

      dbms_output.put_line('Created ACQUIRE_NC_LOCK procedure');

      -- Procedure to release a lock
      Execute Immediate 
      'CREATE OR REPLACE PROCEDURE RELEASE_NC_LOCK (
        p_ncsn IN NUMBER,
        p_session_id IN VARCHAR2,
        p_user_id IN VARCHAR2,
        p_result OUT NUMBER,
        p_message OUT VARCHAR2
      ) AS
        v_lock_count NUMBER;
        v_history_id NUMBER;
        v_lock_start TIMESTAMP;
        v_duration_ms NUMBER;
      BEGIN
        -- Check if lock exists and belongs to this session
        SELECT COUNT(*), MAX(LOCK_TIMESTAMP) INTO v_lock_count, v_lock_start
        FROM NC_RECORD_LOCKS
        WHERE NCSN = p_ncsn AND SESSION_ID = p_session_id AND LOCK_STATUS = ''''ACTIVE'''';
        
        IF v_lock_count > 0 THEN
          -- Calculate lock duration
          v_duration_ms := EXTRACT(DAY FROM (CURRENT_TIMESTAMP - v_lock_start)) * 86400000 +
                          EXTRACT(HOUR FROM (CURRENT_TIMESTAMP - v_lock_start)) * 3600000 +
                          EXTRACT(MINUTE FROM (CURRENT_TIMESTAMP - v_lock_start)) * 60000 +
                          EXTRACT(SECOND FROM (CURRENT_TIMESTAMP - v_lock_start)) * 1000;
          
          -- Release the lock
          UPDATE NC_RECORD_LOCKS 
          SET LOCK_STATUS = ''''RELEASED'''',
              LAST_ACTIVITY = CURRENT_TIMESTAMP
          WHERE NCSN = p_ncsn AND SESSION_ID = p_session_id AND LOCK_STATUS = ''''ACTIVE'''';
          
          -- Log history
          SELECT SEQ_NC_LOCK_HISTORY.NEXTVAL INTO v_history_id FROM DUAL;
          INSERT INTO NC_LOCK_HISTORY (
            HISTORY_ID, NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
            ACTION_TIMESTAMP, LOCK_DURATION_MS, BUSINESS_UNIT, SUCCESS_FLAG
          ) VALUES (
            v_history_id, p_ncsn, ''''WRITE'''', ''''RELEASE'''', p_session_id, p_user_id,
            CURRENT_TIMESTAMP, v_duration_ms, ''''PRD'''', ''''Y''''
          );
          
          COMMIT;
          p_result := 1; -- Success
          p_message := ''''Lock released successfully'''';
        ELSE
          p_result := 0; -- No lock to release
          p_message := ''''No active lock found for this session'''';
        END IF;
        
      EXCEPTION
        WHEN OTHERS THEN
          ROLLBACK;
          p_result := -1; -- Error
          p_message := ''''Error releasing lock: '''' || SQLERRM;
      END;';

      dbms_output.put_line('Created RELEASE_NC_LOCK procedure');

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

Exit;