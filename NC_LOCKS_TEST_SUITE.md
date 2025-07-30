# NC_LOCKS System Test Suite

## Overview
This document provides comprehensive test cases for validating the NC_LOCKS database schema implementation across both Oracle and SQL Server platforms.

## Test Environment Setup

### Prerequisites
- NC_LOCKS system fully deployed
- Test NC records available in NONCONFORM table
- Database access with appropriate permissions

### Test Data Setup
```sql
-- Create test NC records (if needed)
INSERT INTO NONCONFORM (NCSN, NC_PN, NC_STATUS, NC_TYPE, NC_TYPE_REV) 
VALUES (9999901, 'TEST-PN-001', 'NEW', 'RI', 1);

INSERT INTO NONCONFORM (NCSN, NC_PN, NC_STATUS, NC_TYPE, NC_TYPE_REV) 
VALUES (9999902, 'TEST-PN-002', 'NEW', 'PD', 1);

INSERT INTO NONCONFORM (NCSN, NC_PN, NC_STATUS, NC_TYPE, NC_TYPE_REV) 
VALUES (9999903, 'TEST-PN-003', 'NEW', 'RI', 1);
```

## Test Categories

### 1. Basic Lock Operations

#### Test 1.1: Lock Acquisition - Success Case
**Objective**: Verify successful lock acquisition on available NC
**Oracle Test**:
```sql
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER;
BEGIN
    SP_ACQUIRE_NC_LOCK(
        p_nc_id => 9999901,
        p_user_id => 'testuser1',
        p_session_id => 'session001',
        p_server_id => 'server1',
        p_lock_type => 'EDIT',
        p_result => v_result,
        p_message => v_message,
        p_lock_id => v_lock_id
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
    DBMS_OUTPUT.PUT_LINE('Lock ID: ' || v_lock_id);
    
    -- Verify lock exists
    SELECT COUNT(*) FROM NC_LOCKS WHERE NC_ID = 9999901 AND STATUS = 'ACTIVE';
END;
/
```

**SQL Server Test**:
```sql
DECLARE @result INT, @message NVARCHAR(500), @lock_id NUMERIC(10,0);

EXEC SP_ACQUIRE_NC_LOCK 
    @p_nc_id = 9999901,
    @p_user_id = 'testuser1',
    @p_session_id = 'session001',
    @p_server_id = 'server1',
    @p_lock_type = 'EDIT',
    @p_result = @result OUTPUT,
    @p_message = @message OUTPUT,
    @p_lock_id = @lock_id OUTPUT;

PRINT 'Result: ' + CAST(@result AS VARCHAR(10));
PRINT 'Message: ' + @message;
PRINT 'Lock ID: ' + CAST(@lock_id AS VARCHAR(10));

-- Verify lock exists
SELECT COUNT(*) FROM NC_LOCKS WHERE NC_ID = 9999901 AND STATUS = 'ACTIVE';
```

**Expected Result**: 
- v_result/result = 1
- Lock record created with STATUS = 'ACTIVE'
- EXPIRES_AT set to 30 minutes from now

#### Test 1.2: Lock Acquisition - Conflict Case
**Objective**: Verify lock conflict detection when NC already locked
**Setup**: Run Test 1.1 first to create initial lock
**Test** (attempt second lock by different user):
```sql
-- Oracle
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER;
BEGIN
    SP_ACQUIRE_NC_LOCK(
        p_nc_id => 9999901,
        p_user_id => 'testuser2',  -- Different user
        p_session_id => 'session002',
        p_lock_type => 'EDIT',
        p_result => v_result,
        p_message => v_message,
        p_lock_id => v_lock_id
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/
```

**Expected Result**:
- v_result = -2
- Message contains "NC is locked by user: testuser1"
- No new lock created

#### Test 1.3: Lock Renewal - Same User/Session
**Objective**: Verify lock renewal for same user/session
**Test**:
```sql
-- Oracle - renew existing lock from Test 1.1
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER;
BEGIN
    SP_ACQUIRE_NC_LOCK(
        p_nc_id => 9999901,
        p_user_id => 'testuser1',  -- Same user as Test 1.1
        p_session_id => 'session001',  -- Same session
        p_lock_type => 'EDIT',
        p_result => v_result,
        p_message => v_message,
        p_lock_id => v_lock_id
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/
```

**Expected Result**:
- v_result = 1
- Message = "Lock renewed successfully" 
- LOCK_TIMESTAMP and LAST_HEARTBEAT updated

### 2. Lock Release Operations

