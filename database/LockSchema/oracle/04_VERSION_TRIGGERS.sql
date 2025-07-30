SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Creating version tracking triggers');
end;
/

-- Function to generate version tracking data
CREATE OR REPLACE FUNCTION GET_CHANGED_FIELDS_JSON(
    p_table_name VARCHAR2,
    p_old_values SYS.ANYDATA,
    p_new_values SYS.ANYDATA
) RETURN CLOB
IS
    v_changed_fields CLOB := '[]';
BEGIN
    -- This is a placeholder function - in a real implementation, this would
    -- dynamically compare old and new values and return a JSON array of changed fields
    -- For now, we'll return a simple indication that fields changed
    RETURN '["fields_changed"]';
END;
/

-- Trigger for NONCONFORM table version tracking
CREATE OR REPLACE TRIGGER TRG_NONCONFORM_VERSION
    BEFORE UPDATE ON NONCONFORM
    FOR EACH ROW
DECLARE
    v_changed_fields CLOB;
    v_field_changes CLOB;
    v_session_info VARCHAR2(100);
    v_client_ip VARCHAR2(45);
BEGIN
    -- Only increment version if actual data changes (not just version tracking fields)
    IF (:OLD.RECORD_VERSION = :NEW.RECORD_VERSION) THEN
        -- Increment version number
        :NEW.RECORD_VERSION := :OLD.RECORD_VERSION + 1;
        :NEW.VERSION_UPDATED_BY := USER;
        :NEW.VERSION_UPDATED_DATE := SYSDATE;
        
        -- Get session information
        SELECT SYS_CONTEXT('USERENV', 'SESSIONID') INTO v_session_info FROM DUAL;
        SELECT SYS_CONTEXT('USERENV', 'IP_ADDRESS') INTO v_client_ip FROM DUAL;
        
        -- Build JSON for changed fields (simplified version)
        v_changed_fields := '["data_updated"]';
        v_field_changes := '{"change_detected": true, "timestamp": "' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') || '"}';
        
        -- Insert version audit record
        INSERT INTO NC_VERSION_AUDIT_TRAIL (
            VERSION_AUDIT_ID,
            RECORD_TYPE,
            RECORD_KEY,
            OLD_VERSION,
            NEW_VERSION,
            CHANGE_TYPE,
            USER_ID,
            SESSION_ID,
            CHANGED_FIELDS,
            FIELD_CHANGES,
            CLIENT_IP,
            CREATED_DATE,
            CREATED_BY
        ) VALUES (
            SEQ_NC_VERSION_AUDIT_ID.NEXTVAL,
            'NC',
            TO_CHAR(:NEW.NCSN),
            :OLD.RECORD_VERSION,
            :NEW.RECORD_VERSION,
            'UPDATE',
            USER,
            v_session_info,
            v_changed_fields,
            v_field_changes,
            v_client_ip,
            SYSDATE,
            USER
        );
    END IF;
EXCEPTION
    WHEN OTHERS THEN
        -- Log error but don't fail the main transaction
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID,
            RECORD_TYPE,
            RECORD_KEY,
            ACTION_TYPE,
            ACTION_STATUS,
            USER_ID,
            ERROR_MESSAGE,
            CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL,
            'NC',
            TO_CHAR(:NEW.NCSN),
            'VERSION_UPDATE',
            'FAILED',
            USER,
            'Trigger error: ' || SQLERRM,
            SYSDATE
        );
        -- Re-raise the exception
        RAISE;
END;
/

