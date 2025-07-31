-- --------------------------------------------------------------------------
-- File: rollback_lock_system_oracle.sql
-- Purpose: Rollback script to safely remove the distributed record locking system
-- Date: 2025-07-31
-- IMPORTANT: Run this script only if you need to completely remove the locking system
-- --------------------------------------------------------------------------

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror continue;

begin
  dbms_output.put_line('Starting rollback of distributed record locking system...');
end;
/

-- Drop the cleanup job first
begin
  dbms_output.put_line('Removing lock cleanup job...');
  
  begin
    DBMS_SCHEDULER.DROP_JOB(job_name => 'LOCK_CLEANUP_JOB', force => TRUE);
    dbms_output.put_line('Lock cleanup job removed successfully.');
  exception
    when others then
      dbms_output.put_line('Warning: Could not remove lock cleanup job - ' || SQLERRM);
  end;
end;
/

-- Drop views
begin
  dbms_output.put_line('Dropping views...');
  
  begin
    execute immediate 'DROP VIEW V_LOCK_CONFLICTS';
    dbms_output.put_line('V_LOCK_CONFLICTS view dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: V_LOCK_CONFLICTS view not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP VIEW V_CURRENT_LOCKS';
    dbms_output.put_line('V_CURRENT_LOCKS view dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: V_CURRENT_LOCKS view not found or could not be dropped.');
  end;
end;
/

-- Drop triggers
begin
  dbms_output.put_line('Dropping triggers...');
  
  begin
    execute immediate 'DROP TRIGGER TRG_LOCK_RECORDS_AUDIT';
    dbms_output.put_line('TRG_LOCK_RECORDS_AUDIT trigger dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: TRG_LOCK_RECORDS_AUDIT trigger not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP TRIGGER TRG_NONCONFORM_STATUS_LOCK_RELEASE';
    dbms_output.put_line('TRG_NONCONFORM_STATUS_LOCK_RELEASE trigger dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: TRG_NONCONFORM_STATUS_LOCK_RELEASE trigger not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP TRIGGER TRG_NONCONFORM_LOCK_CLEANUP';
    dbms_output.put_line('TRG_NONCONFORM_LOCK_CLEANUP trigger dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: TRG_NONCONFORM_LOCK_CLEANUP trigger not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP TRIGGER TRG_LOCK_RECORDS_UPDATE';
    dbms_output.put_line('TRG_LOCK_RECORDS_UPDATE trigger dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: TRG_LOCK_RECORDS_UPDATE trigger not found or could not be dropped.');
  end;
end;
/

-- Drop stored procedures and functions
begin
  dbms_output.put_line('Dropping stored procedures and functions...');
  
  begin
    execute immediate 'DROP PROCEDURE FORCE_RELEASE_USER_LOCKS';
    dbms_output.put_line('FORCE_RELEASE_USER_LOCKS procedure dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: FORCE_RELEASE_USER_LOCKS procedure not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP PROCEDURE CLEANUP_EXPIRED_LOCKS';
    dbms_output.put_line('CLEANUP_EXPIRED_LOCKS procedure dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: CLEANUP_EXPIRED_LOCKS procedure not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP PROCEDURE CHECK_RECORD_LOCK';
    dbms_output.put_line('CHECK_RECORD_LOCK procedure dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: CHECK_RECORD_LOCK procedure not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP PROCEDURE RELEASE_RECORD_LOCK';
    dbms_output.put_line('RELEASE_RECORD_LOCK procedure dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: RELEASE_RECORD_LOCK procedure not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP PROCEDURE ACQUIRE_RECORD_LOCK';
    dbms_output.put_line('ACQUIRE_RECORD_LOCK procedure dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: ACQUIRE_RECORD_LOCK procedure not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP FUNCTION GET_NEXT_LOCK_ID';
    dbms_output.put_line('GET_NEXT_LOCK_ID function dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: GET_NEXT_LOCK_ID function not found or could not be dropped.');
  end;
end;
/

-- Drop indexes
begin
  dbms_output.put_line('Dropping indexes...');
  
  begin
    execute immediate 'DROP INDEX IDX_LOCK_RECORDS_TYPE_TIME';
    dbms_output.put_line('IDX_LOCK_RECORDS_TYPE_TIME index dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: IDX_LOCK_RECORDS_TYPE_TIME index not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP INDEX IDX_LOCK_RECORDS_EXPIRY';
    dbms_output.put_line('IDX_LOCK_RECORDS_EXPIRY index dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: IDX_LOCK_RECORDS_EXPIRY index not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP INDEX IDX_LOCK_RECORDS_SESSION';
    dbms_output.put_line('IDX_LOCK_RECORDS_SESSION index dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: IDX_LOCK_RECORDS_SESSION index not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP INDEX IDX_LOCK_RECORDS_USER';
    dbms_output.put_line('IDX_LOCK_RECORDS_USER index dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: IDX_LOCK_RECORDS_USER index not found or could not be dropped.');
  end;
  
  begin
    execute immediate 'DROP INDEX IDX_LOCK_RECORDS_UNIQUE';
    dbms_output.put_line('IDX_LOCK_RECORDS_UNIQUE index dropped.');
  exception
    when others then
      dbms_output.put_line('Warning: IDX_LOCK_RECORDS_UNIQUE index not found or could not be dropped.');
  end;
end;
/

-- Drop the main table
begin
  dbms_output.put_line('Dropping LOCK_RECORDS table...');
  
  begin
    execute immediate 'DROP TABLE LOCK_RECORDS CASCADE CONSTRAINTS';
    dbms_output.put_line('LOCK_RECORDS table dropped successfully.');
  exception
    when others then
      dbms_output.put_line('Warning: LOCK_RECORDS table not found or could not be dropped - ' || SQLERRM);
  end;
end;
/

-- Remove entry from Z_GLOBAL_ID
begin
  dbms_output.put_line('Removing LOCK_RECORDS_ID from Z_GLOBAL_ID...');
  
  delete from Z_GLOBAL_ID where NAME = 'LOCK_RECORDS_ID';
  
  if SQL%ROWCOUNT > 0 then
    dbms_output.put_line('LOCK_RECORDS_ID removed from Z_GLOBAL_ID.');
  else
    dbms_output.put_line('LOCK_RECORDS_ID not found in Z_GLOBAL_ID.');
  end if;
end;
/

-- Mark the update steps as not completed (optional - allows re-running the installation)
begin
  dbms_output.put_line('Marking update steps as not completed...');
  
  update SQL_UPDATE set COMPLETED = null where UPDATE_FILENAME in ('o20250731a', 'o20250731b', 'o20250731c');
  
  if SQL%ROWCOUNT > 0 then
    dbms_output.put_line('Update step status reset - scripts can be re-run if needed.');
  else
    dbms_output.put_line('No update step records found to reset.');
  end if;
end;
/

Commit;

begin
  dbms_output.put_line('Rollback of distributed record locking system completed.');
  dbms_output.put_line('All components have been removed from the database.');
end;
/

Exit;