/*
   Quality Database Modification SQL Script - Oracle Version
   Copyright (C) TIP Technologies, Inc. 1989-2025
    Agent: Database Schema Enhancement Agent
       date: 07/30/2025
   versions: WEB
      issue: 2224393
       desc: Enhance G_LOCK_FILE table for Redis pub/sub integration and add optimistic locking support
 New Fields: REDIS_CHANNEL, REDIS_MESSAGE_ID, LOCK_VERSION, EXPIRES_AT for G_LOCK_FILE
             VERSION_NUMBER for NONCONFORM table (optimistic locking)
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists_exception EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists_exception, -01430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'redis_enh';
  res := update_begin_step(filename, '11.0.0.1');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --          Enhance G_LOCK_FILE table for Redis pub/sub integration
      -- ----------------------------------------------------------------------
      
      -- Add REDIS_CHANNEL column for pub/sub channel identification
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD REDIS_CHANNEL VARCHAR2(100)';
        dbms_output.put_line('Added REDIS_CHANNEL column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('REDIS_CHANNEL column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add REDIS_MESSAGE_ID column for tracking Redis messages
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD REDIS_MESSAGE_ID VARCHAR2(100)';
        dbms_output.put_line('Added REDIS_MESSAGE_ID column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('REDIS_MESSAGE_ID column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add LOCK_VERSION column for optimistic locking
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD LOCK_VERSION NUMBER(10,0) DEFAULT 1 NOT NULL';
        dbms_output.put_line('Added LOCK_VERSION column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('LOCK_VERSION column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add EXPIRES_AT column for lock expiration
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD EXPIRES_AT TIMESTAMP';
        dbms_output.put_line('Added EXPIRES_AT column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('EXPIRES_AT column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add LOCK_TYPE column to distinguish between local and distributed locks
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD LOCK_TYPE VARCHAR2(20) DEFAULT ''LOCAL'' NOT NULL';
        dbms_output.put_line('Added LOCK_TYPE column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('LOCK_TYPE column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add SERVER_INSTANCE column to track which server instance created the lock
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD SERVER_INSTANCE VARCHAR2(50)';
        dbms_output.put_line('Added SERVER_INSTANCE column to G_LOCK_FILE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('SERVER_INSTANCE column already exists in G_LOCK_FILE');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- ----------------------------------------------------------------------
      --          Add optimistic locking support to NONCONFORM table
      -- ----------------------------------------------------------------------
      
      -- Add VERSION_NUMBER column for optimistic locking
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM ADD VERSION_NUMBER NUMBER(10,0) DEFAULT 1 NOT NULL';
        dbms_output.put_line('Added VERSION_NUMBER column to NONCONFORM');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('VERSION_NUMBER column already exists in NONCONFORM');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add LAST_MODIFIED_BY column to track who made the last change
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM ADD LAST_MODIFIED_BY VARCHAR2(8)';
        dbms_output.put_line('Added LAST_MODIFIED_BY column to NONCONFORM');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('LAST_MODIFIED_BY column already exists in NONCONFORM');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Add LAST_MODIFIED_DATE column for tracking modification timestamp
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM ADD LAST_MODIFIED_DATE TIMESTAMP DEFAULT CURRENT_TIMESTAMP';
        dbms_output.put_line('Added LAST_MODIFIED_DATE column to NONCONFORM');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 THEN
            dbms_output.put_line('LAST_MODIFIED_DATE column already exists in NONCONFORM');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- ----------------------------------------------------------------------
      --          Create performance indexes for lock queries
      -- ----------------------------------------------------------------------
      
      -- Index for Redis channel queries
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_G_LOCK_FILE_REDIS_CHANNEL ON G_LOCK_FILE (REDIS_CHANNEL)';
        dbms_output.put_line('Created index IDX_G_LOCK_FILE_REDIS_CHANNEL');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -955 THEN
            dbms_output.put_line('Index IDX_G_LOCK_FILE_REDIS_CHANNEL already exists');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Index for lock expiration queries
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_G_LOCK_FILE_EXPIRES_AT ON G_LOCK_FILE (EXPIRES_AT)';
        dbms_output.put_line('Created index IDX_G_LOCK_FILE_EXPIRES_AT');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -955 THEN
            dbms_output.put_line('Index IDX_G_LOCK_FILE_EXPIRES_AT already exists');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Composite index for active lock queries
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_G_LOCK_FILE_ACTIVE_LOCKS ON G_LOCK_FILE (RECORD_LOCKED, BUSINESS_UNIT, LOCK_SN)';
        dbms_output.put_line('Created index IDX_G_LOCK_FILE_ACTIVE_LOCKS');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -955 THEN
            dbms_output.put_line('Index IDX_G_LOCK_FILE_ACTIVE_LOCKS already exists');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Index for server instance queries
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_G_LOCK_FILE_SERVER_INSTANCE ON G_LOCK_FILE (SERVER_INSTANCE, LOCK_TYPE)';
        dbms_output.put_line('Created index IDX_G_LOCK_FILE_SERVER_INSTANCE');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -955 THEN
            dbms_output.put_line('Index IDX_G_LOCK_FILE_SERVER_INSTANCE already exists');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- Index for NONCONFORM optimistic locking
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NONCONFORM_VERSION ON NONCONFORM (NCSN, VERSION_NUMBER)';
        dbms_output.put_line('Created index IDX_NONCONFORM_VERSION');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -955 THEN
            dbms_output.put_line('Index IDX_NONCONFORM_VERSION already exists');
          ELSE
            RAISE;
          END IF;
      END;
      
      -- ----------------------------------------------------------------------
      --          Create or update triggers for new fields
      -- ----------------------------------------------------------------------
      
      -- Update G_LOCK_FILE trigger to handle new fields
      BEGIN 
        Execute Immediate
        'CREATE OR REPLACE TRIGGER G_LOCK_FILE_TRG
        BEFORE INSERT OR UPDATE ON G_LOCK_FILE
        FOR EACH ROW 
        BEGIN
          -- Set PK if null or less than 1 on INSERT
          IF INSERTING AND ((:NEW.G_LOCK_FILE_PK IS NULL) OR (:NEW.G_LOCK_FILE_PK < 1)) THEN
            :NEW.G_LOCK_FILE_PK := G_LOCK_FILE_SEQ.NEXTVAL;
          END IF;
          
          -- Increment version on UPDATE
          IF UPDATING THEN
            :NEW.LOCK_VERSION := NVL(:OLD.LOCK_VERSION, 0) + 1;
          END IF;
          
          -- Set default Redis channel if not provided and LOCK_TYPE is DISTRIBUTED
          IF :NEW.LOCK_TYPE = ''DISTRIBUTED'' AND :NEW.REDIS_CHANNEL IS NULL THEN
            :NEW.REDIS_CHANNEL := ''lock_record'';
          END IF;
        END;';
        dbms_output.put_line('Updated G_LOCK_FILE_TRG trigger');
      EXCEPTION
        WHEN editionable_error THEN NULL;
      END;  
      
      -- Create trigger for NONCONFORM optimistic locking
      BEGIN 
        Execute Immediate
        'CREATE OR REPLACE TRIGGER NONCONFORM_VERSION_TRG
        BEFORE UPDATE ON NONCONFORM
        FOR EACH ROW 
        BEGIN
          -- Increment version on UPDATE
          :NEW.VERSION_NUMBER := NVL(:OLD.VERSION_NUMBER, 0) + 1;
          :NEW.LAST_MODIFIED_DATE := CURRENT_TIMESTAMP;
        END;';
        dbms_output.put_line('Created NONCONFORM_VERSION_TRG trigger');
      EXCEPTION
        WHEN editionable_error THEN NULL;
      END;
      
      -- ----------------------------------------------------------------------
      --          Update existing data with default values
      -- ----------------------------------------------------------------------
      
      -- Set default LOCK_VERSION for existing records
      BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_LOCK_FILE SET LOCK_VERSION = 1 WHERE LOCK_VERSION IS NULL';
        dbms_output.put_line('Updated existing G_LOCK_FILE records with default LOCK_VERSION');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error updating G_LOCK_FILE LOCK_VERSION: ' || SQLERRM);
      END;
      
      -- Set default VERSION_NUMBER for existing NONCONFORM records
      BEGIN
        EXECUTE IMMEDIATE 'UPDATE NONCONFORM SET VERSION_NUMBER = 1 WHERE VERSION_NUMBER IS NULL';
        dbms_output.put_line('Updated existing NONCONFORM records with default VERSION_NUMBER');
      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error updating NONCONFORM VERSION_NUMBER: ' || SQLERRM);
      END;
      
      COMMIT;
      dbms_output.put_line('Redis pub/sub and optimistic locking enhancements completed successfully');
      
    End;
  End if;
END;
/