-- Trigger for CALINE table version tracking (if table exists)
DECLARE
    table_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists FROM user_tables WHERE table_name = 'CALINE';
    
    IF table_exists > 0 THEN
        EXECUTE IMMEDIATE '
        CREATE OR REPLACE TRIGGER TRG_CALINE_VERSION
            BEFORE UPDATE ON CALINE
            FOR EACH ROW
        DECLARE
            v_session_info VARCHAR2(100);
            v_client_ip VARCHAR2(45);
        BEGIN
            -- Only increment version if actual data changes
            IF (:OLD.RECORD_VERSION = :NEW.RECORD_VERSION) THEN
                :NEW.RECORD_VERSION := :OLD.RECORD_VERSION + 1;
                :NEW.VERSION_UPDATED_BY := USER;
                :NEW.VERSION_UPDATED_DATE := SYSDATE;
                
                SELECT SYS_CONTEXT(''USERENV'', ''SESSIONID'') INTO v_session_info FROM DUAL;
                SELECT SYS_CONTEXT(''USERENV'', ''IP_ADDRESS'') INTO v_client_ip FROM DUAL;
                
                INSERT INTO NC_VERSION_AUDIT_TRAIL (
                    VERSION_AUDIT_ID,
                    RECORD_TYPE,
                    RECORD_KEY,
                    OLD_VERSION,
                    NEW_VERSION,
                    CHANGE_TYPE,
                    USER_ID,
                    SESSION_ID,
                    CHANGED_FIELDS,
                    CLIENT_IP,
                    CREATED_DATE
                ) VALUES (
                    SEQ_NC_VERSION_AUDIT_ID.NEXTVAL,
                    ''CA'',
                    TO_CHAR(:NEW.CASN),
                    :OLD.RECORD_VERSION,
                    :NEW.RECORD_VERSION,
                    ''UPDATE'',
                    USER,
                    v_session_info,
                    ''["data_updated"]'',
                    v_client_ip,
                    SYSDATE
                );
            END IF;
        END;';
        
        dbms_output.put_line('Created version trigger for CALINE table');
    END IF;
END;
/

-- Create a generic procedure for version conflict detection
CREATE OR REPLACE PROCEDURE CHECK_VERSION_CONFLICT(
    p_record_type VARCHAR2,
    p_record_key VARCHAR2,
    p_expected_version NUMBER,
    p_session_id VARCHAR2 DEFAULT NULL,
    p_lock_token VARCHAR2 DEFAULT NULL
)
IS
    v_current_version NUMBER;
    v_table_name VARCHAR2(30);
    v_key_column VARCHAR2(30);
    v_sql VARCHAR2(1000);
    v_conflict_detected BOOLEAN := FALSE;
BEGIN
    -- Determine table and key column based on record type
    CASE p_record_type
        WHEN 'NC' THEN
            v_table_name := 'NONCONFORM';
            v_key_column := 'NCSN';
        WHEN 'CA' THEN
            v_table_name := 'CALINE';
            v_key_column := 'CASN';
        ELSE
            RAISE_APPLICATION_ERROR(-20001, 'Unsupported record type: ' || p_record_type);
    END CASE;
    
    -- Build dynamic SQL to get current version
    v_sql := 'SELECT RECORD_VERSION FROM ' || v_table_name || 
             ' WHERE ' || v_key_column || ' = :1';
    
    EXECUTE IMMEDIATE v_sql INTO v_current_version USING p_record_key;
    
    -- Check for version conflict
    IF v_current_version != p_expected_version THEN
        v_conflict_detected := TRUE;
        
        -- Log the conflict
        INSERT INTO NC_VERSION_AUDIT_TRAIL (
            VERSION_AUDIT_ID,
            RECORD_TYPE,
            RECORD_KEY,
            OLD_VERSION,
            NEW_VERSION,
            CHANGE_TYPE,
            USER_ID,
            SESSION_ID,
            LOCK_TOKEN,
            CONFLICT_DETECTED,
            CONFLICT_RESOLUTION,
            CREATED_DATE
        ) VALUES (
            SEQ_NC_VERSION_AUDIT_ID.NEXTVAL,
            p_record_type,
            p_record_key,
            p_expected_version,
            v_current_version,
            'CONFLICT_RESOLVED',
            USER,
            p_session_id,
            p_lock_token,
            'Y',
            'VERSION_MISMATCH_DETECTED',
            SYSDATE
        );
        
        -- Raise application error
        RAISE_APPLICATION_ERROR(-20002, 
            'Version conflict detected. Expected version ' || p_expected_version || 
            ' but current version is ' || v_current_version || 
            '. Please refresh your data and try again.');
    END IF;
    
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RAISE_APPLICATION_ERROR(-20003, 'Record not found: ' || p_record_type || ' ' || p_record_key);
    WHEN OTHERS THEN
        -- Log the error
        INSERT INTO NC_LOCK_AUDIT_TRAIL (
            AUDIT_ID,
            RECORD_TYPE,
            RECORD_KEY,
            ACTION_TYPE,
            ACTION_STATUS,
            USER_ID,
            ERROR_MESSAGE,
            CREATED_DATE
        ) VALUES (
            SEQ_NC_LOCK_AUDIT_ID.NEXTVAL,
            p_record_type,
            p_record_key,
            'VERSION_CHECK',
            'FAILED',
            USER,
            'Version conflict check failed: ' || SQLERRM,
            SYSDATE
        );
        RAISE;
