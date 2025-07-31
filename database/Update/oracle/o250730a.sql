/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create NC record locking tables for multi-user concurrency control
 New Tables: NC_RECORD_LOCKS, NC_RECORD_VERSIONS, NC_LOCK_HISTORY
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_exists, -955);
BEGIN
  filename := 'o250730a';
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
	  --			Create NC Record Locks Table
	  -- ----------------------------------------------------------------------
      BEGIN
        Execute Immediate
        'CREATE TABLE NC_RECORD_LOCKS (
          LOCK_ID NUMBER(19) NOT NULL,
          NCSN NUMBER(10) NOT NULL,
          LOCK_TYPE VARCHAR2(10 CHAR) NOT NULL,
          LOCK_STATUS VARCHAR2(10 CHAR) NOT NULL,
          SESSION_ID VARCHAR2(128 CHAR) NOT NULL,
          USER_ID VARCHAR2(50 CHAR) NOT NULL,
          LOCK_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
          LAST_ACTIVITY TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
          EXPIRY_TIME TIMESTAMP NOT NULL,
          CLIENT_INFO VARCHAR2(500 CHAR),
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          CONSTRAINT PK_NC_RECORD_LOCKS PRIMARY KEY (LOCK_ID),
          CONSTRAINT UK_NC_RECORD_LOCKS_NCSN UNIQUE (NCSN),
          CONSTRAINT CK_NC_LOCK_TYPE CHECK (LOCK_TYPE IN (''READ'', ''WRITE'', ''EDIT'')),
          CONSTRAINT CK_NC_LOCK_STATUS CHECK (LOCK_STATUS IN (''ACTIVE'', ''EXPIRED'', ''RELEASED''))
        )';
        dbms_output.put_line('Created NC_RECORD_LOCKS table');
      EXCEPTION
        WHEN table_exists THEN
          dbms_output.put_line('NC_RECORD_LOCKS table already exists');
      END;

	  -- ----------------------------------------------------------------------
	  --			Create NC Record Versions Table  
	  -- ----------------------------------------------------------------------
      BEGIN
        Execute Immediate
        'CREATE TABLE NC_RECORD_VERSIONS (
          VERSION_ID NUMBER(19) NOT NULL,
          NCSN NUMBER(10) NOT NULL,
          VERSION_NUMBER NUMBER(10) NOT NULL,
          MODIFICATION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
          MODIFIED_BY VARCHAR2(50 CHAR) NOT NULL,
          SESSION_ID VARCHAR2(128 CHAR),
          RECORD_CHECKSUM VARCHAR2(64 CHAR),
          MODIFICATION_TYPE VARCHAR2(20 CHAR) NOT NULL,
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          IS_CURRENT VARCHAR2(1 CHAR) DEFAULT ''Y'' NOT NULL,
          CONSTRAINT PK_NC_RECORD_VERSIONS PRIMARY KEY (VERSION_ID),
          CONSTRAINT UK_NC_VERSIONS_NCSN_VER UNIQUE (NCSN, VERSION_NUMBER),
          CONSTRAINT CK_NC_MOD_TYPE CHECK (MODIFICATION_TYPE IN (''INSERT'', ''UPDATE'', ''DELETE'', ''LOCK'', ''UNLOCK'')),
          CONSTRAINT CK_NC_IS_CURRENT CHECK (IS_CURRENT IN (''Y'', ''N''))
        )';
        dbms_output.put_line('Created NC_RECORD_VERSIONS table');
      EXCEPTION
        WHEN table_exists THEN
          dbms_output.put_line('NC_RECORD_VERSIONS table already exists');
      END;

	  -- ----------------------------------------------------------------------
	  --			Create NC Lock History Table
	  -- ----------------------------------------------------------------------
      BEGIN
        Execute Immediate
        'CREATE TABLE NC_LOCK_HISTORY (
          HISTORY_ID NUMBER(19) NOT NULL,
          NCSN NUMBER(10) NOT NULL,
          LOCK_TYPE VARCHAR2(10 CHAR) NOT NULL,
          ACTION_TYPE VARCHAR2(20 CHAR) NOT NULL,
          SESSION_ID VARCHAR2(128 CHAR) NOT NULL,
          USER_ID VARCHAR2(50 CHAR) NOT NULL,
          ACTION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
          LOCK_DURATION_MS NUMBER(19),
          CLIENT_INFO VARCHAR2(500 CHAR),
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          SUCCESS_FLAG VARCHAR2(1 CHAR) NOT NULL,
          ERROR_MESSAGE VARCHAR2(1000 CHAR),
          CONSTRAINT PK_NC_LOCK_HISTORY PRIMARY KEY (HISTORY_ID),
          CONSTRAINT CK_NC_HIST_LOCK_TYPE CHECK (LOCK_TYPE IN (''READ'', ''WRITE'', ''EDIT'')),
          CONSTRAINT CK_NC_HIST_ACTION CHECK (ACTION_TYPE IN (''ACQUIRE'', ''RELEASE'', ''TIMEOUT'', ''CONFLICT'', ''UPGRADE'', ''DOWNGRADE'')),
          CONSTRAINT CK_NC_HIST_SUCCESS CHECK (SUCCESS_FLAG IN (''Y'', ''N''))
        )';
        dbms_output.put_line('Created NC_LOCK_HISTORY table');
      EXCEPTION
        WHEN table_exists THEN
          dbms_output.put_line('NC_LOCK_HISTORY table already exists');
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