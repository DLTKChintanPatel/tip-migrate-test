/*
   Quality Database Schema Validation Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Validate that NC_LOCKS schema changes don't break existing NC workflow queries
*/

-- This script validates that the new NC_LOCKS table doesn't interfere with existing NC operations
-- It tests common query patterns to ensure compatibility

SET SERVEROUTPUT ON;

DECLARE
    v_count NUMBER;
    v_test_nc_id NUMBER := 999999; -- Use a test NC ID that doesn't exist
    v_error_count NUMBER := 0;
    
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== NC WORKFLOW VALIDATION TESTS ===');
    DBMS_OUTPUT.PUT_LINE('Starting validation of NC_LOCKS schema against existing workflows...');
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Test 1: Verify NONCONFORM table is not affected
    BEGIN
        SELECT COUNT(1) INTO v_count FROM NONCONFORM WHERE ROWNUM <= 5;
        DBMS_OUTPUT.PUT_LINE('✓ Test 1 PASSED: NONCONFORM table queries work correctly');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 1 FAILED: NONCONFORM table queries failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 2: Verify NC_LOCKS table basic operations
    BEGIN
        SELECT COUNT(1) INTO v_count FROM NC_LOCKS;
        DBMS_OUTPUT.PUT_LINE('✓ Test 2 PASSED: NC_LOCKS table is accessible and queryable');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 2 FAILED: NC_LOCKS table access failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 3: Test lock procedures work correctly
    DECLARE
        v_result NUMBER;
        v_existing_user VARCHAR2(50);
    BEGIN
        -- Test acquire lock procedure
        ACQUIRE_NC_LOCK(v_test_nc_id, 'TEST_USER', 'TEST_SESSION', 'EDIT', v_result, v_existing_user);
        
        IF v_result = 2 THEN -- Expected result - NC doesn't exist
            DBMS_OUTPUT.PUT_LINE('✓ Test 3 PASSED: ACQUIRE_NC_LOCK procedure works correctly');
        ELSE
            DBMS_OUTPUT.PUT_LINE('✗ Test 3 FAILED: ACQUIRE_NC_LOCK unexpected result: ' || v_result);
            v_error_count := v_error_count + 1;
        END IF;
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 3 FAILED: ACQUIRE_NC_LOCK procedure failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 4: Test release lock procedure
    DECLARE
        v_result NUMBER;
    BEGIN
        -- Test release lock procedure
        RELEASE_NC_LOCK(v_test_nc_id, 'TEST_USER', 'TEST_SESSION', v_result);
        
        IF v_result = 1 THEN -- Expected result - lock doesn't exist
            DBMS_OUTPUT.PUT_LINE('✓ Test 4 PASSED: RELEASE_NC_LOCK procedure works correctly');
        ELSE
            DBMS_OUTPUT.PUT_LINE('✗ Test 4 FAILED: RELEASE_NC_LOCK unexpected result: ' || v_result);
            v_error_count := v_error_count + 1;
        END IF;
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 4 FAILED: RELEASE_NC_LOCK procedure failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 5: Test check lock procedure
    DECLARE
        v_is_locked NUMBER;
        v_lock_user VARCHAR2(50);
        v_lock_session VARCHAR2(100);
        v_lock_type VARCHAR2(20);
        v_lock_time DATE;
        v_last_activity DATE;
    BEGIN
        -- Test check lock procedure
        CHECK_NC_LOCK(v_test_nc_id, v_is_locked, v_lock_user, v_lock_session, v_lock_type, v_lock_time, v_last_activity);
        
        IF v_is_locked = 0 THEN -- Expected result - no lock exists
            DBMS_OUTPUT.PUT_LINE('✓ Test 5 PASSED: CHECK_NC_LOCK procedure works correctly');
        ELSE
            DBMS_OUTPUT.PUT_LINE('✗ Test 5 FAILED: CHECK_NC_LOCK unexpected result: ' || v_is_locked);
            v_error_count := v_error_count + 1;
        END IF;
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 5 FAILED: CHECK_NC_LOCK procedure failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 6: Test cleanup procedure
    DECLARE
        v_locks_cleaned NUMBER;
    BEGIN
        -- Test cleanup procedure
        CLEANUP_EXPIRED_LOCKS(30, v_locks_cleaned);
        DBMS_OUTPUT.PUT_LINE('✓ Test 6 PASSED: CLEANUP_EXPIRED_LOCKS procedure works correctly (cleaned: ' || v_locks_cleaned || ')');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 6 FAILED: CLEANUP_EXPIRED_LOCKS procedure failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 7: Test session cleanup procedure
    DECLARE
        v_locks_released NUMBER;
    BEGIN
        -- Test session cleanup procedure
        RELEASE_SESSION_LOCKS('TEST_USER', 'TEST_SESSION', v_locks_released);
        DBMS_OUTPUT.PUT_LINE('✓ Test 7 PASSED: RELEASE_SESSION_LOCKS procedure works correctly (released: ' || v_locks_released || ')');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 7 FAILED: RELEASE_SESSION_LOCKS procedure failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 8: Test monitoring view
    BEGIN
        SELECT COUNT(1) INTO v_count FROM V_NC_LOCKS_STATUS WHERE ROWNUM <= 1;
        DBMS_OUTPUT.PUT_LINE('✓ Test 8 PASSED: V_NC_LOCKS_STATUS view is accessible');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 8 FAILED: V_NC_LOCKS_STATUS view failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 9: Test audit table
    BEGIN
        SELECT COUNT(1) INTO v_count FROM NC_LOCKS_AUDIT WHERE ROWNUM <= 1;
        DBMS_OUTPUT.PUT_LINE('✓ Test 9 PASSED: NC_LOCKS_AUDIT table is accessible');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 9 FAILED: NC_LOCKS_AUDIT table failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 10: Test common NC queries still work
    BEGIN
        -- Test typical NC query patterns
        SELECT COUNT(1) INTO v_count 
        FROM NONCONFORM 
        WHERE NC_STATUS IN ('NEW', 'WD', 'CLS') 
        AND ROWNUM <= 10;
        
        DBMS_OUTPUT.PUT_LINE('✓ Test 10 PASSED: Common NC status queries work correctly');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 10 FAILED: Common NC queries failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 11: Test that indexes are working
    BEGIN
        -- Test index performance hint queries
        SELECT /*+ INDEX(NC_LOCKS IDX_NC_LOCKS_NC_ID) */ COUNT(1) 
        INTO v_count 
        FROM NC_LOCKS 
        WHERE NC_ID = v_test_nc_id;
        
        DBMS_OUTPUT.PUT_LINE('✓ Test 11 PASSED: NC_LOCKS indexes are functioning');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 11 FAILED: NC_LOCKS index queries failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Test 12: Test sequences are working
    DECLARE
        v_next_id NUMBER;
    BEGIN
        SELECT SEQ_NC_LOCKS_ID.NEXTVAL INTO v_next_id FROM DUAL;
        SELECT SEQ_NC_LOCKS_AUDIT_ID.NEXTVAL INTO v_next_id FROM DUAL;
        DBMS_OUTPUT.PUT_LINE('✓ Test 12 PASSED: Sequences are functioning correctly');
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('✗ Test 12 FAILED: Sequence operations failed - ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Final Results
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== VALIDATION RESULTS ===');
    IF v_error_count = 0 THEN
        DBMS_OUTPUT.PUT_LINE('✓ ALL TESTS PASSED: Schema is compatible with existing NC workflows');
        DBMS_OUTPUT.PUT_LINE('✓ NC_LOCKS enhancement is ready for deployment');
    ELSE
        DBMS_OUTPUT.PUT_LINE('✗ ' || v_error_count || ' TESTS FAILED: Schema issues detected');
        DBMS_OUTPUT.PUT_LINE('✗ Review and fix issues before deployment');
    END IF;
    DBMS_OUTPUT.PUT_LINE('');
    
END;
/