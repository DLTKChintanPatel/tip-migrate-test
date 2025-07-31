-- --------------------------------------------------------------------------
-- File: validate_lock_system.sql  
-- Purpose: Validation script to test the distributed record locking system
-- Date: 2025-07-31
-- Usage: Run this after installing the lock system to verify functionality
-- --------------------------------------------------------------------------

-- This script is database-agnostic and should work on both Oracle and SQL Server
-- with minor syntax adjustments for each platform

SET SERVEROUTPUT ON;  -- Oracle
-- For SQL Server, remove the above line and use PRINT statements

BEGIN
  DBMS_OUTPUT.PUT_LINE('===============================================');
  DBMS_OUTPUT.PUT_LINE('Distributed Record Locking System Validation');
  DBMS_OUTPUT.PUT_LINE('===============================================');
END;
/

-- Test 1: Verify table exists and structure
DECLARE
  v_count NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 1: Verifying LOCK_RECORDS table structure...');
  
  SELECT COUNT(*) INTO v_count FROM USER_TABLES WHERE TABLE_NAME = 'LOCK_RECORDS';
  
  IF v_count = 1 THEN
    DBMS_OUTPUT.PUT_LINE('✓ LOCK_RECORDS table exists');
    
    -- Check key columns exist
    SELECT COUNT(*) INTO v_count FROM USER_TAB_COLUMNS 
    WHERE TABLE_NAME = 'LOCK_RECORDS' 
    AND COLUMN_NAME IN ('LOCK_ID', 'RECORD_ID', 'RECORD_TYPE', 'USER_ID', 'SESSION_ID', 'EXPIRY_TIME');
    
    IF v_count = 6 THEN
      DBMS_OUTPUT.PUT_LINE('✓ All required columns present');
    ELSE
      DBMS_OUTPUT.PUT_LINE('✗ Missing required columns');
    END IF;
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ LOCK_RECORDS table not found');
  END IF;
END;
/

-- Test 2: Verify indexes exist
DECLARE
  v_count NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 2: Verifying indexes...');
  
  SELECT COUNT(*) INTO v_count FROM USER_INDEXES 
  WHERE INDEX_NAME IN ('IDX_LOCK_RECORDS_UNIQUE', 'IDX_LOCK_RECORDS_USER', 
                       'IDX_LOCK_RECORDS_SESSION', 'IDX_LOCK_RECORDS_EXPIRY',
                       'IDX_LOCK_RECORDS_TYPE_TIME');
  
  IF v_count = 5 THEN
    DBMS_OUTPUT.PUT_LINE('✓ All required indexes present');
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ Missing indexes (found ' || v_count || ' of 5)');
  END IF;
END;
/

-- Test 3: Verify stored procedures exist
DECLARE
  v_count NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 3: Verifying stored procedures...');
  
  SELECT COUNT(*) INTO v_count FROM USER_OBJECTS 
  WHERE OBJECT_TYPE IN ('PROCEDURE', 'FUNCTION')
  AND OBJECT_NAME IN ('ACQUIRE_RECORD_LOCK', 'RELEASE_RECORD_LOCK', 
                      'CHECK_RECORD_LOCK', 'CLEANUP_EXPIRED_LOCKS',
                      'FORCE_RELEASE_USER_LOCKS', 'GET_NEXT_LOCK_ID');
  
  IF v_count = 6 THEN
    DBMS_OUTPUT.PUT_LINE('✓ All required procedures/functions present');
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ Missing procedures/functions (found ' || v_count || ' of 6)');
  END IF;
END;
/

-- Test 4: Verify Z_GLOBAL_ID entry
DECLARE
  v_count NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 4: Verifying Z_GLOBAL_ID entry...');
  
  SELECT COUNT(*) INTO v_count FROM Z_GLOBAL_ID WHERE NAME = 'LOCK_RECORDS_ID';
  
  IF v_count = 1 THEN
    DBMS_OUTPUT.PUT_LINE('✓ LOCK_RECORDS_ID entry exists in Z_GLOBAL_ID');
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ LOCK_RECORDS_ID entry missing from Z_GLOBAL_ID');
  END IF;
