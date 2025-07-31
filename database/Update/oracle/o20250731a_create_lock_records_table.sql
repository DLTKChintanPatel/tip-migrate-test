-- --------------------------------------------------------------------------
-- File: o20250731a_create_lock_records_table.sql
-- Purpose: Create lock_records table for distributed record locking system
-- to prevent concurrent NC editing conflicts
-- Date: 2025-07-31
-- --------------------------------------------------------------------------

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

declare
  v_result number;
begin
  v_result := update_begin_step('o20250731a', '1.0');
  if v_result = 1 then
    dbms_output.put_line('Update step o20250731a already completed or failed validation.');
    RAISE_APPLICATION_ERROR(-20001, 'Update step already completed or failed validation');
  end if;
  dbms_output.put_line('Starting o20250731a - Create lock_records table');
end;
/

-- Create the LOCK_RECORDS table for managing distributed record locks
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating LOCK_RECORDS table...');
  
  v_sql := 'CREATE TABLE LOCK_RECORDS (
    LOCK_ID NUMBER(10) NOT NULL,
    RECORD_ID VARCHAR2(50 CHAR) NOT NULL,
    RECORD_TYPE VARCHAR2(10 CHAR) NOT NULL,
    USER_ID VARCHAR2(50 CHAR) NOT NULL,
    SESSION_ID VARCHAR2(100 CHAR) NOT NULL,
    LOCK_TIMESTAMP DATE NOT NULL,
    LOCK_TYPE VARCHAR2(10 CHAR) NOT NULL,
    EXPIRY_TIME DATE NOT NULL,
    HOST_NAME VARCHAR2(100 CHAR),
    CLIENT_IP VARCHAR2(45 CHAR),
    BROWSER_INFO VARCHAR2(500 CHAR),
    CREATED_DATE DATE DEFAULT SYSDATE NOT NULL,
    MODIFIED_DATE DATE DEFAULT SYSDATE NOT NULL,
    WHO_MODIFIED VARCHAR2(50 CHAR) NOT NULL,
    CONSTRAINT LOCK_RECORDS_PK PRIMARY KEY (LOCK_ID)
  )';
  
  execute immediate v_sql;
  dbms_output.put_line('LOCK_RECORDS table created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('LOCK_RECORDS table already exists, skipping creation.');
end;
/

-- Create unique index to prevent duplicate locks on same record
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating unique index on RECORD_ID, RECORD_TYPE...');
  
  v_sql := 'CREATE UNIQUE INDEX IDX_LOCK_RECORDS_UNIQUE 
           ON LOCK_RECORDS (RECORD_ID, RECORD_TYPE)';
  
  execute immediate v_sql;
  dbms_output.put_line('Unique index created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('Unique index already exists, skipping creation.');
end;
/

-- Create index for user-based queries
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating index on USER_ID...');
  
  v_sql := 'CREATE INDEX IDX_LOCK_RECORDS_USER 
           ON LOCK_RECORDS (USER_ID)';
  
  execute immediate v_sql;
  dbms_output.put_line('User index created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('User index already exists, skipping creation.');
end;
/

-- Create index for session-based queries
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating index on SESSION_ID...');
  
  v_sql := 'CREATE INDEX IDX_LOCK_RECORDS_SESSION 
           ON LOCK_RECORDS (SESSION_ID)';
  
  execute immediate v_sql;
  dbms_output.put_line('Session index created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('Session index already exists, skipping creation.');
end;
/

-- Create index for expiry time queries (cleanup operations)
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating index on EXPIRY_TIME...');
  
  v_sql := 'CREATE INDEX IDX_LOCK_RECORDS_EXPIRY 
           ON LOCK_RECORDS (EXPIRY_TIME)';
  
  execute immediate v_sql;
  dbms_output.put_line('Expiry index created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('Expiry index already exists, skipping creation.');
end;
/

-- Create composite index for lock type and timestamp queries
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  dbms_output.put_line('Creating composite index on LOCK_TYPE, LOCK_TIMESTAMP...');
  
  v_sql := 'CREATE INDEX IDX_LOCK_RECORDS_TYPE_TIME 
           ON LOCK_RECORDS (LOCK_TYPE, LOCK_TIMESTAMP)';
  
  execute immediate v_sql;
  dbms_output.put_line('Composite index created successfully.');
  
exception
  WHEN already_exists THEN
    dbms_output.put_line('Composite index already exists, skipping creation.');
end;
/

-- Add entry to Z_GLOBAL_ID for LOCK_ID sequence management
declare
  v_count number;
begin
  dbms_output.put_line('Adding LOCK_RECORDS_ID to Z_GLOBAL_ID...');
  
  select count(*) into v_count from Z_GLOBAL_ID where NAME = 'LOCK_RECORDS_ID';
  
  if v_count = 0 then
    insert into Z_GLOBAL_ID (NAME, NEXT_ID) values ('LOCK_RECORDS_ID', 1);
    dbms_output.put_line('LOCK_RECORDS_ID added to Z_GLOBAL_ID with initial value 1.');
  else
    dbms_output.put_line('LOCK_RECORDS_ID already exists in Z_GLOBAL_ID.');
  end if;
end;
/

-- Create comments for table and columns
begin
  dbms_output.put_line('Adding table and column comments...');
  
  execute immediate 'COMMENT ON TABLE LOCK_RECORDS IS ''Distributed record locking table to prevent concurrent editing conflicts''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.LOCK_ID IS ''Unique identifier for the lock record''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.RECORD_ID IS ''ID of the record being locked (e.g., NCSN for NC records)''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.RECORD_TYPE IS ''Type of record being locked (NC, CA, GT, etc.)''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.USER_ID IS ''User ID who owns the lock (from AC_IDS.LOGINID)''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.SESSION_ID IS ''Session identifier for the user session''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.LOCK_TIMESTAMP IS ''When the lock was acquired''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.LOCK_TYPE IS ''Type of lock: EDIT, VIEW, EXCLUSIVE''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.EXPIRY_TIME IS ''When the lock expires and should be cleaned up''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.HOST_NAME IS ''Hostname/server where the lock was acquired''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.CLIENT_IP IS ''IP address of the client that acquired the lock''';
  execute immediate 'COMMENT ON COLUMN LOCK_RECORDS.BROWSER_INFO IS ''Browser information for debugging purposes''';
  
  dbms_output.put_line('Comments added successfully.');
end;
/

Commit;

-- Mark the update step as completed
begin
  update_end_step('o20250731a');
  dbms_output.put_line('Update step o20250731a completed successfully.');
end;
/

Commit;
Exit;