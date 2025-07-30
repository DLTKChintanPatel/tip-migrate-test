/*
   Quality Database Rollback SQL Script - Oracle Version
   Copyright (C) TIP Technologies, Inc. 1989-2025
    Agent: Database Schema Enhancement Agent
       date: 07/30/2025
   versions: WEB
      issue: 2224393
       desc: Rollback Redis pub/sub integration and optimistic locking enhancements
 Rollback: Remove REDIS_CHANNEL, REDIS_MESSAGE_ID, LOCK_VERSION, EXPIRES_AT from G_LOCK_FILE
           Remove VERSION_NUMBER, LAST_MODIFIED_BY, LAST_MODIFIED_DATE from NONCONFORM
*/

set serveroutput on;

DECLARE 
  filename varchar(15);
  res NUMBER;
  column_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_does_not_exist, -00904);
  index_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_does_not_exist, -00942);
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -04080);
BEGIN
  filename := 'rollback_redis';
  dbms_output.put_line(concat('execute ', filename));
  
  -- ----------------------------------------------------------------------
  --          ROLLBACK: Remove performance indexes
  -- ----------------------------------------------------------------------
  
  -- Drop Redis channel index
  BEGIN
    EXECUTE IMMEDIATE 'DROP INDEX IDX_G_LOCK_FILE_REDIS_CHANNEL';
    dbms_output.put_line('Dropped index IDX_G_LOCK_FILE_REDIS_CHANNEL');
  EXCEPTION
    WHEN index_does_not_exist THEN
      dbms_output.put_line('Index IDX_G_LOCK_FILE_REDIS_CHANNEL does not exist');
  END;
  
  -- Drop expiration index
  BEGIN
    EXECUTE IMMEDIATE 'DROP INDEX IDX_G_LOCK_FILE_EXPIRES_AT';
    dbms_output.put_line('Dropped index IDX_G_LOCK_FILE_EXPIRES_AT');
  EXCEPTION
    WHEN index_does_not_exist THEN
      dbms_output.put_line('Index IDX_G_LOCK_FILE_EXPIRES_AT does not exist');
  END;
  
  -- Drop active locks index
  BEGIN
    EXECUTE IMMEDIATE 'DROP INDEX IDX_G_LOCK_FILE_ACTIVE_LOCKS';
    dbms_output.put_line('Dropped index IDX_G_LOCK_FILE_ACTIVE_LOCKS');
  EXCEPTION
    WHEN index_does_not_exist THEN
      dbms_output.put_line('Index IDX_G_LOCK_FILE_ACTIVE_LOCKS does not exist');
  END;
  
  -- Drop server instance index
  BEGIN
    EXECUTE IMMEDIATE 'DROP INDEX IDX_G_LOCK_FILE_SERVER_INSTANCE';
    dbms_output.put_line('Dropped index IDX_G_LOCK_FILE_SERVER_INSTANCE');
  EXCEPTION
    WHEN index_does_not_exist THEN
      dbms_output.put_line('Index IDX_G_LOCK_FILE_SERVER_INSTANCE does not exist');
  END;
  
  -- Drop NONCONFORM version index
  BEGIN
    EXECUTE IMMEDIATE 'DROP INDEX IDX_NONCONFORM_VERSION';
    dbms_output.put_line('Dropped index IDX_NONCONFORM_VERSION');
  EXCEPTION
    WHEN index_does_not_exist THEN
      dbms_output.put_line('Index IDX_NONCONFORM_VERSION does not exist');
  END;
  
  -- ----------------------------------------------------------------------
  --          ROLLBACK: Remove triggers
  -- ----------------------------------------------------------------------
  
  -- Remove NONCONFORM version trigger
  BEGIN
    EXECUTE IMMEDIATE 'DROP TRIGGER NONCONFORM_VERSION_TRG';
    dbms_output.put_line('Dropped trigger NONCONFORM_VERSION_TRG');
  EXCEPTION
    WHEN trigger_does_not_exist THEN
      dbms_output.put_line('Trigger NONCONFORM_VERSION_TRG does not exist');
  END;
  
  -- Restore original G_LOCK_FILE trigger
  BEGIN 
    Execute Immediate
    'CREATE OR REPLACE TRIGGER G_LOCK_FILE_TRG
    BEFORE INSERT ON G_LOCK_FILE
    FOR EACH ROW 
    WHEN ((NEW.G_LOCK_FILE_PK IS NULL) OR (NEW.G_LOCK_FILE_PK < 1))
    BEGIN
    :NEW.G_LOCK_FILE_PK := G_LOCK_FILE_SEQ.NEXTVAL; 
    END;';
    dbms_output.put_line('Restored original G_LOCK_FILE_TRG trigger');
  EXCEPTION
    WHEN OTHERS THEN
      dbms_output.put_line('Error restoring G_LOCK_FILE_TRG: ' || SQLERRM);
  END;  
  
  -- ----------------------------------------------------------------------
  --          ROLLBACK: Remove columns from G_LOCK_FILE table
  -- ----------------------------------------------------------------------
  
  -- Drop REDIS_CHANNEL column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN REDIS_CHANNEL';
    dbms_output.put_line('Dropped REDIS_CHANNEL column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('REDIS_CHANNEL column does not exist in G_LOCK_FILE');
  END;
  
  -- Drop REDIS_MESSAGE_ID column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN REDIS_MESSAGE_ID';
    dbms_output.put_line('Dropped REDIS_MESSAGE_ID column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('REDIS_MESSAGE_ID column does not exist in G_LOCK_FILE');
  END;
  
  -- Drop LOCK_VERSION column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN LOCK_VERSION';
    dbms_output.put_line('Dropped LOCK_VERSION column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('LOCK_VERSION column does not exist in G_LOCK_FILE');
  END;
  
  -- Drop EXPIRES_AT column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN EXPIRES_AT';
    dbms_output.put_line('Dropped EXPIRES_AT column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('EXPIRES_AT column does not exist in G_LOCK_FILE');
  END;
  
  -- Drop LOCK_TYPE column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN LOCK_TYPE';
    dbms_output.put_line('Dropped LOCK_TYPE column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('LOCK_TYPE column does not exist in G_LOCK_FILE');
  END;
  
  -- Drop SERVER_INSTANCE column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN SERVER_INSTANCE';
    dbms_output.put_line('Dropped SERVER_INSTANCE column from G_LOCK_FILE');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('SERVER_INSTANCE column does not exist in G_LOCK_FILE');
  END;
  
  -- ----------------------------------------------------------------------
  --          ROLLBACK: Remove columns from NONCONFORM table
  -- ----------------------------------------------------------------------
  
  -- Drop VERSION_NUMBER column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM DROP COLUMN VERSION_NUMBER';
    dbms_output.put_line('Dropped VERSION_NUMBER column from NONCONFORM');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('VERSION_NUMBER column does not exist in NONCONFORM');
  END;
  
  -- Drop LAST_MODIFIED_BY column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM DROP COLUMN LAST_MODIFIED_BY';
    dbms_output.put_line('Dropped LAST_MODIFIED_BY column from NONCONFORM');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('LAST_MODIFIED_BY column does not exist in NONCONFORM');
  END;
  
  -- Drop LAST_MODIFIED_DATE column
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM DROP COLUMN LAST_MODIFIED_DATE';
    dbms_output.put_line('Dropped LAST_MODIFIED_DATE column from NONCONFORM');
  EXCEPTION
    WHEN column_does_not_exist THEN
      dbms_output.put_line('LAST_MODIFIED_DATE column does not exist in NONCONFORM');
  END;
  
  COMMIT;
  dbms_output.put_line('Redis pub/sub and optimistic locking rollback completed successfully');
  
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    dbms_output.put_line('Rollback failed with error: ' || SQLERRM);
    RAISE;
END;
/