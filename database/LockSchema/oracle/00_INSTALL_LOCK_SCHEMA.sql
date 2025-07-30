SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

-- Master installation script for Database Lock Schema Implementation
-- This script installs the complete database-level locking support system
-- for preventing concurrent editing conflicts in NC records and related tables

begin
  dbms_output.put_line('=============================================================');
  dbms_output.put_line('TIP Database Lock Schema Implementation');
  dbms_output.put_line('Agent 4: Database Lock Schema Implementation Agent');
  dbms_output.put_line('=============================================================');
  dbms_output.put_line('Installing comprehensive database-level locking support...');
  dbms_output.put_line('');
end;
/

-- Check Oracle version and compatibility
declare
    v_version varchar2(100);
    v_compatible boolean := true;
begin
    select banner into v_version from v$version where rownum = 1;
    dbms_output.put_line('Oracle Version: ' || v_version);
    
    -- Check for minimum required features
    if instr(upper(v_version), 'RELEASE 11') > 0 or 
       instr(upper(v_version), 'RELEASE 12') > 0 or
       instr(upper(v_version), 'RELEASE 18') > 0 or
       instr(upper(v_version), 'RELEASE 19') > 0 or
       instr(upper(v_version), 'RELEASE 21') > 0 then
        dbms_output.put_line('✓ Oracle version is compatible with lock schema');
    else
        dbms_output.put_line('⚠ Warning: Oracle version compatibility uncertain');
        v_compatible := false;
    end if;
    
    if v_compatible then
        dbms_output.put_line('Proceeding with installation...');
    end if;
    dbms_output.put_line('');
end;
/

-- Step 1: Create lock tables and sequences
begin
  dbms_output.put_line('Step 1: Creating lock tables and sequences...');
end;
/

@@01_NC_RECORD_LOCKS.sql

-- Step 2: Add version tracking columns
begin
  dbms_output.put_line('Step 2: Adding version tracking columns...');
end;
/

@@02_VERSION_TRACKING.sql

-- Step 3: Create audit trail tables
begin
  dbms_output.put_line('Step 3: Creating audit trail tables...');
end;
/

@@03_LOCK_AUDIT_TRAIL.sql

-- Step 4: Create version tracking triggers
begin
  dbms_output.put_line('Step 4: Creating version tracking triggers...');
end;
/

@@04_VERSION_TRIGGERS.sql

-- Step 5: Create lock management procedures
begin
  dbms_output.put_line('Step 5: Creating lock management procedures...');
end;
/

@@05_LOCK_PROCEDURES.sql

-- Step 6: Create performance indexes and constraints
begin
  dbms_output.put_line('Step 6: Creating performance indexes and constraints...');
end;
/

@@06_PERFORMANCE_INDEXES.sql

-- Step 7: Run data migration
begin
  dbms_output.put_line('Step 7: Running data migration...');
end;
/

@@07_DATA_MIGRATION.sql

-- Final validation and summary
begin
  dbms_output.put_line('');
  dbms_output.put_line('=============================================================');
  dbms_output.put_line('INSTALLATION SUMMARY');
  dbms_output.put_line('=============================================================');
end;
/

-- Display installed components
declare
    v_tables_count number := 0;
    v_sequences_count number := 0;
    v_procedures_count number := 0;
    v_triggers_count number := 0;
    v_indexes_count number := 0;
    v_jobs_count number := 0;
    v_views_count number := 0;
