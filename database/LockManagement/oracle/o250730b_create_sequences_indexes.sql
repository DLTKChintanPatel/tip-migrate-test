/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create sequences and indexes for NC record locking system
 New Objects: Sequences, Indexes, Performance optimizations
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o250730b';
  res := update_begin_step(filename, '8.0.0');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Create Sequences
	  -- ----------------------------------------------------------------------
      BEGIN
        Execute Immediate
        'CREATE SEQUENCE SEQ_NC_RECORD_LOCKS
          START WITH 1
          INCREMENT BY 1
          NOCACHE
          NOCYCLE';
        dbms_output.put_line('Created SEQ_NC_RECORD_LOCKS sequence');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SEQ_NC_RECORD_LOCKS sequence already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE SEQUENCE SEQ_NC_RECORD_VERSIONS
          START WITH 1
          INCREMENT BY 1
          NOCACHE
          NOCYCLE';
        dbms_output.put_line('Created SEQ_NC_RECORD_VERSIONS sequence');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SEQ_NC_RECORD_VERSIONS sequence already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE SEQUENCE SEQ_NC_LOCK_HISTORY
          START WITH 1
          INCREMENT BY 1
          NOCACHE
          NOCYCLE';
        dbms_output.put_line('Created SEQ_NC_LOCK_HISTORY sequence');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SEQ_NC_LOCK_HISTORY sequence already exists');
      END;

	  -- ----------------------------------------------------------------------
	  --			Create Indexes for Performance
	  -- ----------------------------------------------------------------------
      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_LOCKS_SESSION ON NC_RECORD_LOCKS (SESSION_ID, LOCK_STATUS)';
        dbms_output.put_line('Created IDX_NC_LOCKS_SESSION index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_LOCKS_SESSION index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_LOCKS_USER ON NC_RECORD_LOCKS (USER_ID, LOCK_STATUS)';
        dbms_output.put_line('Created IDX_NC_LOCKS_USER index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_LOCKS_USER index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_LOCKS_EXPIRY ON NC_RECORD_LOCKS (EXPIRY_TIME, LOCK_STATUS)';
        dbms_output.put_line('Created IDX_NC_LOCKS_EXPIRY index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_LOCKS_EXPIRY index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_VERSIONS_NCSN ON NC_RECORD_VERSIONS (NCSN, IS_CURRENT)';
        dbms_output.put_line('Created IDX_NC_VERSIONS_NCSN index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_VERSIONS_NCSN index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_VERSIONS_TIMESTAMP ON NC_RECORD_VERSIONS (MODIFICATION_TIMESTAMP)';
        dbms_output.put_line('Created IDX_NC_VERSIONS_TIMESTAMP index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_VERSIONS_TIMESTAMP index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_HISTORY_NCSN ON NC_LOCK_HISTORY (NCSN, ACTION_TIMESTAMP)';
        dbms_output.put_line('Created IDX_NC_HISTORY_NCSN index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_HISTORY_NCSN index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_HISTORY_SESSION ON NC_LOCK_HISTORY (SESSION_ID, ACTION_TIMESTAMP)';
        dbms_output.put_line('Created IDX_NC_HISTORY_SESSION index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_HISTORY_SESSION index already exists');
      END;

      BEGIN
        Execute Immediate
        'CREATE INDEX IDX_NC_HISTORY_USER ON NC_LOCK_HISTORY (USER_ID, ACTION_TIMESTAMP)';
        dbms_output.put_line('Created IDX_NC_HISTORY_USER index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('IDX_NC_HISTORY_USER index already exists');
      END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

Exit;