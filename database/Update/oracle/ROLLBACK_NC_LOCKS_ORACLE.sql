/*
   NC_LOCKS System Rollback Script for Oracle
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Complete rollback of NC record locking system
       
   IMPORTANT: This script will completely remove the NC_LOCKS system.
   Use with caution in production environments.
   
   Prerequisites:
   - Ensure no active locks are in use
   - Backup database before running
   - Schedule during maintenance window
*/

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror continue;

BEGIN
    dbms_output.put_line('=== NC_LOCKS SYSTEM ROLLBACK - ORACLE ===');
    dbms_output.put_line('Starting rollback at: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
END;
/

-- Step 1: Drop Scheduler Job
BEGIN
    DBMS_SCHEDULER.DROP_JOB(
        job_name => 'JOB_NC_LOCKS_CLEANUP',
        force    => TRUE
    );
    dbms_output.put_line('✓ Dropped scheduler job: JOB_NC_LOCKS_CLEANUP');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Job JOB_NC_LOCKS_CLEANUP not found or already dropped');
END;
/

-- Step 2: Drop Functions
BEGIN
    EXECUTE IMMEDIATE 'DROP FUNCTION FN_GET_NC_LOCK_INFO';
    dbms_output.put_line('✓ Dropped function: FN_GET_NC_LOCK_INFO');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Function FN_GET_NC_LOCK_INFO not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP FUNCTION FN_IS_NC_LOCKED';
    dbms_output.put_line('✓ Dropped function: FN_IS_NC_LOCKED');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Function FN_IS_NC_LOCKED not found');
END;
/

-- Step 3: Drop Stored Procedures
BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE SP_UPDATE_LOCK_HEARTBEAT';
    dbms_output.put_line('✓ Dropped procedure: SP_UPDATE_LOCK_HEARTBEAT');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Procedure SP_UPDATE_LOCK_HEARTBEAT not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE SP_RELEASE_NC_LOCK';
    dbms_output.put_line('✓ Dropped procedure: SP_RELEASE_NC_LOCK');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Procedure SP_RELEASE_NC_LOCK not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE SP_ACQUIRE_NC_LOCK';
    dbms_output.put_line('✓ Dropped procedure: SP_ACQUIRE_NC_LOCK');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Procedure SP_ACQUIRE_NC_LOCK not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE SP_CLEANUP_EXPIRED_LOCKS';
    dbms_output.put_line('✓ Dropped procedure: SP_CLEANUP_EXPIRED_LOCKS');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Procedure SP_CLEANUP_EXPIRED_LOCKS not found');
END;
/

-- Step 4: Drop Triggers
BEGIN
    EXECUTE IMMEDIATE 'DROP TRIGGER TRG_NC_LOCKS_CLEANUP';
    dbms_output.put_line('✓ Dropped trigger: TRG_NC_LOCKS_CLEANUP');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Trigger TRG_NC_LOCKS_CLEANUP not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TRIGGER TRG_NC_LOCKS_EXPIRES';
    dbms_output.put_line('✓ Dropped trigger: TRG_NC_LOCKS_EXPIRES');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Trigger TRG_NC_LOCKS_EXPIRES not found');
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TRIGGER TRG_NC_LOCKS_ID';
    dbms_output.put_line('✓ Dropped trigger: TRG_NC_LOCKS_ID');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Trigger TRG_NC_LOCKS_ID not found');
END;
/

-- Step 5: Drop Indexes (before dropping table)
DECLARE
    index_list CURSOR IS
        SELECT index_name FROM user_indexes 
        WHERE table_name = 'NC_LOCKS' 
        AND index_name NOT LIKE 'PK_%' 
        AND index_name NOT LIKE 'UK_%';
BEGIN
    FOR idx IN index_list LOOP
        BEGIN
            EXECUTE IMMEDIATE 'DROP INDEX ' || idx.index_name;
            dbms_output.put_line('✓ Dropped index: ' || idx.index_name);
        EXCEPTION
            WHEN OTHERS THEN
                dbms_output.put_line('⚠ Error dropping index ' || idx.index_name || ': ' || SQLERRM);
        END;
    END LOOP;
END;
/

-- Step 6: Drop Table (this will drop constraints and remaining indexes)
BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE NC_LOCKS CASCADE CONSTRAINTS';
    dbms_output.put_line('✓ Dropped table: NC_LOCKS (with all constraints)');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Table NC_LOCKS not found or error: ' || SQLERRM);
END;
/

-- Step 7: Drop Sequence
BEGIN
    EXECUTE IMMEDIATE 'DROP SEQUENCE SEQ_NC_LOCKS_ID';
    dbms_output.put_line('✓ Dropped sequence: SEQ_NC_LOCKS_ID');
EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('⚠ Sequence SEQ_NC_LOCKS_ID not found');
END;
/

-- Step 8: Verify Complete Removal
DECLARE
    object_count NUMBER;
BEGIN
    -- Check for any remaining NC_LOCKS objects
    SELECT COUNT(*) INTO object_count
    FROM user_objects 
    WHERE object_name LIKE '%NC_LOCKS%' OR object_name LIKE '%NC_LOCK%';
    
    IF object_count = 0 THEN
        dbms_output.put_line('✅ ROLLBACK COMPLETE: All NC_LOCKS objects removed successfully');
    ELSE
        dbms_output.put_line('⚠ WARNING: ' || object_count || ' NC_LOCKS related objects still exist');
        
        -- List remaining objects
        FOR obj IN (SELECT object_name, object_type FROM user_objects 
                   WHERE object_name LIKE '%NC_LOCKS%' OR object_name LIKE '%NC_LOCK%') LOOP
            dbms_output.put_line('   Remaining: ' || obj.object_type || ' - ' || obj.object_name);
        END LOOP;
    END IF;
END;
/

-- Step 9: Update tracking (if using update tracking system)
BEGIN
    -- Mark rollback in update tracking system if it exists
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE SQL_UPDATE SET COMMENTS = ''ROLLED BACK: '' || COMMENTS WHERE FILENAME IN (''o250730a'', ''o250730b'')';
        dbms_output.put_line('✓ Updated tracking system for rollback');
        COMMIT;
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('⚠ Update tracking system not available or error: ' || SQLERRM);
    END;
END;
/

-- Final Summary
BEGIN
    dbms_output.put_line('');
    dbms_output.put_line('=== NC_LOCKS SYSTEM ROLLBACK SUMMARY ===');
    dbms_output.put_line('Rollback completed at: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
    dbms_output.put_line('');
    dbms_output.put_line('Objects removed:');
    dbms_output.put_line('- Table: NC_LOCKS');
    dbms_output.put_line('- Sequence: SEQ_NC_LOCKS_ID');
    dbms_output.put_line('- Triggers: TRG_NC_LOCKS_ID, TRG_NC_LOCKS_EXPIRES, TRG_NC_LOCKS_CLEANUP');
    dbms_output.put_line('- Procedures: SP_ACQUIRE_NC_LOCK, SP_RELEASE_NC_LOCK, SP_UPDATE_LOCK_HEARTBEAT, SP_CLEANUP_EXPIRED_LOCKS');
    dbms_output.put_line('- Functions: FN_IS_NC_LOCKED, FN_GET_NC_LOCK_INFO');
    dbms_output.put_line('- Job: JOB_NC_LOCKS_CLEANUP');
    dbms_output.put_line('- All indexes and constraints');
    dbms_output.put_line('');
    dbms_output.put_line('⚠ IMPORTANT: Review application code to remove NC locking references');
    dbms_output.put_line('⚠ IMPORTANT: Update WebSocket servers to remove locking logic');
    dbms_output.put_line('');
END;
/

COMMIT;
EXIT;