#### Test 2.1: Lock Release by Lock ID
**Objective**: Verify successful lock release by specific lock ID
**Test**:
```sql
-- Oracle - Release lock from Test 1.1
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER := [LOCK_ID_FROM_TEST_1_1];
BEGIN
    SP_RELEASE_NC_LOCK(
        p_nc_id => 9999901,
        p_user_id => 'testuser1',
        p_lock_id => v_lock_id,
        p_result => v_result,
        p_message => v_message
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
    
    -- Verify lock released
    SELECT STATUS FROM NC_LOCKS WHERE LOCK_ID = v_lock_id;
END;
/
```

**Expected Result**:
- v_result = 1
- STATUS changed to 'RELEASED'

#### Test 2.2: Lock Release by NC/User/Session
**Objective**: Verify lock release without specific lock ID
**Setup**: Create new lock first
**Test**:
```sql
-- Oracle
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
BEGIN
    SP_RELEASE_NC_LOCK(
        p_nc_id => 9999902,
        p_user_id => 'testuser1',
        p_session_id => 'session001',
        p_result => v_result,
        p_message => v_message
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/
```

### 3. Lock Expiration and Cleanup

#### Test 3.1: Automatic Lock Expiration
**Objective**: Verify locks expire correctly based on LOCK_TYPE
**Test**:
```sql
-- Oracle - Create locks with different types
-- EDIT lock (30 min), VIEW lock (15 min), ADMIN lock (60 min)

-- For testing, manually set EXPIRES_AT to past time
UPDATE NC_LOCKS 
SET EXPIRES_AT = SYSDATE - INTERVAL '1' MINUTE
WHERE NC_ID = 9999901;

-- Run cleanup
EXEC SP_CLEANUP_EXPIRED_LOCKS;

-- Verify lock marked as expired
SELECT STATUS FROM NC_LOCKS WHERE NC_ID = 9999901;
```

**Expected Result**:
- STATUS = 'EXPIRED'

#### Test 3.2: Cleanup Procedure Performance
**Objective**: Verify cleanup procedure handles large volumes efficiently
**Test**:
```sql
-- Oracle - Create multiple expired locks
INSERT INTO NC_LOCKS (NC_ID, USER_ID, SESSION_ID, LOCK_TIMESTAMP, LOCK_TYPE, CREATED_BY, STATUS, EXPIRES_AT)
SELECT 
    9999900 + LEVEL,
    'testuser' || LEVEL,
    'session' || LEVEL,
    SYSDATE - INTERVAL '2' HOUR,  -- 2 hours ago
    'EDIT',
    'testuser' || LEVEL,
    'ACTIVE',
    SYSDATE - INTERVAL '1' HOUR   -- Expired 1 hour ago
FROM DUAL
CONNECT BY LEVEL <= 1000;  -- Create 1000 test locks

-- Time the cleanup
SET TIMING ON;
EXEC SP_CLEANUP_EXPIRED_LOCKS;
SET TIMING OFF;

-- Verify cleanup
SELECT COUNT(*) FROM NC_LOCKS WHERE STATUS = 'EXPIRED';
```

### 4. Heartbeat Operations

#### Test 4.1: Heartbeat Update
**Objective**: Verify heartbeat updates work correctly
**Test**:
```sql
-- Oracle
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER := [ACTIVE_LOCK_ID];
    v_old_heartbeat DATE;
    v_new_heartbeat DATE;
BEGIN
    -- Get current heartbeat
    SELECT LAST_HEARTBEAT INTO v_old_heartbeat
    FROM NC_LOCKS WHERE LOCK_ID = v_lock_id;
    
    -- Wait 2 seconds
    DBMS_LOCK.SLEEP(2);
    
    -- Update heartbeat
    SP_UPDATE_LOCK_HEARTBEAT(
        p_lock_id => v_lock_id,
        p_user_id => 'testuser1',
        p_result => v_result,
        p_message => v_message
    );
    
    -- Get new heartbeat
    SELECT LAST_HEARTBEAT INTO v_new_heartbeat
    FROM NC_LOCKS WHERE LOCK_ID = v_lock_id;
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Old heartbeat: ' || TO_CHAR(v_old_heartbeat, 'YYYY-MM-DD HH24:MI:SS'));
    DBMS_OUTPUT.PUT_LINE('New heartbeat: ' || TO_CHAR(v_new_heartbeat, 'YYYY-MM-DD HH24:MI:SS'));
END;
/
```

**Expected Result**:
- v_result = 1
- New heartbeat > Old heartbeat

### 5. Utility Functions

#### Test 5.1: FN_IS_NC_LOCKED Function
**Objective**: Verify lock detection function works correctly
**Test**:
```sql
-- Oracle
SELECT FN_IS_NC_LOCKED(9999901) AS is_locked FROM DUAL;  -- Should return 1 if locked
SELECT FN_IS_NC_LOCKED(9999999) AS is_locked FROM DUAL;  -- Should return 0 (non-existent NC)
```

