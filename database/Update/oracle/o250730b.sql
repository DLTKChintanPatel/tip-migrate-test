/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Implement NC record locking stored procedures and functions
 New Objects: SP_ACQUIRE_NC_LOCK, SP_RELEASE_NC_LOCK, SP_UPDATE_LOCK_HEARTBEAT, FN_IS_NC_LOCKED, FN_GET_NC_LOCK_INFO
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250730b';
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
	  --			NC Record Locking Stored Procedures and Functions
	  -- ----------------------------------------------------------------------
	  
      -- Create SP_ACQUIRE_NC_LOCK procedure
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE PROCEDURE SP_ACQUIRE_NC_LOCK (
          p_nc_id         IN NUMBER,
          p_user_id       IN VARCHAR2,
          p_session_id    IN VARCHAR2,
          p_server_id     IN VARCHAR2 DEFAULT NULL,
          p_lock_type     IN VARCHAR2 DEFAULT ''EDIT'',
          p_result        OUT NUMBER,
          p_message       OUT VARCHAR2,
          p_lock_id       OUT NUMBER
      )
      AS
          v_existing_lock_count   NUMBER;
          v_existing_user_id      VARCHAR2(50);
          v_existing_session_id   VARCHAR2(100);
      BEGIN
          p_result := 0;
          p_message := '''';
          p_lock_id := NULL;
          
          SELECT COUNT(*) INTO v_existing_lock_count 
          FROM NONCONFORM 
          WHERE NCSN = p_nc_id;
          
          IF v_existing_lock_count = 0 THEN
              p_result := -1;
              p_message := ''NC record does not exist'';
              RETURN;
          END IF;
          
          UPDATE NC_LOCKS 
          SET STATUS = ''EXPIRED''
          WHERE STATUS = ''ACTIVE'' 
            AND EXPIRES_AT < SYSDATE;
          
          SELECT COUNT(*), MAX(USER_ID), MAX(SESSION_ID)
          INTO v_existing_lock_count, v_existing_user_id, v_existing_session_id
          FROM NC_LOCKS 
          WHERE NC_ID = p_nc_id 
            AND STATUS = ''ACTIVE''
            AND EXPIRES_AT > SYSDATE;
          
          IF v_existing_lock_count > 0 THEN
              IF v_existing_user_id != p_user_id OR v_existing_session_id != p_session_id THEN
                  p_result := -2;
                  p_message := ''NC is locked by user: '' || v_existing_user_id;
                  RETURN;
              ELSE
                  UPDATE NC_LOCKS 
                  SET LOCK_TIMESTAMP = SYSDATE,
                      LAST_HEARTBEAT = SYSDATE,
                      SERVER_ID = p_server_id,
                      LOCK_TYPE = p_lock_type
                  WHERE NC_ID = p_nc_id 
                    AND USER_ID = p_user_id 
                    AND SESSION_ID = p_session_id
                    AND STATUS = ''ACTIVE''
                  RETURNING LOCK_ID INTO p_lock_id;
                  
                  p_result := 1;
                  p_message := ''Lock renewed successfully'';
                  COMMIT;
                  RETURN;
              END IF;
          END IF;
          
          INSERT INTO NC_LOCKS (
              NC_ID, USER_ID, SESSION_ID, LOCK_TIMESTAMP, SERVER_ID,
              LOCK_TYPE, CREATED_BY, CREATED_DATE, LAST_HEARTBEAT, STATUS
          ) VALUES (
              p_nc_id, p_user_id, p_session_id, SYSDATE, p_server_id,
              p_lock_type, p_user_id, SYSDATE, SYSDATE, ''ACTIVE''
          ) RETURNING LOCK_ID INTO p_lock_id;
          
          p_result := 1;
          p_message := ''Lock acquired successfully'';
          COMMIT;
          
      EXCEPTION
          WHEN OTHERS THEN
              ROLLBACK;
              p_result := -999;
              p_message := ''Error acquiring lock: '' || SQLERRM;
              p_lock_id := NULL;
      END';
      dbms_output.put_line('SP_ACQUIRE_NC_LOCK procedure created successfully');
      
      -- Create SP_RELEASE_NC_LOCK procedure
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE PROCEDURE SP_RELEASE_NC_LOCK (
          p_nc_id         IN NUMBER,
          p_user_id       IN VARCHAR2,
          p_session_id    IN VARCHAR2 DEFAULT NULL,
          p_lock_id       IN NUMBER DEFAULT NULL,
          p_result        OUT NUMBER,
          p_message       OUT VARCHAR2
      )
      AS
          v_lock_count    NUMBER;
      BEGIN
          p_result := 0;
          p_message := '''';
          
          IF p_lock_id IS NOT NULL THEN
              UPDATE NC_LOCKS 
              SET STATUS = ''RELEASED''
              WHERE LOCK_ID = p_lock_id
                AND USER_ID = p_user_id
                AND STATUS = ''ACTIVE'';
              
              v_lock_count := SQL%ROWCOUNT;
          ELSE
              IF p_session_id IS NOT NULL THEN
                  UPDATE NC_LOCKS 
                  SET STATUS = ''RELEASED''
                  WHERE NC_ID = p_nc_id
                    AND USER_ID = p_user_id
                    AND SESSION_ID = p_session_id
                    AND STATUS = ''ACTIVE'';
              ELSE
                  UPDATE NC_LOCKS 
                  SET STATUS = ''RELEASED''
                  WHERE NC_ID = p_nc_id
                    AND USER_ID = p_user_id
                    AND STATUS = ''ACTIVE'';
              END IF;
              
              v_lock_count := SQL%ROWCOUNT;
          END IF;
          
          IF v_lock_count > 0 THEN
              p_result := 1;
              p_message := ''Lock released successfully'';
              COMMIT;
          ELSE
              p_result := 0;
              p_message := ''No active lock found to release'';
          END IF;
          
      EXCEPTION
          WHEN OTHERS THEN
              ROLLBACK;
              p_result := -999;
              p_message := ''Error releasing lock: '' || SQLERRM;
      END';
      dbms_output.put_line('SP_RELEASE_NC_LOCK procedure created successfully');
      
      -- Create SP_UPDATE_LOCK_HEARTBEAT procedure
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE PROCEDURE SP_UPDATE_LOCK_HEARTBEAT (
          p_lock_id       IN NUMBER,
          p_user_id       IN VARCHAR2,
          p_result        OUT NUMBER,
          p_message       OUT VARCHAR2
      )
      AS
          v_lock_count    NUMBER;
      BEGIN
          p_result := 0;
          p_message := '''';
          
          UPDATE NC_LOCKS 
          SET LAST_HEARTBEAT = SYSDATE
          WHERE LOCK_ID = p_lock_id
            AND USER_ID = p_user_id
            AND STATUS = ''ACTIVE''
            AND EXPIRES_AT > SYSDATE;
          
          v_lock_count := SQL%ROWCOUNT;
          
          IF v_lock_count > 0 THEN
              p_result := 1;
              p_message := ''Heartbeat updated successfully'';
              COMMIT;
          ELSE
              p_result := 0;
              p_message := ''No active lock found or lock expired'';
          END IF;
          
      EXCEPTION
          WHEN OTHERS THEN
              ROLLBACK;
              p_result := -999;
              p_message := ''Error updating heartbeat: '' || SQLERRM;
      END';
      dbms_output.put_line('SP_UPDATE_LOCK_HEARTBEAT procedure created successfully');
      
      -- Create FN_IS_NC_LOCKED function
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE FUNCTION FN_IS_NC_LOCKED (
          p_nc_id IN NUMBER
      ) RETURN NUMBER
      AS
          v_lock_count NUMBER;
      BEGIN
          UPDATE NC_LOCKS 
          SET STATUS = ''EXPIRED''
          WHERE STATUS = ''ACTIVE'' 
            AND EXPIRES_AT < SYSDATE;
          
          SELECT COUNT(*)
          INTO v_lock_count
          FROM NC_LOCKS
          WHERE NC_ID = p_nc_id
            AND STATUS = ''ACTIVE''
            AND EXPIRES_AT > SYSDATE;
          
          RETURN v_lock_count;
      END';
      dbms_output.put_line('FN_IS_NC_LOCKED function created successfully');
      
      -- Create FN_GET_NC_LOCK_INFO function
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE FUNCTION FN_GET_NC_LOCK_INFO (
          p_nc_id IN NUMBER
      ) RETURN VARCHAR2
      AS
          v_lock_info VARCHAR2(4000);
      BEGIN
          UPDATE NC_LOCKS 
          SET STATUS = ''EXPIRED''
          WHERE STATUS = ''ACTIVE'' 
            AND EXPIRES_AT < SYSDATE;
          
          SELECT 
              ''USER_ID='' || USER_ID || 
              '';SESSION_ID='' || SESSION_ID || 
              '';LOCK_TYPE='' || LOCK_TYPE || 
              '';EXPIRES_AT='' || TO_CHAR(EXPIRES_AT, ''YYYY-MM-DD HH24:MI:SS'') ||
              '';SERVER_ID='' || NVL(SERVER_ID, ''NULL'')
          INTO v_lock_info
          FROM NC_LOCKS
          WHERE NC_ID = p_nc_id
            AND STATUS = ''ACTIVE''
            AND EXPIRES_AT > SYSDATE
            AND ROWNUM = 1;
          
          RETURN v_lock_info;
          
      EXCEPTION
          WHEN NO_DATA_FOUND THEN
              RETURN NULL;
          WHEN OTHERS THEN
              RETURN ''ERROR: '' || SQLERRM;
      END';
      dbms_output.put_line('FN_GET_NC_LOCK_INFO function created successfully');
      
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  dbms_output.put_line(concat('completed ', filename));
	  
    End;
  End If;
END;
/

exit;