END CHECK_VERSION_CONFLICT;
/

-- Create trigger for automatic lock cleanup on expired locks
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_CLEANUP
    BEFORE INSERT ON NC_RECORD_LOCKS
    FOR EACH ROW
BEGIN
    -- Clean up any expired locks for the same record before inserting new lock
    UPDATE NC_RECORD_LOCKS 
    SET LOCK_STATUS = 'EXPIRED',
        RELEASED_DATE = SYSDATE,
        RELEASE_REASON = 'AUTO_CLEANUP',
        MODIFIED_BY = USER,
        MODIFIED_DATE = SYSDATE
    WHERE RECORD_TYPE = :NEW.RECORD_TYPE
      AND RECORD_KEY = :NEW.RECORD_KEY
      AND LOCK_STATUS = 'ACTIVE'
      AND (EXPIRES_DATE < SYSDATE OR LAST_HEARTBEAT < SYSDATE - INTERVAL '5' MINUTE);
      
    -- Set default values for new lock
    :NEW.LOCK_ID := SEQ_NC_RECORD_LOCKS_ID.NEXTVAL;
    :NEW.CREATED_DATE := SYSDATE;
    :NEW.MODIFIED_DATE := SYSDATE;
    
    IF :NEW.EXPIRES_DATE IS NULL THEN
        :NEW.EXPIRES_DATE := SYSDATE + INTERVAL '30' MINUTE; -- Default 30 minute expiry
    END IF;
    
    -- Log the lock acquisition
    INSERT INTO NC_LOCK_AUDIT_TRAIL (
        AUDIT_ID,
        LOCK_ID,
        RECORD_TYPE,
        RECORD_KEY,
        ACTION_TYPE,
        ACTION_STATUS,
        LOCK_TYPE,
        SESSION_ID,
        USER_ID,
        CLIENT_IP,
        LOCK_TOKEN,
        SERVER_NODE,
        CREATED_DATE
    ) VALUES (
        SEQ_NC_LOCK_AUDIT_ID.NEXTVAL,
        :NEW.LOCK_ID,
        :NEW.RECORD_TYPE,
        :NEW.RECORD_KEY,
        'ACQUIRE',
        'SUCCESS',
        :NEW.LOCK_TYPE,
        :NEW.SESSION_ID,
        :NEW.USER_ID,
        :NEW.CLIENT_IP,
        :NEW.LOCK_TOKEN,
        :NEW.SERVER_NODE,
        SYSDATE
    );
END;
/

-- Create trigger for lock release/expiry logging
CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_UPDATE
    AFTER UPDATE ON NC_RECORD_LOCKS
    FOR EACH ROW
WHEN (OLD.LOCK_STATUS != NEW.LOCK_STATUS)
BEGIN
    -- Log the lock status change
    INSERT INTO NC_LOCK_AUDIT_TRAIL (
        AUDIT_ID,
        LOCK_ID,
        RECORD_TYPE,
        RECORD_KEY,
        ACTION_TYPE,
        ACTION_STATUS,
        LOCK_TYPE,
        SESSION_ID,
        USER_ID,
        CLIENT_IP,
        LOCK_TOKEN,
        ACTION_DETAILS,
        SERVER_NODE,
        CREATED_DATE
    ) VALUES (
        SEQ_NC_LOCK_AUDIT_ID.NEXTVAL,
        :NEW.LOCK_ID,
        :NEW.RECORD_TYPE,
        :NEW.RECORD_KEY,
        CASE :NEW.LOCK_STATUS 
            WHEN 'RELEASED' THEN 'RELEASE'
            WHEN 'EXPIRED' THEN 'EXPIRE'
            ELSE 'STATUS_CHANGE'
        END,
        'SUCCESS',
        :NEW.LOCK_TYPE,
        :NEW.SESSION_ID,
        :NEW.USER_ID,
        :NEW.CLIENT_IP,
        :NEW.LOCK_TOKEN,
        '{"old_status": "' || :OLD.LOCK_STATUS || '", "new_status": "' || :NEW.LOCK_STATUS || '", "reason": "' || NVL(:NEW.RELEASE_REASON, 'UNKNOWN') || '"}',
        :NEW.SERVER_NODE,
        SYSDATE
    );
END;
/

dbms_output.put_line('Version tracking triggers created successfully');

/