#### Test 5.2: FN_GET_NC_LOCK_INFO Function  
**Objective**: Verify lock information retrieval
**Test**:
```sql
-- Oracle
SELECT FN_GET_NC_LOCK_INFO(9999901) AS lock_info FROM DUAL;
```

**Expected Result**:
- Returns formatted string with lock details or NULL if no active lock

### 6. Concurrent Access Tests

#### Test 6.1: High Concurrency Lock Acquisition
**Objective**: Verify system handles multiple simultaneous lock requests
**Test**: Run multiple concurrent sessions attempting to lock same NC
**Setup**: Use database testing tools or application to simulate concurrent requests

#### Test 6.2: Lock Queue Behavior
**Objective**: Verify proper handling when multiple users attempt to lock same NC
**Test**: Sequence of lock attempts with proper cleanup

### 7. Edge Cases and Error Handling

#### Test 7.1: Invalid NC ID
**Test**:
```sql
-- Oracle - Attempt to lock non-existent NC
DECLARE
    v_result NUMBER;
    v_message VARCHAR2(500);
    v_lock_id NUMBER;
BEGIN
    SP_ACQUIRE_NC_LOCK(
        p_nc_id => 9999999,  -- Non-existent NC
        p_user_id => 'testuser1',
        p_session_id => 'session001',
        p_result => v_result,
        p_message => v_message,
        p_lock_id => v_lock_id
    );
    
    DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);
    DBMS_OUTPUT.PUT_LINE('Message: ' || v_message);
END;
/
```

**Expected Result**:
- v_result = -1
- Message = "NC record does not exist"

#### Test 7.2: Null Parameter Handling
**Test**: Call procedures with NULL values for required parameters
**Expected Result**: Appropriate error handling

### 8. Performance Tests

#### Test 8.1: Lock Acquisition Performance
**Objective**: Verify lock acquisition completes within acceptable timeframe
**Test**: Time multiple lock acquisition operations
**Target**: < 50ms for 95th percentile

#### Test 8.2: Index Effectiveness
**Objective**: Verify queries use appropriate indexes
**Test**: 
```sql
-- Oracle
EXPLAIN PLAN FOR
SELECT COUNT(*) FROM NC_LOCKS 
WHERE NC_ID = 9999901 AND STATUS = 'ACTIVE' AND EXPIRES_AT > SYSDATE;

SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
```

**Expected Result**: Should use IDX_NC_LOCKS_NC_STATUS index

## Test Execution Checklist

### Pre-Test Setup
- [ ] Deploy NC_LOCKS system completely
- [ ] Create test data in NONCONFORM table
- [ ] Verify all indexes are created
- [ ] Confirm cleanup job is scheduled

### Test Execution Order
1. [ ] Basic lock operations (Tests 1.1-1.3)
2. [ ] Lock release operations (Tests 2.1-2.2)  
3. [ ] Expiration and cleanup (Tests 3.1-3.2)
4. [ ] Heartbeat operations (Test 4.1)
5. [ ] Utility functions (Tests 5.1-5.2)
6. [ ] Edge cases (Tests 7.1-7.2)
7. [ ] Performance tests (Tests 8.1-8.2)
8. [ ] Concurrent access tests (Tests 6.1-6.2)

### Post-Test Cleanup
- [ ] Run cleanup procedure to remove test locks
- [ ] Delete test NC records if created
- [ ] Verify no test data remains in production

## Expected Results Summary

| Test Category | Success Criteria |
|---------------|------------------|
| Lock Acquisition | Successful locks created, conflicts detected |
| Lock Release | Locks properly released and marked |
| Expiration | Expired locks identified and cleaned |
| Heartbeat | Timestamps updated correctly |
| Functions | Accurate status and info returned |
| Performance | < 50ms lock acquisition, proper index usage |
| Concurrency | No deadlocks, proper serialization |
| Error Handling | Graceful handling of invalid inputs |

## Troubleshooting Common Issues

### Issue: Lock acquisition fails with timeout
**Check**: Index fragmentation, blocking queries, long-running transactions

### Issue: Cleanup procedure takes too long  
**Check**: Volume of expired locks, index statistics, missing indexes

### Issue: Functions return incorrect results
**Check**: Time zone issues, expired lock detection logic

### Issue: High lock contention
**Check**: Application usage patterns, lock duration settings, user behavior

This test suite provides comprehensive validation of the NC_LOCKS system functionality across all major use cases and scenarios.