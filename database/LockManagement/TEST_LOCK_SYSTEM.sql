-- Test Scripts for NC Record Lock Management System
-- Copyright (C) TIP Technologies, Inc. 2025
-- Agent 2: Database Schema Lock Management Agent

-- ============================================================================
-- ORACLE TEST SCRIPTS
-- ============================================================================

-- Test 1: Basic Lock Acquisition and Release
DECLARE
  v_result NUMBER;
  v_message VARCHAR2(500);
BEGIN
  dbms_output.put_line('=== Test 1: Basic Lock Acquisition ===');
  
  -- Acquire lock for NCSN 1001
  ACQUIRE_NC_LOCK(
    p_ncsn => 1001,
    p_lock_type => 'WRITE', 
    p_session_id => 'TEST_SESSION_1',
    p_user_id => 'test_user_1',
    p_timeout_minutes => 30,
    p_client_info => 'Test client acquisition',
    p_business_unit => 'PRD',
    p_result => v_result,
    p_message => v_message
  );
  
  dbms_output.put_line('Result: ' || v_result || ', Message: ' || v_message);
  
  -- Try to acquire same lock with different session (should fail)
  ACQUIRE_NC_LOCK(
    p_ncsn => 1001,
    p_lock_type => 'WRITE',
    p_session_id => 'TEST_SESSION_2', 
    p_user_id => 'test_user_2',
    p_timeout_minutes => 30,
    p_client_info => 'Test conflict',
    p_business_unit => 'PRD',
    p_result => v_result,
    p_message => v_message
  );
  
  dbms_output.put_line('Conflict Result: ' || v_result || ', Message: ' || v_message);
  
  -- Release the lock
  RELEASE_NC_LOCK(
    p_ncsn => 1001,
    p_session_id => 'TEST_SESSION_1',
    p_user_id => 'test_user_1',
    p_result => v_result,
    p_message => v_message
  );
  
  dbms_output.put_line('Release Result: ' || v_result || ', Message: ' || v_message);
END;
/

-- Test 2: Version Conflict Detection
DECLARE
  v_result NUMBER;
  v_current_version NUMBER;
  v_new_version NUMBER;
  v_message VARCHAR2(500);
BEGIN
  dbms_output.put_line('=== Test 2: Version Conflict Detection ===');
  
  -- First, acquire a lock
  ACQUIRE_NC_LOCK(1002, 'WRITE', 'TEST_SESSION_3', 'test_user_3', 30, NULL, 'PRD', v_result, v_message);
  dbms_output.put_line('Lock acquired: ' || v_result);
  
  -- Check version conflict with correct version (should pass)
  CHECK_NC_VERSION_CONFLICT(
    p_ncsn => 1002,
    p_expected_version => 1,
    p_session_id => 'TEST_SESSION_3',
    p_result => v_result,
    p_current_version => v_current_version,
    p_message => v_message
  );
  
  dbms_output.put_line('Version Check (correct): ' || v_result || ', Current: ' || v_current_version);
  
  -- Check version conflict with wrong version (should fail)  
  CHECK_NC_VERSION_CONFLICT(
    p_ncsn => 1002,
    p_expected_version => 5,
    p_session_id => 'TEST_SESSION_3',
    p_result => v_result,
    p_current_version => v_current_version,
    p_message => v_message
  );
  
  dbms_output.put_line('Version Check (wrong): ' || v_result || ', Message: ' || v_message);
  
  -- Update version
  UPDATE_NC_VERSION(
    p_ncsn => 1002,
    p_session_id => 'TEST_SESSION_3',
    p_user_id => 'test_user_3',
    p_checksum => 'ABC123XYZ',
    p_business_unit => 'PRD',
    p_new_version => v_new_version,
    p_result => v_result,
    p_message => v_message
  );
  
  dbms_output.put_line('Version Update: ' || v_result || ', New Version: ' || v_new_version);
  
  -- Release lock
  RELEASE_NC_LOCK(1002, 'TEST_SESSION_3', 'test_user_3', v_result, v_message);
END;
/

-- Test 3: Lock Information and Cleanup
DECLARE
  v_lock_info VARCHAR2(1000);
  v_cleaned_count NUMBER;