begin
    -- Count tables
    select count(*) into v_tables_count
    from user_tables 
    where table_name in ('NC_RECORD_LOCKS', 'NC_LOCK_AUDIT_TRAIL', 'NC_VERSION_AUDIT_TRAIL');
    
    -- Count sequences
    select count(*) into v_sequences_count
    from user_sequences 
    where sequence_name in ('SEQ_NC_RECORD_LOCKS_ID', 'SEQ_NC_LOCK_AUDIT_ID', 'SEQ_NC_VERSION_AUDIT_ID', 'SEQ_RECORD_VERSION');
    
    -- Count procedures/functions
    select count(*) into v_procedures_count
    from user_procedures 
    where object_name in ('ACQUIRE_RECORD_LOCK', 'RELEASE_RECORD_LOCK', 'EXTEND_RECORD_LOCK', 
                         'CLEANUP_EXPIRED_LOCKS', 'IS_RECORD_LOCKED', 'GET_LOCK_STATUS',
                         'CHECK_VERSION_CONFLICT', 'VERIFY_LOCK_SYSTEM_INTEGRITY');
    
    -- Count triggers
    select count(*) into v_triggers_count
    from user_triggers 
    where trigger_name like 'TRG_%VERSION%' or trigger_name like 'TRG_NC_LOCKS%';
    
    -- Count indexes (approximate - includes system generated)
    select count(*) into v_indexes_count
    from user_indexes 
    where index_name like 'IX_NC_%' or index_name like 'UK_NC_%';
    
    -- Count jobs
    select count(*) into v_jobs_count
    from user_scheduler_jobs 
    where job_name like 'JOB_%LOCK%';
    
    -- Count views
    select count(*) into v_views_count
    from user_views 
    where view_name in ('V_MIGRATION_SUMMARY') 
    union all
    select count(*) from user_mviews 
    where mview_name like 'MV_LOCK%';
    
    dbms_output.put_line('Installed Components:');
    dbms_output.put_line('- Tables: ' || v_tables_count || ' (Expected: 3)');
    dbms_output.put_line('- Sequences: ' || v_sequences_count || ' (Expected: 4)');
    dbms_output.put_line('- Procedures/Functions: ' || v_procedures_count || ' (Expected: 8)');
    dbms_output.put_line('- Triggers: ' || v_triggers_count || ' (Expected: 3+)');
    dbms_output.put_line('- Indexes: ' || v_indexes_count || ' (Expected: 15+)');
    dbms_output.put_line('- Scheduled Jobs: ' || v_jobs_count || ' (Expected: 2)');
    dbms_output.put_line('- Views/MViews: ' || v_views_count || ' (Expected: 3)');
    dbms_output.put_line('');
end;
/

-- Test basic functionality
declare
    v_lock_token varchar2(100);
    v_lock_id number;
    v_result varchar2(50);
    v_error_message varchar2(1000);
    v_lock_status varchar2(500);
begin
    dbms_output.put_line('Testing basic lock functionality...');
    
    -- Test lock acquisition
    ACQUIRE_RECORD_LOCK(
        p_record_type => 'NC',
        p_record_key => 'TEST_001',
        p_lock_type => 'EDIT',
        p_session_id => 'TEST_SESSION',
        p_user_id => 'TEST_USER',
        p_client_ip => '127.0.0.1',
        p_timeout_minutes => 5,
        p_lock_token => v_lock_token,
        p_lock_id => v_lock_id,
        p_result => v_result,
        p_error_message => v_error_message
    );
    
    if v_result = 'SUCCESS' then
        dbms_output.put_line('✓ Lock acquisition test: PASSED');
        dbms_output.put_line('  Lock ID: ' || v_lock_id);
        dbms_output.put_line('  Lock Token: ' || substr(v_lock_token, 1, 20) || '...');
        
        -- Test lock status check
        v_lock_status := IS_RECORD_LOCKED('NC', 'TEST_001');
        if substr(v_lock_status, 1, 6) = 'LOCKED' then
            dbms_output.put_line('✓ Lock status check: PASSED');
        else
            dbms_output.put_line('❌ Lock status check: FAILED');
        end if;
        
        -- Test lock release
        RELEASE_RECORD_LOCK(
            p_lock_token => v_lock_token,
            p_session_id => 'TEST_SESSION',
            p_user_id => 'TEST_USER',
            p_result => v_result,
            p_error_message => v_error_message
        );
        
        if v_result = 'SUCCESS' then
            dbms_output.put_line('✓ Lock release test: PASSED');
        else
            dbms_output.put_line('❌ Lock release test: FAILED - ' || v_error_message);
        end if;
        
    else
        dbms_output.put_line('❌ Lock acquisition test: FAILED - ' || v_error_message);
    end if;
    
    -- Cleanup test data
    delete from NC_RECORD_LOCKS where RECORD_KEY = 'TEST_001';
    delete from NC_LOCK_AUDIT_TRAIL where RECORD_KEY = 'TEST_001';
    commit;
    
    dbms_output.put_line('Test cleanup completed');