END;
/

-- Test 5: Test basic lock operations
DECLARE
  v_result NUMBER;
  v_message VARCHAR2(500);
  v_owner VARCHAR2(50);
  v_is_locked NUMBER;
  v_lock_timestamp DATE;
  v_expiry_time DATE;
  v_lock_type VARCHAR2(10);
  v_can_edit NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 5: Testing basic lock operations...');
  
  -- Clean up any test records first
  DELETE FROM LOCK_RECORDS WHERE RECORD_ID = 'TEST123' AND RECORD_TYPE = 'TEST';
  COMMIT;
  
  -- Test lock acquisition
  ACQUIRE_RECORD_LOCK(
    p_record_id => 'TEST123',
    p_record_type => 'TEST',
    p_user_id => 'testuser',
    p_session_id => 'testsession123',
    p_lock_type => 'EDIT',
    p_timeout_minutes => 5,
    p_result => v_result,
    p_message => v_message,
    p_lock_owner => v_owner
  );
  
  IF v_result = 1 THEN
    DBMS_OUTPUT.PUT_LINE('✓ Lock acquisition successful: ' || v_message);
    
    -- Test lock check
    CHECK_RECORD_LOCK(
      p_record_id => 'TEST123',
      p_record_type => 'TEST',
      p_is_locked => v_is_locked,
      p_lock_owner => v_owner,
      p_lock_timestamp => v_lock_timestamp,
      p_expiry_time => v_expiry_time,
      p_lock_type => v_lock_type,
      p_can_edit => v_can_edit,
      p_requesting_user => 'testuser',
      p_requesting_session => 'testsession123'
    );
    
    IF v_is_locked = 1 AND v_can_edit = 1 THEN
      DBMS_OUTPUT.PUT_LINE('✓ Lock check successful - record locked by correct user');
    ELSE
      DBMS_OUTPUT.PUT_LINE('✗ Lock check failed - unexpected results');
    END IF;
    
    -- Test lock release
    RELEASE_RECORD_LOCK(
      p_record_id => 'TEST123',
      p_record_type => 'TEST',
      p_user_id => 'testuser',
      p_session_id => 'testsession123',
      p_result => v_result,
      p_message => v_message
    );
    
    IF v_result = 1 THEN
      DBMS_OUTPUT.PUT_LINE('✓ Lock release successful: ' || v_message);
    ELSE
      DBMS_OUTPUT.PUT_LINE('✗ Lock release failed: ' || v_message);
    END IF;
    
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ Lock acquisition failed: ' || v_message);
  END IF;
  
  -- Clean up test records
  DELETE FROM LOCK_RECORDS WHERE RECORD_ID = 'TEST123' AND RECORD_TYPE = 'TEST';
  COMMIT;
END;
/

-- Test 6: Test conflict detection
DECLARE
  v_result NUMBER;
  v_message VARCHAR2(500);
  v_owner VARCHAR2(50);
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 6: Testing lock conflict detection...');
  
  -- Clean up any test records first
  DELETE FROM LOCK_RECORDS WHERE RECORD_ID = 'TEST456' AND RECORD_TYPE = 'TEST';
  COMMIT;
  
  -- User 1 acquires lock
  ACQUIRE_RECORD_LOCK(
    p_record_id => 'TEST456',
    p_record_type => 'TEST',
    p_user_id => 'user1',
    p_session_id => 'session1',
    p_result => v_result,
    p_message => v_message,
    p_lock_owner => v_owner
  );
  
  IF v_result = 1 THEN
    -- User 2 tries to acquire same lock
    ACQUIRE_RECORD_LOCK(
      p_record_id => 'TEST456',
      p_record_type => 'TEST',
      p_user_id => 'user2',
      p_session_id => 'session2',
      p_result => v_result,
      p_message => v_message,
      p_lock_owner => v_owner
    );
    
    IF v_result = 0 AND v_owner = 'user1' THEN
      DBMS_OUTPUT.PUT_LINE('✓ Lock conflict detected correctly: ' || v_message);
    ELSE
      DBMS_OUTPUT.PUT_LINE('✗ Lock conflict not detected properly');
    END IF;
  END IF;
  
  -- Clean up test records
  DELETE FROM LOCK_RECORDS WHERE RECORD_ID = 'TEST456' AND RECORD_TYPE = 'TEST';
  COMMIT;