BEGIN
  dbms_output.put_line('=== Test 3: Lock Information and Cleanup ===');
  
  -- Get lock info for unlocked record
  v_lock_info := GET_NC_LOCK_INFO(9999);
  dbms_output.put_line('Unlocked record info: ' || v_lock_info);
  
  -- Create a lock that will expire immediately for testing
  INSERT INTO NC_RECORD_LOCKS (
    LOCK_ID, NCSN, LOCK_TYPE, LOCK_STATUS, SESSION_ID, USER_ID,
    LOCK_TIMESTAMP, LAST_ACTIVITY, EXPIRY_TIME, BUSINESS_UNIT
  ) VALUES (
    SEQ_NC_RECORD_LOCKS.NEXTVAL, 1003, 'WRITE', 'ACTIVE', 'EXPIRED_SESSION', 'expired_user',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP - INTERVAL '1' MINUTE, 'PRD'
  );
  
  -- Run cleanup
  CLEANUP_EXPIRED_NC_LOCKS(v_cleaned_count);
  dbms_output.put_line('Cleaned up locks: ' || v_cleaned_count);
  
  COMMIT;
END;
/

-- Test 4: Performance Test - Multiple Concurrent Operations
DECLARE
  v_result NUMBER;
  v_message VARCHAR2(500);
  v_start_time TIMESTAMP;
  v_end_time TIMESTAMP;
  v_duration NUMBER;
BEGIN
  dbms_output.put_line('=== Test 4: Performance Test ===');
  v_start_time := CURRENT_TIMESTAMP;
  
  -- Simulate multiple lock operations
  FOR i IN 2000..2099 LOOP
    ACQUIRE_NC_LOCK(i, 'WRITE', 'PERF_SESSION_' || i, 'perf_user', 5, NULL, 'PRD', v_result, v_message);
    
    IF v_result = 1 THEN
      UPDATE_NC_VERSION(i, 'PERF_SESSION_' || i, 'perf_user', 'PERF_' || i, 'PRD', v_result, v_result, v_message);
      RELEASE_NC_LOCK(i, 'PERF_SESSION_' || i, 'perf_user', v_result, v_message);
    END IF;
  END LOOP;
  
  v_end_time := CURRENT_TIMESTAMP;
  v_duration := EXTRACT(SECOND FROM (v_end_time - v_start_time));
  
  dbms_output.put_line('Performance Test completed in ' || v_duration || ' seconds');
  COMMIT;
END;
/

-- Verification Queries
SELECT 'NC_RECORD_LOCKS' as table_name, COUNT(*) as record_count FROM NC_RECORD_LOCKS
UNION ALL
SELECT 'NC_RECORD_VERSIONS', COUNT(*) FROM NC_RECORD_VERSIONS  
UNION ALL
SELECT 'NC_LOCK_HISTORY', COUNT(*) FROM NC_LOCK_HISTORY;

-- Show lock statistics
SELECT 
  LOCK_TYPE,
  LOCK_STATUS,
  COUNT(*) as count,
  AVG(EXTRACT(SECOND FROM (LAST_ACTIVITY - LOCK_TIMESTAMP))) as avg_duration_seconds
FROM NC_RECORD_LOCKS
GROUP BY LOCK_TYPE, LOCK_STATUS;

-- Show version statistics
SELECT 
  COUNT(DISTINCT NCSN) as unique_nc_records,
  MAX(VERSION_NUMBER) as highest_version,
  COUNT(*) as total_versions
FROM NC_RECORD_VERSIONS;

-- Show history statistics  
SELECT
  ACTION_TYPE,
  SUCCESS_FLAG,
  COUNT(*) as count
FROM NC_LOCK_HISTORY
GROUP BY ACTION_TYPE, SUCCESS_FLAG
ORDER BY ACTION_TYPE, SUCCESS_FLAG;

-- Clean up test data
DELETE FROM NC_LOCK_HISTORY WHERE NCSN BETWEEN 1001 AND 2099;
DELETE FROM NC_RECORD_VERSIONS WHERE NCSN BETWEEN 1001 AND 2099;  
DELETE FROM NC_RECORD_LOCKS WHERE NCSN BETWEEN 1001 AND 2099;
COMMIT;