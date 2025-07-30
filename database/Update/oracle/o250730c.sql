/*
  Filename:     o250730c.sql
  Package:      Database Update for Oracle
  Purpose:      Create stored procedures for G_LOCK_FILE optimistic locking
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Create stored procedures and functions to support optimistic
                locking conflict detection and resolution in G_LOCK_FILE
                
  Changes:      
  - Create CHECK_LOCK_VERSION_CONFLICT function
  - Create GET_LOCK_VERSION_INFO procedure
  - Create RESOLVE_LOCK_CONFLICT procedure
  
  Dependencies: G_LOCK_FILE table with optimistic locking columns must exist
                (run o250730a.sql and o250730b.sql first)
  
  DB Impact:    Creates stored procedures and functions
  App Impact:   Provides API for version conflict detection and resolution
*/

PROMPT
PROMPT =================================================
PROMPT Creating G_LOCK_FILE optimistic locking procedures
PROMPT =================================================
PROMPT

DECLARE
	procedure_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(procedure_exists, -00955);
	
	table_does_not_exist EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_does_not_exist, -00942);
	
BEGIN
	PROMPT Creating CHECK_LOCK_VERSION_CONFLICT function...
	
	BEGIN
		EXECUTE IMMEDIATE '
		CREATE OR REPLACE FUNCTION CHECK_LOCK_VERSION_CONFLICT(
		  p_lock_pk IN NUMBER,
		  p_expected_version IN NUMBER
		) RETURN NUMBER
		IS
		  v_current_version NUMBER;
		  v_current_date TIMESTAMP;
		  v_current_user VARCHAR2(8);
		BEGIN
		  -- Get current version and related info
		  SELECT VERSION_NUMBER, LAST_MODIFIED_DATE, LAST_MODIFIED_BY
		  INTO v_current_version, v_current_date, v_current_user
		  FROM G_LOCK_FILE 
		  WHERE G_LOCK_FILE_PK = p_lock_pk;
		  
		  -- Return codes:
		  -- 0 = No conflict (versions match)
		  -- 1 = Version conflict detected
		  -- -1 = Record not found
		  
		  IF v_current_version != p_expected_version THEN
		    RETURN 1; -- Conflict detected
		  ELSE
		    RETURN 0; -- No conflict
		  END IF;
		  
		EXCEPTION
		  WHEN NO_DATA_FOUND THEN
		    RETURN -1; -- Record not found
		  WHEN OTHERS THEN
		    -- Log error and return conflict to be safe
		    RETURN 1;
		END CHECK_LOCK_VERSION_CONFLICT;';
		
		PROMPT CHECK_LOCK_VERSION_CONFLICT function created successfully.
		
	EXCEPTION
		WHEN OTHERS THEN
			PROMPT ERROR creating CHECK_LOCK_VERSION_CONFLICT function: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Creating GET_LOCK_VERSION_INFO procedure...
	
	BEGIN
		EXECUTE IMMEDIATE '
		CREATE OR REPLACE PROCEDURE GET_LOCK_VERSION_INFO(
		  p_lock_pk IN NUMBER,
		  p_version_number OUT NUMBER,
		  p_last_modified_date OUT TIMESTAMP,
		  p_last_modified_by OUT VARCHAR2,
		  p_lock_by OUT VARCHAR2,
		  p_session_id OUT VARCHAR2
		)
		IS
		BEGIN
		  SELECT 
		    VERSION_NUMBER,
		    LAST_MODIFIED_DATE,
		    LAST_MODIFIED_BY,
		    LOCK_BY,
		    SESSION_ID
		  INTO 
		    p_version_number,
		    p_last_modified_date,
		    p_last_modified_by,
		    p_lock_by,
		    p_session_id
		  FROM G_LOCK_FILE 
		  WHERE G_LOCK_FILE_PK = p_lock_pk;
		  
		EXCEPTION
		  WHEN NO_DATA_FOUND THEN
		    p_version_number := NULL;
		    p_last_modified_date := NULL;
		    p_last_modified_by := NULL;
		    p_lock_by := NULL;
		    p_session_id := NULL;
		  WHEN OTHERS THEN
		    RAISE;
		END GET_LOCK_VERSION_INFO;';
		
		PROMPT GET_LOCK_VERSION_INFO procedure created successfully.
		
	EXCEPTION
		WHEN OTHERS THEN
			PROMPT ERROR creating GET_LOCK_VERSION_INFO procedure: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Creating RESOLVE_LOCK_CONFLICT procedure...
	
	BEGIN
		EXECUTE IMMEDIATE '
		CREATE OR REPLACE PROCEDURE RESOLVE_LOCK_CONFLICT(
		  p_lock_pk IN NUMBER,
		  p_expected_version IN NUMBER,
		  p_new_lock_by IN VARCHAR2,
		  p_new_session_id IN VARCHAR2,
		  p_conflict_resolution IN VARCHAR2, -- ''FORCE'', ''MERGE'', ''REFRESH''
		  p_result OUT NUMBER, -- 0=success, 1=conflict, -1=error
		  p_new_version OUT NUMBER,
		  p_error_message OUT VARCHAR2
		)
		IS
		  v_current_version NUMBER;
		  v_rows_updated NUMBER;
		  v_conflict_detected BOOLEAN := FALSE;
		BEGIN
		  -- Initialize output parameters
		  p_result := -1;
		  p_new_version := NULL;
		  p_error_message := NULL;
		  
		  -- Check for version conflict
		  BEGIN
		    SELECT VERSION_NUMBER INTO v_current_version
		    FROM G_LOCK_FILE 
		    WHERE G_LOCK_FILE_PK = p_lock_pk;
		    
		    IF v_current_version != p_expected_version THEN
		      v_conflict_detected := TRUE;
		    END IF;
		    
		  EXCEPTION
		    WHEN NO_DATA_FOUND THEN
		      p_result := -1;
		      p_error_message := ''Record not found'';
		      RETURN;
		  END;
		  
		  -- Handle conflict resolution
		  IF v_conflict_detected AND p_conflict_resolution != ''FORCE'' THEN
		    p_result := 1; -- Conflict detected
		    p_error_message := ''Version conflict: expected '' || p_expected_version || '' but found '' || v_current_version;
		    RETURN;
		  END IF;
		  
		  -- Perform update based on resolution strategy
		  IF p_conflict_resolution = ''FORCE'' THEN
		    -- Force update regardless of version
		    UPDATE G_LOCK_FILE 
		    SET 
		      LOCK_BY = p_new_lock_by,
		      SESSION_ID = p_new_session_id,
		      LAST_MODIFIED_BY = p_new_lock_by,
		      LOCK_DATE = CURRENT_TIMESTAMP
		    WHERE G_LOCK_FILE_PK = p_lock_pk;
		    
		  ELSE
		    -- Normal update with version check
		    UPDATE G_LOCK_FILE 
		    SET 
		      LOCK_BY = p_new_lock_by,
		      SESSION_ID = p_new_session_id,
		      LAST_MODIFIED_BY = p_new_lock_by,
		      LOCK_DATE = CURRENT_TIMESTAMP
		    WHERE G_LOCK_FILE_PK = p_lock_pk 
		      AND VERSION_NUMBER = p_expected_version;
		  END IF;
		  
		  v_rows_updated := SQL%ROWCOUNT;
		  
		  IF v_rows_updated = 1 THEN
		    -- Get the new version number (trigger will have incremented it)
		    SELECT VERSION_NUMBER INTO p_new_version
		    FROM G_LOCK_FILE 
		    WHERE G_LOCK_FILE_PK = p_lock_pk;
		    
		    p_result := 0; -- Success
		    COMMIT;
		  ELSE
		    p_result := 1; -- Conflict or no rows updated
		    p_error_message := ''Update failed - possible version conflict'';
		    ROLLBACK;
		  END IF;
		  
		EXCEPTION
		  WHEN OTHERS THEN
		    p_result := -1;
		    p_error_message := ''Error: '' || SQLERRM;
		    ROLLBACK;
		END RESOLVE_LOCK_CONFLICT;';
		
		PROMPT RESOLVE_LOCK_CONFLICT procedure created successfully.
		
	EXCEPTION
		WHEN OTHERS THEN
			PROMPT ERROR creating RESOLVE_LOCK_CONFLICT procedure: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Testing stored procedures...
	
	BEGIN
		DECLARE
			v_test_pk NUMBER;
			v_version NUMBER;
			v_result NUMBER;
		BEGIN
			-- Find a test record
			SELECT G_LOCK_FILE_PK, VERSION_NUMBER 
			INTO v_test_pk, v_version
			FROM G_LOCK_FILE 
			WHERE ROWNUM = 1;
			
			-- Test CHECK_LOCK_VERSION_CONFLICT function
			SELECT CHECK_LOCK_VERSION_CONFLICT(v_test_pk, v_version) INTO v_result FROM DUAL;
			
			IF v_result = 0 THEN
				PROMPT Stored procedure test PASSED: Version conflict check working correctly.
			ELSE
				PROMPT Stored procedure test FAILED: Unexpected result || v_result;
			END IF;
			
		EXCEPTION
			WHEN NO_DATA_FOUND THEN
				PROMPT Stored procedure test skipped: No test data available.
			WHEN OTHERS THEN
				PROMPT Stored procedure test error: || SQLERRM;
		END;
	END;
	
END;
/

PROMPT
PROMPT =============================================
PROMPT G_LOCK_FILE optimistic locking procedures
PROMPT created successfully.
PROMPT =============================================
PROMPT