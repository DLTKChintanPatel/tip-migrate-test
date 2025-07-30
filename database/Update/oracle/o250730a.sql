/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Implement NC record locking system to prevent concurrent user overwrites
 New Objects: NC_LOCKS table, triggers, procedures, sequences, indexes
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_exists EXCEPTION;
  sequence_exists EXCEPTION;
  trigger_exists EXCEPTION;
  procedure_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_exists, -955);
  PRAGMA EXCEPTION_INIT(sequence_exists, -955);
  PRAGMA EXCEPTION_INIT(trigger_exists, -955);
  PRAGMA EXCEPTION_INIT(procedure_exists, -955);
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
	  --			NC Record Locking System Implementation
	  -- ----------------------------------------------------------------------
	  
      -- Create NC_LOCKS table
      BEGIN
        EXECUTE IMMEDIATE '
        CREATE TABLE NC_LOCKS (
            LOCK_ID         NUMBER(10,0)    NOT NULL,
            NC_ID           NUMBER(10,0)    NOT NULL,
            USER_ID         VARCHAR2(50)    NOT NULL,
            SESSION_ID      VARCHAR2(100)   NOT NULL,
            LOCK_TIMESTAMP  DATE            NOT NULL,
            SERVER_ID       VARCHAR2(50),
            LOCK_TYPE       VARCHAR2(10)    DEFAULT ''EDIT'' NOT NULL,
            EXPIRES_AT      DATE            NOT NULL,
            CREATED_BY      VARCHAR2(50)    NOT NULL,
            CREATED_DATE    DATE            DEFAULT SYSDATE NOT NULL,
            LAST_HEARTBEAT  DATE            DEFAULT SYSDATE NOT NULL,
            STATUS          VARCHAR2(10)    DEFAULT ''ACTIVE'' NOT NULL,
            
            CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID),
            CONSTRAINT UK_NC_LOCKS_NC_USER UNIQUE (NC_ID, USER_ID),
            CONSTRAINT CK_NC_LOCKS_LOCK_TYPE CHECK (LOCK_TYPE IN (''EDIT'', ''VIEW'', ''ADMIN'')),
            CONSTRAINT CK_NC_LOCKS_STATUS CHECK (STATUS IN (''ACTIVE'', ''EXPIRED'', ''RELEASED'')),
            CONSTRAINT FK_NC_LOCKS_NONCONFORM FOREIGN KEY (NC_ID) REFERENCES NONCONFORM(NCSN)
        )';
        dbms_output.put_line('NC_LOCKS table created successfully');
      EXCEPTION
        WHEN table_exists THEN
          dbms_output.put_line('NC_LOCKS table already exists');
      END;
      
      -- Create sequence for LOCK_ID
      BEGIN
        EXECUTE IMMEDIATE '
        CREATE SEQUENCE SEQ_NC_LOCKS_ID
            START WITH 1
            INCREMENT BY 1
            NOCACHE
            NOCYCLE';
        dbms_output.put_line('SEQ_NC_LOCKS_ID sequence created successfully');
      EXCEPTION
        WHEN sequence_exists THEN
          dbms_output.put_line('SEQ_NC_LOCKS_ID sequence already exists');
      END;
      
      -- Create indexes for performance
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_NC_ID ON NC_LOCKS(NC_ID)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_USER_ID ON NC_LOCKS(USER_ID)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_SESSION_ID ON NC_LOCKS(SESSION_ID)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_EXPIRES_AT ON NC_LOCKS(EXPIRES_AT)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_STATUS ON NC_LOCKS(STATUS)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_TIMESTAMP ON NC_LOCKS(LOCK_TIMESTAMP)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_HEARTBEAT ON NC_LOCKS(LAST_HEARTBEAT)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_NC_STATUS ON NC_LOCKS(NC_ID, STATUS)';
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_USER_STATUS ON NC_LOCKS(USER_ID, STATUS)';
        dbms_output.put_line('NC_LOCKS indexes created successfully');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Some indexes may already exist: ' || SQLERRM);
      END;
      
      -- Create triggers
      BEGIN
        EXECUTE IMMEDIATE '
        CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_ID
            BEFORE INSERT ON NC_LOCKS
            FOR EACH ROW
        BEGIN
            IF :NEW.LOCK_ID IS NULL THEN
                SELECT SEQ_NC_LOCKS_ID.NEXTVAL INTO :NEW.LOCK_ID FROM DUAL;
            END IF;
        END';
        dbms_output.put_line('TRG_NC_LOCKS_ID trigger created successfully');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error creating TRG_NC_LOCKS_ID: ' || SQLERRM);
      END;
      
      BEGIN
        EXECUTE IMMEDIATE '
        CREATE OR REPLACE TRIGGER TRG_NC_LOCKS_EXPIRES
            BEFORE INSERT OR UPDATE ON NC_LOCKS
            FOR EACH ROW
        BEGIN
            IF :NEW.LOCK_TYPE = ''EDIT'' THEN
                :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL ''30'' MINUTE;
            ELSIF :NEW.LOCK_TYPE = ''VIEW'' THEN
                :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL ''15'' MINUTE;
            ELSIF :NEW.LOCK_TYPE = ''ADMIN'' THEN
                :NEW.EXPIRES_AT := :NEW.LOCK_TIMESTAMP + INTERVAL ''60'' MINUTE;
            END IF;
        END';
        dbms_output.put_line('TRG_NC_LOCKS_EXPIRES trigger created successfully');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error creating TRG_NC_LOCKS_EXPIRES: ' || SQLERRM);
      END;
      
      -- Create cleanup procedures
      EXECUTE IMMEDIATE '
      CREATE OR REPLACE PROCEDURE SP_CLEANUP_EXPIRED_LOCKS
      AS
      BEGIN
          UPDATE NC_LOCKS 
          SET STATUS = ''EXPIRED''
          WHERE STATUS = ''ACTIVE'' 
            AND EXPIRES_AT < SYSDATE;
            
          DELETE FROM NC_LOCKS 
          WHERE STATUS = ''EXPIRED'' 
            AND EXPIRES_AT < SYSDATE - INTERVAL ''24'' HOUR;
            
          COMMIT;
      END';
      dbms_output.put_line('SP_CLEANUP_EXPIRED_LOCKS procedure created successfully');
      
      -- Create scheduler job for cleanup
      BEGIN
        DBMS_SCHEDULER.CREATE_JOB (
            job_name        => 'JOB_NC_LOCKS_CLEANUP',
            job_type        => 'PLSQL_BLOCK',
            job_action      => 'BEGIN SP_CLEANUP_EXPIRED_LOCKS; END;',
            start_date      => SYSTIMESTAMP,
            repeat_interval => 'FREQ=MINUTELY;INTERVAL=5',
            enabled         => TRUE,
            comments        => 'Cleanup expired NC locks every 5 minutes'
        );
        dbms_output.put_line('JOB_NC_LOCKS_CLEANUP job created successfully');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Scheduler job creation failed (may already exist): ' || SQLERRM);
      END;
      
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  dbms_output.put_line(concat('completed ', filename));
	  
    End;
  End If;
END;
/

exit;