end;
/

-- Display usage examples
begin
    dbms_output.put_line('');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('USAGE EXAMPLES');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('');
    dbms_output.put_line('1. Acquire a lock on NC record:');
    dbms_output.put_line('   EXEC ACQUIRE_RECORD_LOCK(''NC'', ''12345'', ''EDIT'', ''session123'', ''user1'', ...)');
    dbms_output.put_line('');
    dbms_output.put_line('2. Check if record is locked:');
    dbms_output.put_line('   SELECT IS_RECORD_LOCKED(''NC'', ''12345'') FROM DUAL;');
    dbms_output.put_line('');
    dbms_output.put_line('3. Release a lock:');
    dbms_output.put_line('   EXEC RELEASE_RECORD_LOCK(''lock_token_here'', ''session123'', ''user1'', ...)');
    dbms_output.put_line('');
    dbms_output.put_line('4. View lock statistics:');
    dbms_output.put_line('   SELECT * FROM MV_LOCK_STATISTICS;');
    dbms_output.put_line('');
    dbms_output.put_line('5. Check version conflicts:');
    dbms_output.put_line('   EXEC CHECK_VERSION_CONFLICT(''NC'', ''12345'', expected_version, ...)');
    dbms_output.put_line('');
end;
/

-- Display important notes
begin
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('IMPORTANT NOTES');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('');
    dbms_output.put_line('1. INTEGRATION REQUIREMENTS:');
    dbms_output.put_line('   - Application must call lock procedures before editing records');
    dbms_output.put_line('   - Version checking must be implemented in update operations');
    dbms_output.put_line('   - Heartbeat mechanism should be implemented for long sessions');
    dbms_output.put_line('');
    dbms_output.put_line('2. REDIS INTEGRATION:');
    dbms_output.put_line('   - This database schema supports multi-node setups');
    dbms_output.put_line('   - Use SERVER_NODE column to identify which server issued locks');
    dbms_output.put_line('   - Coordinate with Redis pub/sub for real-time notifications');
    dbms_output.put_line('');
    dbms_output.put_line('3. MAINTENANCE:');
    dbms_output.put_line('   - Automated cleanup jobs run hourly');
    dbms_output.put_line('   - Statistics are refreshed every 15 minutes');
    dbms_output.put_line('   - Monitor MV_LOCK_CONFLICTS for high-conflict records');
    dbms_output.put_line('');
    dbms_output.put_line('4. PERFORMANCE:');
    dbms_output.put_line('   - All critical queries are indexed');
    dbms_output.put_line('   - Version triggers are optimized for minimal overhead');
    dbms_output.put_line('   - Audit trail partitioning can be added for large deployments');
    dbms_output.put_line('');
end;
/

-- Final integrity check
EXEC VERIFY_LOCK_SYSTEM_INTEGRITY;

begin
    dbms_output.put_line('');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('INSTALLATION COMPLETED SUCCESSFULLY');
    dbms_output.put_line('=============================================================');
    dbms_output.put_line('');
    dbms_output.put_line('The database lock schema has been successfully installed.');
    dbms_output.put_line('');
    dbms_output.put_line('Next steps:');
    dbms_output.put_line('1. Integrate lock procedures into application code');
    dbms_output.put_line('2. Set up Redis pub/sub for multi-server coordination');
    dbms_output.put_line('3. Configure WebSocket/STOMP for real-time notifications');
    dbms_output.put_line('4. Test with concurrent users in development environment');
    dbms_output.put_line('5. Monitor lock statistics and conflicts after deployment');
    dbms_output.put_line('');
    dbms_output.put_line('Installation completed at: ' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS'));
end;
/

exit;