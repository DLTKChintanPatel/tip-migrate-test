/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create conflict detection and cleanup procedures for NC locks
 New Procedures: Version conflict detection, lock cleanup, timeout management
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250730d';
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
	  --			Create Conflict Detection and Cleanup Procedures
	  -- ----------------------------------------------------------------------

      -- Procedure to check for version conflicts before saving
      Execute Immediate 
      'CREATE OR REPLACE PROCEDURE CHECK_NC_VERSION_CONFLICT (
        p_ncsn IN NUMBER,
        p_expected_version IN NUMBER,
        p_session_id IN VARCHAR2,
        p_result OUT NUMBER,
        p_current_version OUT NUMBER,
        p_message OUT VARCHAR2
      ) AS
        v_actual_version NUMBER;
        v_lock_exists NUMBER;
      BEGIN
        -- Get current version
        SELECT NVL(MAX(VERSION_NUMBER), 0) INTO v_actual_version
        FROM NC_RECORD_VERSIONS 
        WHERE NCSN = p_ncsn AND IS_CURRENT = ''''Y'''';
        
        p_current_version := v_actual_version;
        
        -- Check if version matches expectation
        IF v_actual_version = p_expected_version THEN
          -- Check if we have an active lock
          SELECT COUNT(*) INTO v_lock_exists
          FROM NC_RECORD_LOCKS
          WHERE NCSN = p_ncsn AND SESSION_ID = p_session_id AND LOCK_STATUS = ''''ACTIVE'''';
          
          IF v_lock_exists > 0 THEN
            p_result := 1; -- No conflict, can proceed
            p_message := ''''Version check passed, no conflicts detected'''';
          ELSE
            p_result := 0; -- No lock held
            p_message := ''''No active lock held for this record'''';
          END IF;
        ELSE
          p_result := -1; -- Version conflict detected
          p_message := ''''Version conflict: expected '''' || p_expected_version || 
                      '''', actual '''' || v_actual_version || 
                      ''''. Record was modified by another user.'''';
        END IF;
        
      EXCEPTION
        WHEN OTHERS THEN
          p_result := -2; -- Error
          p_message := ''''Error checking version: '''' || SQLERRM;
      END;';

      dbms_output.put_line('Created CHECK_NC_VERSION_CONFLICT procedure');

      -- Procedure to update record version after successful save
      Execute Immediate 
      'CREATE OR REPLACE PROCEDURE UPDATE_NC_VERSION (
        p_ncsn IN NUMBER,
        p_session_id IN VARCHAR2,
        p_user_id IN VARCHAR2,
        p_checksum IN VARCHAR2,
        p_business_unit IN VARCHAR2,
        p_new_version OUT NUMBER,
        p_result OUT NUMBER,
        p_message OUT VARCHAR2
      ) AS
        v_version_id NUMBER;
        v_current_version NUMBER;
      BEGIN
        -- Mark previous versions as not current
        UPDATE NC_RECORD_VERSIONS 
        SET IS_CURRENT = ''''N'''' 
        WHERE NCSN = p_ncsn AND IS_CURRENT = ''''Y'''';
        
        -- Get next version number
        SELECT NVL(MAX(VERSION_NUMBER), 0) + 1 INTO v_current_version
        FROM NC_RECORD_VERSIONS WHERE NCSN = p_ncsn;
        
        -- Create new version record
        SELECT SEQ_NC_RECORD_VERSIONS.NEXTVAL INTO v_version_id FROM DUAL;
        INSERT INTO NC_RECORD_VERSIONS (
          VERSION_ID, NCSN, VERSION_NUMBER, MODIFICATION_TIMESTAMP, MODIFIED_BY,
          SESSION_ID, RECORD_CHECKSUM, MODIFICATION_TYPE, BUSINESS_UNIT, IS_CURRENT
        ) VALUES (
          v_version_id, p_ncsn, v_current_version, CURRENT_TIMESTAMP, p_user_id,
          p_session_id, p_checksum, ''''UPDATE'''', p_business_unit, ''''Y''''
        );
        
        COMMIT;
        p_new_version := v_current_version;
        p_result := 1; -- Success
        p_message := ''''Version updated to '''' || v_current_version;
        
      EXCEPTION
        WHEN OTHERS THEN
          ROLLBACK;
          p_result := -1; -- Error
          p_message := ''''Error updating version: '''' || SQLERRM;
      END;';

      dbms_output.put_line('Created UPDATE_NC_VERSION procedure');

      -- Procedure to cleanup expired locks
      Execute Immediate 
      'CREATE OR REPLACE PROCEDURE CLEANUP_EXPIRED_NC_LOCKS (
        p_cleaned_count OUT NUMBER
      ) AS
        v_history_id NUMBER;
        CURSOR expired_locks IS
          SELECT LOCK_ID, NCSN, SESSION_ID, USER_ID, LOCK_TYPE, BUSINESS_UNIT,
                 LOCK_TIMESTAMP
          FROM NC_RECORD_LOCKS
          WHERE LOCK_STATUS = ''''ACTIVE'''' AND EXPIRY_TIME < CURRENT_TIMESTAMP;
      BEGIN
        p_cleaned_count := 0;
        
        FOR lock_rec IN expired_locks LOOP
          -- Update lock status to expired
          UPDATE NC_RECORD_LOCKS 
          SET LOCK_STATUS = ''''EXPIRED'''',
              LAST_ACTIVITY = CURRENT_TIMESTAMP
          WHERE LOCK_ID = lock_rec.LOCK_ID;
          
          -- Log timeout in history
          SELECT SEQ_NC_LOCK_HISTORY.NEXTVAL INTO v_history_id FROM DUAL;
          INSERT INTO NC_LOCK_HISTORY (
            HISTORY_ID, NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
            ACTION_TIMESTAMP, LOCK_DURATION_MS, BUSINESS_UNIT, SUCCESS_FLAG
          ) VALUES (
            v_history_id, lock_rec.NCSN, lock_rec.LOCK_TYPE, ''''TIMEOUT'''', 
            lock_rec.SESSION_ID, lock_rec.USER_ID, CURRENT_TIMESTAMP,
            EXTRACT(DAY FROM (CURRENT_TIMESTAMP - lock_rec.LOCK_TIMESTAMP)) * 86400000,
            lock_rec.BUSINESS_UNIT, ''''Y''''
          );
          
          p_cleaned_count := p_cleaned_count + 1;
        END LOOP;
        
        COMMIT;
        
      EXCEPTION
        WHEN OTHERS THEN
          ROLLBACK;
          p_cleaned_count := -1; -- Error indicator
      END;';

      dbms_output.put_line('Created CLEANUP_EXPIRED_NC_LOCKS procedure');

      -- Function to get lock information for a record
      Execute Immediate 
      'CREATE OR REPLACE FUNCTION GET_NC_LOCK_INFO (
        p_ncsn IN NUMBER
      ) RETURN VARCHAR2 AS
        v_result VARCHAR2(1000);
        v_lock_type VARCHAR2(10);
        v_user_id VARCHAR2(50);
        v_lock_time TIMESTAMP;
        v_expiry_time TIMESTAMP;
        v_count NUMBER;
      BEGIN
        SELECT COUNT(*), MAX(LOCK_TYPE), MAX(USER_ID), MAX(LOCK_TIMESTAMP), MAX(EXPIRY_TIME)
        INTO v_count, v_lock_type, v_user_id, v_lock_time, v_expiry_time
        FROM NC_RECORD_LOCKS
        WHERE NCSN = p_ncsn AND LOCK_STATUS = ''''ACTIVE'''';
        
        IF v_count = 0 THEN
          RETURN ''''UNLOCKED'''';
        ELSE
          RETURN ''''LOCKED|'''' || v_lock_type || ''''|'''' || v_user_id || ''''|'''' || 
                 TO_CHAR(v_lock_time, ''''YYYY-MM-DD HH24:MI:SS'''') || ''''|'''' ||
                 TO_CHAR(v_expiry_time, ''''YYYY-MM-DD HH24:MI:SS'''');
        END IF;
        
      EXCEPTION
        WHEN OTHERS THEN
          RETURN ''''ERROR|'''' || SQLERRM;
      END;';

      dbms_output.put_line('Created GET_NC_LOCK_INFO function');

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