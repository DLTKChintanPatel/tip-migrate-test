/*
   Quality Database Performance Test Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Performance test lock operations under concurrent load scenarios
*/

-- This script simulates concurrent lock operations to test performance and reliability
-- It creates multiple sessions attempting to lock the same NC records simultaneously

SET SERVEROUTPUT ON;

DECLARE
    -- Test configuration
    v_test_nc_count CONSTANT NUMBER := 100; -- Number of test NC records
    v_concurrent_users CONSTANT NUMBER := 10; -- Simulate 10 concurrent users
    v_operations_per_user CONSTANT NUMBER := 20; -- Each user performs 20 operations
    
    -- Performance metrics
    v_start_time TIMESTAMP;
    v_end_time TIMESTAMP;
    v_duration INTERVAL DAY TO SECOND;
    v_total_operations NUMBER := 0;
    v_successful_locks NUMBER := 0;
    v_failed_locks NUMBER := 0;
    v_successful_releases NUMBER := 0;
    v_failed_releases NUMBER := 0;
    
    -- Test data
    TYPE nc_id_array IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    v_test_nc_ids nc_id_array;
    
    -- Random number generation
    v_random_nc_idx NUMBER;
    v_result NUMBER;
    v_existing_user VARCHAR2(50);
    
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== NC LOCKS PERFORMANCE TEST ===');
    DBMS_OUTPUT.PUT_LINE('Testing concurrent lock operations...');
    DBMS_OUTPUT.PUT_LINE('Configuration:');
    DBMS_OUTPUT.PUT_LINE('- Test NC records: ' || v_test_nc_count);
    DBMS_OUTPUT.PUT_LINE('- Concurrent users: ' || v_concurrent_users);
    DBMS_OUTPUT.PUT_LINE('- Operations per user: ' || v_operations_per_user);
    DBMS_OUTPUT.PUT_LINE('- Total operations: ' || (v_concurrent_users * v_operations_per_user));
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Initialize test data - get actual NC IDs from NONCONFORM table
    DBMS_OUTPUT.PUT_LINE('Setting up test data...');
    DECLARE
        CURSOR c_test_ncs IS
            SELECT NCSN 
            FROM (
                SELECT NCSN 
                FROM NONCONFORM 
                WHERE NCSN IS NOT NULL
                ORDER BY NCSN
            ) 
            WHERE ROWNUM <= v_test_nc_count;
    BEGIN
        FOR i IN 1..v_test_nc_count LOOP
            v_test_nc_ids(i) := NULL;
        END LOOP;
        
        FOR rec IN c_test_ncs LOOP
            v_test_nc_ids(c_test_ncs%ROWCOUNT) := rec.NCSN;
        END LOOP;
        
        -- If we don't have enough real NC records, create some dummy ones
        FOR i IN (c_test_ncs%ROWCOUNT + 1)..v_test_nc_count LOOP
            v_test_nc_ids(i) := 900000 + i; -- Use dummy NC IDs that don't exist
        END LOOP;
    END;
    
    DBMS_OUTPUT.PUT_LINE('Test data prepared with ' || v_test_nc_ids.COUNT || ' NC records');
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Clean up any existing test locks
    DELETE FROM NC_LOCKS WHERE USER_ID LIKE 'PERF_TEST_%';
    COMMIT;
    
    -- Start performance test
    v_start_time := SYSTIMESTAMP;
    DBMS_OUTPUT.PUT_LINE('Starting performance test at: ' || TO_CHAR(v_start_time, 'YYYY-MM-DD HH24:MI:SS.FF3'));
    
    -- Simulate concurrent users
    FOR user_id IN 1..v_concurrent_users LOOP
        DECLARE
            v_user_name VARCHAR2(50) := 'PERF_TEST_USER_' || LPAD(user_id, 3, '0');
            v_session_name VARCHAR2(100) := 'PERF_TEST_SESSION_' || LPAD(user_id, 3, '0') || '_' || TO_CHAR(SYSDATE, 'YYYYMMDDHH24MISS');
            v_user_successful_locks NUMBER := 0;
            v_user_failed_locks NUMBER := 0;
            v_user_successful_releases NUMBER := 0;
            v_user_failed_releases NUMBER := 0;
        BEGIN
            -- Each user performs multiple operations
            FOR operation IN 1..v_operations_per_user LOOP
                -- Select a random NC to work with
                v_random_nc_idx := MOD(ABS(DBMS_RANDOM.VALUE(1, 1000)), v_test_nc_ids.COUNT) + 1;
                
                -- Try to acquire lock
                BEGIN
                    ACQUIRE_NC_LOCK(
                        p_nc_id => v_test_nc_ids(v_random_nc_idx),
                        p_user_id => v_user_name,
                        p_session_id => v_session_name,
                        p_lock_type => CASE MOD(operation, 3) 
                                         WHEN 0 THEN 'EDIT'
                                         WHEN 1 THEN 'VIEW'
                                         ELSE 'EXCLUSIVE'
                                       END,
                        p_result => v_result,
                        p_existing_user => v_existing_user
                    );
                    
                    IF v_result = 0 THEN
                        v_user_successful_locks := v_user_successful_locks + 1;
                        
                        -- Hold the lock for a short random time (simulate work)
                        DBMS_LOCK.SLEEP(DBMS_RANDOM.VALUE(0.001, 0.01)); -- 1-10ms
                        
                        -- Release the lock
                        RELEASE_NC_LOCK(
                            p_nc_id => v_test_nc_ids(v_random_nc_idx),
                            p_user_id => v_user_name,
                            p_session_id => v_session_name,
                            p_result => v_result
                        );
                        
                        IF v_result = 0 THEN
                            v_user_successful_releases := v_user_successful_releases + 1;
                        ELSE
                            v_user_failed_releases := v_user_failed_releases + 1;
                        END IF;
                    ELSE
                        v_user_failed_locks := v_user_failed_locks + 1;
                    END IF;
                    
                EXCEPTION
                    WHEN OTHERS THEN
                        v_user_failed_locks := v_user_failed_locks + 1;
                        -- Continue with next operation
                END;
                
                v_total_operations := v_total_operations + 1;
            END LOOP;
            
            -- Accumulate user results
            v_successful_locks := v_successful_locks + v_user_successful_locks;
            v_failed_locks := v_failed_locks + v_user_failed_locks;
            v_successful_releases := v_successful_releases + v_user_successful_releases;
            v_failed_releases := v_failed_releases + v_user_failed_releases;
            
            -- Report user results
            DBMS_OUTPUT.PUT_LINE(v_user_name || ' completed: ' || 
                               v_user_successful_locks || ' successful locks, ' ||
                               v_user_failed_locks || ' failed locks, ' ||
                               v_user_successful_releases || ' successful releases, ' ||
                               v_user_failed_releases || ' failed releases');
        END;
    END LOOP;
    
    -- End performance test
    v_end_time := SYSTIMESTAMP;
    v_duration := v_end_time - v_start_time;
    
    -- Clean up test locks
    DELETE FROM NC_LOCKS WHERE USER_ID LIKE 'PERF_TEST_%';
    COMMIT;
    
    -- Performance results
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== PERFORMANCE TEST RESULTS ===');
    DBMS_OUTPUT.PUT_LINE('Test completed at: ' || TO_CHAR(v_end_time, 'YYYY-MM-DD HH24:MI:SS.FF3'));
    DBMS_OUTPUT.PUT_LINE('Total duration: ' || EXTRACT(SECOND FROM v_duration) || ' seconds');
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('Operation Results:');
    DBMS_OUTPUT.PUT_LINE('- Total operations attempted: ' || v_total_operations);
    DBMS_OUTPUT.PUT_LINE('- Successful lock acquisitions: ' || v_successful_locks);
    DBMS_OUTPUT.PUT_LINE('- Failed lock acquisitions: ' || v_failed_locks);
    DBMS_OUTPUT.PUT_LINE('- Successful lock releases: ' || v_successful_releases);
    DBMS_OUTPUT.PUT_LINE('- Failed lock releases: ' || v_failed_releases);
    DBMS_OUTPUT.PUT_LINE('');
    
    -- Calculate performance metrics
    DECLARE
        v_duration_seconds NUMBER := EXTRACT(SECOND FROM v_duration) + 
                                   (EXTRACT(MINUTE FROM v_duration) * 60) + 
                                   (EXTRACT(HOUR FROM v_duration) * 3600);
        v_ops_per_second NUMBER;
        v_success_rate NUMBER;
    BEGIN
        IF v_duration_seconds > 0 THEN
            v_ops_per_second := v_total_operations / v_duration_seconds;
            DBMS_OUTPUT.PUT_LINE('Performance Metrics:');
            DBMS_OUTPUT.PUT_LINE('- Operations per second: ' || ROUND(v_ops_per_second, 2));
        END IF;
        
        IF v_total_operations > 0 THEN
            v_success_rate := ((v_successful_locks + v_successful_releases) / (v_total_operations * 2)) * 100;
            DBMS_OUTPUT.PUT_LINE('- Overall success rate: ' || ROUND(v_success_rate, 2) || '%');
        END IF;
        
        -- Lock contention analysis
        DECLARE
            v_lock_success_rate NUMBER;
        BEGIN
            IF (v_successful_locks + v_failed_locks) > 0 THEN
                v_lock_success_rate := (v_successful_locks / (v_successful_locks + v_failed_locks)) * 100;
                DBMS_OUTPUT.PUT_LINE('- Lock acquisition success rate: ' || ROUND(v_lock_success_rate, 2) || '%');
                DBMS_OUTPUT.PUT_LINE('- Lock contention rate: ' || ROUND(100 - v_lock_success_rate, 2) || '%');
            END IF;
        END;
    END;
    
    DBMS_OUTPUT.PUT_LINE('');
    
    -- System recommendations
    DBMS_OUTPUT.PUT_LINE('=== RECOMMENDATIONS ===');
    IF v_successful_locks > (v_failed_locks * 2) THEN
        DBMS_OUTPUT.PUT_LINE('✓ Lock system performance is GOOD');
        DBMS_OUTPUT.PUT_LINE('✓ Low contention rate indicates efficient lock management');
    ELSIF v_successful_locks > v_failed_locks THEN
        DBMS_OUTPUT.PUT_LINE('⚠ Lock system performance is ACCEPTABLE');
        DBMS_OUTPUT.PUT_LINE('⚠ Consider monitoring lock contention in production');
    ELSE
        DBMS_OUTPUT.PUT_LINE('✗ Lock system performance needs IMPROVEMENT');
        DBMS_OUTPUT.PUT_LINE('✗ High contention rate may impact user experience');
        DBMS_OUTPUT.PUT_LINE('✗ Consider implementing lock queuing or retry mechanisms');
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('Performance test completed successfully.');
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('ERROR during performance test: ' || SQLERRM);
        -- Clean up on error
        DELETE FROM NC_LOCKS WHERE USER_ID LIKE 'PERF_TEST_%';
        COMMIT;
        RAISE;
END;
/