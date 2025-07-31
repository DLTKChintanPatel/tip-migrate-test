/*
   TIP Database Performance Optimization Script - Oracle
   Agent 9: Database Performance Optimization Agent
   
   Focus: Optimized indexes for G_LOCK_FILE table high-frequency operations
   Date: 2025-07-31
   
   Description: Creates performance indexes for the G_LOCK_FILE table to optimize 
   concurrent user access patterns and reduce lock contention issues described in 
   ticket 2224393. These indexes support the common query patterns identified in 
   RecordLockingDAO operations.
*/

set serveroutput on;

DECLARE 
  filename varchar(50);
  res NUMBER;
  index_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_exists, -955);
Begin
  filename := 'lock_table_performance_indexes';
  dbms_output.put_line(concat('Executing performance optimization: ', filename));
  
  -- ----------------------------------------------------------------------
  -- PRIMARY PERFORMANCE INDEX: Lock lookup optimization
  -- Supports: determineRecordLock queries filtering by MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED
  -- Pattern: SELECT * FROM G_LOCK_FILE WHERE MODULE_CODE = ? AND BUSINESS_UNIT = ? AND RECORD_LOCKED = 'T'
  -- ----------------------------------------------------------------------
  Begin
    Execute Immediate 'CREATE INDEX G_LOCK_FILE_PERF_001 ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED, LOCK_DATE)';
    dbms_output.put_line('Created index G_LOCK_FILE_PERF_001 for lock lookup optimization');
    EXCEPTION
    When index_exists then
      dbms_output.put_line('Index G_LOCK_FILE_PERF_001 already exists - skipping');
  End;

  -- ----------------------------------------------------------------------
  -- SESSION CLEANUP INDEX: Session-based lock cleanup optimization
  -- Supports: Session timeout cleanup queries filtering by SESSION_ID and LOCK_DATE
  -- Pattern: DELETE FROM G_LOCK_FILE WHERE SESSION_ID = ? AND LOCK_DATE < ?
  -- ----------------------------------------------------------------------
  Begin
    Execute Immediate 'CREATE INDEX G_LOCK_FILE_PERF_002 ON G_LOCK_FILE (SESSION_ID, LOCK_DATE, RECORD_LOCKED)';
    dbms_output.put_line('Created index G_LOCK_FILE_PERF_002 for session cleanup optimization');
    EXCEPTION
    When index_exists then
      dbms_output.put_line('Index G_LOCK_FILE_PERF_002 already exists - skipping');
  End;

  -- ----------------------------------------------------------------------
  -- USER LOCK TRACKING INDEX: User-based lock tracking optimization
  -- Supports: User lock queries filtering by LOCK_BY, BUSINESS_UNIT for lock ownership tracking
  -- Pattern: SELECT * FROM G_LOCK_FILE WHERE LOCK_BY = ? AND BUSINESS_UNIT = ? AND RECORD_LOCKED = 'T'
  -- ----------------------------------------------------------------------
  Begin
    Execute Immediate 'CREATE INDEX G_LOCK_FILE_PERF_003 ON G_LOCK_FILE (LOCK_BY, BUSINESS_UNIT, RECORD_LOCKED, MODULE_CODE)';
    dbms_output.put_line('Created index G_LOCK_FILE_PERF_003 for user lock tracking optimization');
    EXCEPTION
    When index_exists then
      dbms_output.put_line('Index G_LOCK_FILE_PERF_003 already exists - skipping');
  End;

  -- ----------------------------------------------------------------------
  -- LOCK VALUE INDEX: Granular lock value optimization
  -- Supports: lockRecordWithValue queries filtering by MODULE_CODE, BUSINESS_UNIT, LOCK_VALUE
  -- Pattern: SELECT * FROM G_LOCK_FILE WHERE MODULE_CODE = ? AND BUSINESS_UNIT = ? AND LOCK_VALUE = ?
  -- ----------------------------------------------------------------------
  Begin
    Execute Immediate 'CREATE INDEX G_LOCK_FILE_PERF_004 ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, LOCK_VALUE, RECORD_LOCKED)';
    dbms_output.put_line('Created index G_LOCK_FILE_PERF_004 for lock value optimization');
    EXCEPTION
    When index_exists then
      dbms_output.put_line('Index G_LOCK_FILE_PERF_004 already exists - skipping');
  End;

  -- ----------------------------------------------------------------------
  -- OFFLINE LOCK INDEX: Offline lock operations optimization
  -- Supports: Offline lock queries filtering by LOCKED_FOR_OFFLINE flag
  -- Pattern: SELECT * FROM G_LOCK_FILE WHERE LOCKED_FOR_OFFLINE = 'T' AND BUSINESS_UNIT = ?
  -- ----------------------------------------------------------------------
  Begin
    Execute Immediate 'CREATE INDEX G_LOCK_FILE_PERF_005 ON G_LOCK_FILE (LOCKED_FOR_OFFLINE, BUSINESS_UNIT, LOCK_DATE)';
    dbms_output.put_line('Created index G_LOCK_FILE_PERF_005 for offline lock optimization');
    EXCEPTION
    When index_exists then
      dbms_output.put_line('Index G_LOCK_FILE_PERF_005 already exists - skipping');
  End;

  commit;
  dbms_output.put_line('G_LOCK_FILE performance index optimization completed successfully');
  
Exception
  When Others Then
    dbms_output.put_line('Error during index creation: ' || SQLERRM);
    rollback;
    raise;
End;
/

Exit;