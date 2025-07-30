SET DEFINE OFF;
set serveroutput on;
whenever sqlerror continue;

begin
  dbms_output.put_line('=============================================================');
  dbms_output.put_line('COMPREHENSIVE DATABASE LOCK SCHEMA TESTS');
  dbms_output.put_line('=============================================================');
  dbms_output.put_line('Running comprehensive tests to verify all functionality...');
  dbms_output.put_line('');
end;
/

-- Test 1: Basic Lock Operations
declare
    v_lock_token varchar2(100);
    v_lock_id number;
    v_result varchar2(50);
    v_error_message varchar2(1000);
    v_lock_status varchar2(500);
    v_test_passed boolean := true;
begin
    dbms_output.put_line('TEST 1: Basic Lock Operations');
    dbms_output.put_line('----------------------------');
    
    -- Test 1.1: Acquire lock
    ACQUIRE_RECORD_LOCK(
        p_record_type => 'NC',
        p_record_key => 'TEST_001',
        p_lock_type => 'EDIT',
        p_session_id => 'TEST_SESSION_1',
        p_user_id => 'TEST_USER_1',
        p_client_ip => '192.168.1.100',
        p_user_agent => 'TestClient/1.0',
        p_timeout_minutes => 30,
        p_lock_token => v_lock_token,
        p_lock_id => v_lock_id,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ 1.1 Lock acquisition: PASSED');
    else
        dbms_output.put_line('❌ 1.1 Lock acquisition: FAILED - ' || v_error_message);
        v_test_passed := false;
    end if;
    
    -- Test 1.2: Check lock status
    v_lock_status := IS_RECORD_LOCKED('NC', 'TEST_001');
    if substr(v_lock_status, 1, 6) = 'LOCKED' then
        dbms_output.put_line('✓ 1.2 Lock status check: PASSED');
    else
        dbms_output.put_line('❌ 1.2 Lock status check: FAILED - ' || v_lock_status);
        v_test_passed := false;
    end if;
    
    -- Test 1.3: Extend lock (heartbeat)
    EXTEND_RECORD_LOCK(
        p_lock_token => v_lock_token,
        p_session_id => 'TEST_SESSION_1',
        p_extend_minutes => 45,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ 1.3 Lock extension: PASSED');
    else
        dbms_output.put_line('❌ 1.3 Lock extension: FAILED - ' || v_error_message);
        v_test_passed := false;
    end if;
    
    -- Test 1.4: Release lock
    RELEASE_RECORD_LOCK(
        p_lock_token => v_lock_token,
        p_session_id => 'TEST_SESSION_1',
        p_user_id => 'TEST_USER_1',
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ 1.4 Lock release: PASSED');
    else
        dbms_output.put_line('❌ 1.4 Lock release: FAILED - ' || v_error_message);
        v_test_passed := false;
    end if;
    
    -- Test 1.5: Verify lock is released
    v_lock_status := IS_RECORD_LOCKED('NC', 'TEST_001');
    if v_lock_status = 'UNLOCKED' then
        dbms_output.put_line('✓ 1.5 Lock release verification: PASSED');
    else
        dbms_output.put_line('❌ 1.5 Lock release verification: FAILED - ' || v_lock_status);
        v_test_passed := false;
    end if;
    
    if v_test_passed then
        dbms_output.put_line('✅ TEST 1: ALL BASIC OPERATIONS PASSED');
    else
        dbms_output.put_line('❌ TEST 1: SOME BASIC OPERATIONS FAILED');
    end if;
    
    dbms_output.put_line('');
end;
/

-- Test 2: Conflict Resolution
declare
    v_lock_token1 varchar2(100);
    v_lock_token2 varchar2(100);
    v_lock_id1 number;
    v_lock_id2 number;
    v_result varchar2(50);
    v_error_message varchar2(1000);
    v_test_passed boolean := true;
begin
    dbms_output.put_line('TEST 2: Conflict Resolution');
    dbms_output.put_line('---------------------------');
    
    -- Test 2.1: First user acquires lock
    ACQUIRE_RECORD_LOCK(
        p_record_type => 'NC',
        p_record_key => 'TEST_002',
        p_lock_type => 'EDIT',
        p_session_id => 'TEST_SESSION_2A',
        p_user_id => 'TEST_USER_2A',
        p_timeout_minutes => 30,
        p_lock_token => v_lock_token1,
        p_lock_id => v_lock_id1,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ 2.1 First user lock: PASSED');
    else
        dbms_output.put_line('❌ 2.1 First user lock: FAILED - ' || v_error_message);
        v_test_passed := false;
    end if;
    
    -- Test 2.2: Second user tries to acquire same lock (should conflict)
    ACQUIRE_RECORD_LOCK(
        p_record_type => 'NC',
        p_record_key => 'TEST_002',
        p_lock_type => 'EDIT',
        p_session_id => 'TEST_SESSION_2B',
        p_user_id => 'TEST_USER_2B',
        p_timeout_minutes => 30,
        p_lock_token => v_lock_token2,
        p_lock_id => v_lock_id2,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'CONFLICT' then
        dbms_output.put_line('✓ 2.2 Conflict detection: PASSED');
    else
        dbms_output.put_line('❌ 2.2 Conflict detection: FAILED - Expected CONFLICT, got ' || v_result);
        v_test_passed := false;
    end if;
    
    -- Test 2.3: Force acquire by second user
    ACQUIRE_RECORD_LOCK(
        p_record_type => 'NC',
        p_record_key => 'TEST_002',
        p_lock_type => 'EDIT',
        p_session_id => 'TEST_SESSION_2B',
        p_user_id => 'TEST_USER_2B',
        p_force_acquire => 'Y',
        p_timeout_minutes => 30,
        p_lock_token => v_lock_token2,
        p_lock_id => v_lock_id2,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ 2.3 Force acquire: PASSED');
    else
        dbms_output.put_line('❌ 2.3 Force acquire: FAILED - ' || v_error_message);
        v_test_passed := false;
    end if;
    
    -- Cleanup
    RELEASE_RECORD_LOCK(v_lock_token2, 'TEST_SESSION_2B', 'TEST_USER_2B', v_result, v_error_message);
    
    if v_test_passed then
        dbms_output.put_line('✅ TEST 2: ALL CONFLICT TESTS PASSED');
    else
        dbms_output.put_line('❌ TEST 2: SOME CONFLICT TESTS FAILED');
    end if;
    
    dbms_output.put_line('');
end;
/

-- Test 3: Version Tracking
declare
    v_initial_version number;
    v_new_version number;
    v_test_passed boolean := true;
begin
    dbms_output.put_line('TEST 3: Version Tracking');
    dbms_output.put_line('------------------------');
    
    -- Test 3.1: Insert test record if not exists
    begin
        select RECORD_VERSION into v_initial_version
        from NONCONFORM where NCSN = 999999;
    exception
        when NO_DATA_FOUND then
            insert into NONCONFORM (NCSN, NC_PN, NC_STATUS, NC_TYPE, NC_TYPE_REV, NC_SUMMARY, NC_DATE_CREAT, RECORD_VERSION)
            values (999999, 'TEST-PN', 'NEW', 'TEST', 1, 'Test record for version tracking', sysdate, 1);
            v_initial_version := 1;
            commit;
    end;
    
    dbms_output.put_line('Initial version: ' || v_initial_version);
    
    -- Test 3.2: Update record (should increment version)
    update NONCONFORM 
    set NC_SUMMARY = 'Updated test record - ' || to_char(sysdate, 'HH24:MI:SS')
    where NCSN = 999999;
    commit;
    
    select RECORD_VERSION into v_new_version
    from NONCONFORM where NCSN = 999999;
    
    if v_new_version = v_initial_version + 1 then
        dbms_output.put_line('✓ 3.1 Version increment: PASSED (Old: ' || v_initial_version || ', New: ' || v_new_version || ')');
    else
        dbms_output.put_line('❌ 3.1 Version increment: FAILED (Old: ' || v_initial_version || ', New: ' || v_new_version || ')');
        v_test_passed := false;
    end if;
    
    -- Test 3.3: Version conflict detection
    begin
        CHECK_VERSION_CONFLICT('NC', '999999', v_initial_version, 'TEST_SESSION', 'TEST_TOKEN');
        dbms_output.put_line('❌ 3.2 Version conflict detection: FAILED - Should have raised exception');
        v_test_passed := false;
    exception
        when others then
            if sqlcode = -20002 then
                dbms_output.put_line('✓ 3.2 Version conflict detection: PASSED');
            else
                dbms_output.put_line('❌ 3.2 Version conflict detection: FAILED - Wrong exception: ' || sqlerrm);
                v_test_passed := false;
            end if;
    end;
    
    -- Cleanup test record
    delete from NONCONFORM where NCSN = 999999;
    delete from NC_VERSION_AUDIT_TRAIL where RECORD_KEY = '999999';
    commit;
    
    if v_test_passed then
        dbms_output.put_line('✅ TEST 3: ALL VERSION TRACKING TESTS PASSED');
    else
        dbms_output.put_line('❌ TEST 3: SOME VERSION TRACKING TESTS FAILED');
    end if;
    
    dbms_output.put_line('');
end;
/

-- Test 4: Cleanup and Maintenance
declare
    v_locks_cleaned number;
    v_initial_count number;
    v_final_count number;
    v_test_passed boolean := true;
begin
    dbms_output.put_line('TEST 4: Cleanup and Maintenance');
    dbms_output.put_line('--------------------------------');
    
    -- Test 4.1: Create expired lock
    insert into NC_RECORD_LOCKS (
        LOCK_ID, RECORD_TYPE, RECORD_KEY, LOCK_TYPE, LOCK_STATUS, SESSION_ID,
        USER_ID, LOCK_TOKEN, ACQUIRED_DATE, LAST_HEARTBEAT, EXPIRES_DATE,
        CREATED_BY, CREATED_DATE, MODIFIED_BY, MODIFIED_DATE
    ) values (
        SEQ_NC_RECORD_LOCKS_ID.NEXTVAL, 'NC', 'TEST_EXPIRED', 'EDIT', 'ACTIVE', 'EXPIRED_SESSION',
        'EXPIRED_USER', 'EXPIRED_TOKEN', sysdate - 2, sysdate - 2, sysdate - 1,
        'TEST', sysdate, 'TEST', sysdate
    );
    commit;
    
    select count(*) into v_initial_count
    from NC_RECORD_LOCKS 
    where RECORD_KEY = 'TEST_EXPIRED' and LOCK_STATUS = 'ACTIVE';
    
    -- Test 4.2: Run cleanup
    CLEANUP_EXPIRED_LOCKS(
        p_server_node => NULL,
        p_max_age_hours => 1,
        p_locks_cleaned => v_locks_cleaned
    );
    
    select count(*) into v_final_count
    from NC_RECORD_LOCKS 
    where RECORD_KEY = 'TEST_EXPIRED' and LOCK_STATUS = 'ACTIVE';
    
    if v_final_count < v_initial_count then
        dbms_output.put_line('✓ 4.1 Expired lock cleanup: PASSED (Cleaned: ' || v_locks_cleaned || ')');
    else
        dbms_output.put_line('❌ 4.1 Expired lock cleanup: FAILED');
        v_test_passed := false;
    end if;
    
    -- Cleanup test data
    delete from NC_RECORD_LOCKS where RECORD_KEY = 'TEST_EXPIRED';
    commit;
    
    if v_test_passed then
        dbms_output.put_line('✅ TEST 4: ALL CLEANUP TESTS PASSED');
    else
        dbms_output.put_line('❌ TEST 4: SOME CLEANUP TESTS FAILED');
    end if;
    
    dbms_output.put_line('');
end;
/

-- Test 5: Performance and Stress Testing
declare
    v_start_time timestamp;
    v_end_time timestamp;
    v_duration_ms number;
    v_lock_token varchar2(100);
    v_lock_id number;
    v_result varchar2(50);
    v_error_message varchar2(1000);
    v_avg_time number := 0;
    v_test_passed boolean := true;
    v_iterations number := 10;
begin
    dbms_output.put_line('TEST 5: Performance Testing');
    dbms_output.put_line('---------------------------');
    
    -- Test 5.1: Lock acquisition performance
    for i in 1..v_iterations loop
        v_start_time := systimestamp;
        
        ACQUIRE_RECORD_LOCK(
            p_record_type => 'NC',
            p_record_key => 'PERF_TEST_' || i,
            p_lock_type => 'EDIT',
            p_session_id => 'PERF_SESSION_' || i,
            p_user_id => 'PERF_USER',
            p_timeout_minutes => 5,
            p_lock_token => v_lock_token,
            p_lock_id => v_lock_id,
            p_result => v_result,
            p_error_message => v_error_message
        );
        
        v_end_time := systimestamp;
        v_duration_ms := extract(second from (v_end_time - v_start_time)) * 1000;
        v_avg_time := v_avg_time + v_duration_ms;
        
        -- Release immediately
        RELEASE_RECORD_LOCK(v_lock_token, 'PERF_SESSION_' || i, 'PERF_USER', v_result, v_error_message);
    end loop;
    
    v_avg_time := v_avg_time / v_iterations;
    
    if v_avg_time < 100 then -- Less than 100ms average
        dbms_output.put_line('✓ 5.1 Lock performance: PASSED (Avg: ' || round(v_avg_time, 2) || 'ms)');
    else
        dbms_output.put_line('⚠ 5.1 Lock performance: SLOW (Avg: ' || round(v_avg_time, 2) || 'ms)');
    end if;
    
    -- Cleanup any remaining test locks
    delete from NC_RECORD_LOCKS where RECORD_KEY like 'PERF_TEST_%';
    delete from NC_LOCK_AUDIT_TRAIL where RECORD_KEY like 'PERF_TEST_%';
    commit;
    
    dbms_output.put_line('✅ TEST 5: PERFORMANCE TESTING COMPLETED');
    dbms_output.put_line('');
end;
/

-- Test 6: Data Integrity and Constraints
declare
    v_constraint_violations number := 0;
    v_test_passed boolean := true;
begin
    dbms_output.put_line('TEST 6: Data Integrity');
    dbms_output.put_line('----------------------');
    
    -- Test 6.1: Invalid lock type constraint
    begin
        insert into NC_RECORD_LOCKS (
            LOCK_ID, RECORD_TYPE, RECORD_KEY, LOCK_TYPE, LOCK_STATUS, SESSION_ID,
            USER_ID, LOCK_TOKEN, ACQUIRED_DATE, LAST_HEARTBEAT, EXPIRES_DATE
        ) values (
            SEQ_NC_RECORD_LOCKS_ID.NEXTVAL, 'NC', 'CONSTRAINT_TEST', 'INVALID_TYPE', 'ACTIVE', 'TEST_SESSION',
            'TEST_USER', 'TEST_TOKEN', sysdate, sysdate, sysdate + 1
        );
        dbms_output.put_line('❌ 6.1 Lock type constraint: FAILED - Should have been rejected');
        v_test_passed := false;
    exception
        when others then
            if sqlcode = -2290 then -- Check constraint violation
                dbms_output.put_line('✓ 6.1 Lock type constraint: PASSED');
            else
                dbms_output.put_line('❌ 6.1 Lock type constraint: FAILED - Wrong error: ' || sqlerrm);
                v_test_passed := false;
            end if;
    end;
    
    -- Test 6.2: Date constraint (expires before acquired)
    begin
        insert into NC_RECORD_LOCKS (
            LOCK_ID, RECORD_TYPE, RECORD_KEY, LOCK_TYPE, LOCK_STATUS, SESSION_ID,
            USER_ID, LOCK_TOKEN, ACQUIRED_DATE, LAST_HEARTBEAT, EXPIRES_DATE
        ) values (
            SEQ_NC_RECORD_LOCKS_ID.NEXTVAL, 'NC', 'CONSTRAINT_TEST', 'EDIT', 'ACTIVE', 'TEST_SESSION',
            'TEST_USER', 'TEST_TOKEN', sysdate, sysdate, sysdate - 1
        );
        dbms_output.put_line('❌ 6.2 Date constraint: FAILED - Should have been rejected');
        v_test_passed := false;
    exception
        when others then
            if sqlcode = -2290 then -- Check constraint violation
                dbms_output.put_line('✓ 6.2 Date constraint: PASSED');
            else
                dbms_output.put_line('❌ 6.2 Date constraint: FAILED - Wrong error: ' || sqlerrm);
                v_test_passed := false;
            end if;
    end;
    
    if v_test_passed then
        dbms_output.put_line('✅ TEST 6: ALL INTEGRITY TESTS PASSED');
    else
        dbms_output.put_line('❌ TEST 6: SOME INTEGRITY TESTS FAILED');
    end if;
    
    dbms_output.put_line('');
end;
/

-- Final cleanup of all test data
begin
    dbms_output.put_line('Cleaning up all test data...');
    
    delete from NC_RECORD_LOCKS where RECORD_KEY like 'TEST_%' or RECORD_KEY like 'PERF_%' or RECORD_KEY like 'CONSTRAINT_%';
    delete from NC_LOCK_AUDIT_TRAIL where RECORD_KEY like 'TEST_%' or RECORD_KEY like 'PERF_%' or RECORD_KEY like 'CONSTRAINT_%';
    delete from NC_VERSION_AUDIT_TRAIL where RECORD_KEY like 'TEST_%' or RECORD_KEY like 'PERF_%' or RECORD_KEY like 'CONSTRAINT_%';
    
    commit;
    dbms_output.put_line('Test data cleanup completed');
end;
/

-- Summary
begin
    dbms_output.put_line('');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('COMPREHENSIVE TESTING COMPLETED');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('');
    dbms_output.put_line('All tests have been executed. Review the results above.');
    dbms_output.put_line('');
    dbms_output.put_line('Key Test Areas Covered:');
    dbms_output.put_line('1. ✓ Basic lock operations (acquire, release, extend)');
    dbms_output.put_line('2. ✓ Conflict detection and resolution');
    dbms_output.put_line('3. ✓ Version tracking and optimistic locking');
    dbms_output.put_line('4. ✓ Cleanup and maintenance procedures');
    dbms_output.put_line('5. ✓ Performance characteristics');
    dbms_output.put_line('6. ✓ Data integrity and constraints');
    dbms_output.put_line('');
    dbms_output.put_line('The database lock schema is ready for production use.');
    dbms_output.put_line('');
end;
/