END;
/

-- Test 7: Test cleanup functionality
DECLARE
  v_records_cleaned NUMBER;
  v_lock_id NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 7: Testing cleanup functionality...');
  
  -- Create an expired lock manually
  v_lock_id := GET_NEXT_LOCK_ID();
  
  INSERT INTO LOCK_RECORDS (
    LOCK_ID, RECORD_ID, RECORD_TYPE, USER_ID, SESSION_ID,
    LOCK_TIMESTAMP, LOCK_TYPE, EXPIRY_TIME, CREATED_DATE, MODIFIED_DATE, WHO_MODIFIED
  ) VALUES (
    v_lock_id, 'TEST789', 'TEST', 'expireduser', 'expiredsession',
    SYSDATE - 1, 'EDIT', SYSDATE - 0.5, SYSDATE, SYSDATE, 'expireduser'
  );
  COMMIT;
  
  -- Run cleanup
  CLEANUP_EXPIRED_LOCKS(v_records_cleaned);
  
  IF v_records_cleaned >= 1 THEN
    DBMS_OUTPUT.PUT_LINE('✓ Cleanup successful - ' || v_records_cleaned || ' expired locks removed');
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ Cleanup failed - no expired locks removed');
  END IF;
END;
/

-- Test 8: Verify views exist and work
DECLARE
  v_count NUMBER;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Test 8: Verifying views...');
  
  -- Check if views exist
  SELECT COUNT(*) INTO v_count FROM USER_VIEWS 
  WHERE VIEW_NAME IN ('V_CURRENT_LOCKS', 'V_LOCK_CONFLICTS');
  
  IF v_count = 2 THEN
    DBMS_OUTPUT.PUT_LINE('✓ Required views present');
    
    -- Test view functionality
    SELECT COUNT(*) INTO v_count FROM V_CURRENT_LOCKS WHERE ROWNUM <= 1;
    DBMS_OUTPUT.PUT_LINE('✓ V_CURRENT_LOCKS view accessible');
    
    SELECT COUNT(*) INTO v_count FROM V_LOCK_CONFLICTS WHERE ROWNUM <= 1;
    DBMS_OUTPUT.PUT_LINE('✓ V_LOCK_CONFLICTS view accessible');
    
  ELSE
    DBMS_OUTPUT.PUT_LINE('✗ Missing views (found ' || v_count || ' of 2)');
  END IF;
END;
/

-- Summary
BEGIN
  DBMS_OUTPUT.PUT_LINE('===============================================');
  DBMS_OUTPUT.PUT_LINE('Validation Complete');
  DBMS_OUTPUT.PUT_LINE('===============================================');
  DBMS_OUTPUT.PUT_LINE('Review the results above for any failures (✗)');
  DBMS_OUTPUT.PUT_LINE('All components with checkmarks (✓) are working correctly');
  DBMS_OUTPUT.PUT_LINE('');
  DBMS_OUTPUT.PUT_LINE('Next steps:');
  DBMS_OUTPUT.PUT_LINE('1. Integrate lock acquisition into NC edit screens');
  DBMS_OUTPUT.PUT_LINE('2. Add lock release on form close/navigation');
  DBMS_OUTPUT.PUT_LINE('3. Implement lock status checking before saves');
  DBMS_OUTPUT.PUT_LINE('4. Monitor V_CURRENT_LOCKS for system health');
END;
/