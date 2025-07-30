/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create NC_LOCKS table and supporting infrastructure for distributed record locking
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN

  filename := 'o250730a';
  res := update_begin_step(filename, 'Next Release');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Create NC_LOCKS table for tracking record locks
    BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE NC_LOCKS (
            LOCK_ID             NUMBER(10)          NOT NULL,
            NC_ID               NUMBER(10)          NOT NULL,
            USER_ID             VARCHAR2(50)        NOT NULL,
            SESSION_ID          VARCHAR2(100)       NOT NULL,
            LOCK_TIMESTAMP      DATE                NOT NULL,
            LAST_ACTIVITY       DATE                NOT NULL,
            LOCK_TYPE           VARCHAR2(20)        NOT NULL,
            CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID),
            CONSTRAINT UK_NC_LOCKS_NC_ID UNIQUE (NC_ID),
            CONSTRAINT CK_NC_LOCKS_TYPE CHECK (LOCK_TYPE IN (''EDIT'', ''VIEW'', ''EXCLUSIVE''))
        )';
        dbms_output.put_line('Created NC_LOCKS table');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Table already exists
                dbms_output.put_line('NC_LOCKS table already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Add table and column comments
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON TABLE NC_LOCKS IS ''Distributed record locking table to prevent concurrent user overwrites in NC system''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.LOCK_ID IS ''Unique identifier for the lock record''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.NC_ID IS ''Foreign key reference to NONCONFORM.NCSN - the NC record being locked''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.USER_ID IS ''User ID who holds the lock''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.SESSION_ID IS ''Session ID to identify specific user session''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.LOCK_TIMESTAMP IS ''When the lock was initially acquired''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.LAST_ACTIVITY IS ''Last activity timestamp - used for timeout detection''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS.LOCK_TYPE IS ''Type of lock: EDIT (exclusive write), VIEW (read-only), EXCLUSIVE (full lock)''';
        dbms_output.put_line('Added table comments');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Comments may already exist or error occurred: ' || SQLERRM);
    END;

    -- Create sequence for LOCK_ID generation
    BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE SEQ_NC_LOCKS_ID
            START WITH 1
            INCREMENT BY 1
            NOCACHE
            NOMAXVALUE';
        dbms_output.put_line('Created SEQ_NC_LOCKS_ID sequence');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Sequence already exists
                dbms_output.put_line('SEQ_NC_LOCKS_ID sequence already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Create audit table
    BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE NC_LOCKS_AUDIT (
            AUDIT_ID        NUMBER(10)      NOT NULL,
            OPERATION       VARCHAR2(20)    NOT NULL,
            NC_ID           NUMBER(10)      NOT NULL,
            USER_ID         VARCHAR2(50)    NOT NULL,
            SESSION_ID      VARCHAR2(100)   NOT NULL,
            LOCK_TYPE       VARCHAR2(20),
            OPERATION_TIME  DATE            NOT NULL,
            CONSTRAINT PK_NC_LOCKS_AUDIT PRIMARY KEY (AUDIT_ID)
        )';
        dbms_output.put_line('Created NC_LOCKS_AUDIT table');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Table already exists
                dbms_output.put_line('NC_LOCKS_AUDIT table already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Create audit sequence
    BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE SEQ_NC_LOCKS_AUDIT_ID
            START WITH 1
            INCREMENT BY 1
            NOCACHE
            NOMAXVALUE';
        dbms_output.put_line('Created SEQ_NC_LOCKS_AUDIT_ID sequence');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Sequence already exists
                dbms_output.put_line('SEQ_NC_LOCKS_AUDIT_ID sequence already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Add audit table comments
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON TABLE NC_LOCKS_AUDIT IS ''Audit trail for NC lock operations''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.AUDIT_ID IS ''Unique identifier for audit record''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.OPERATION IS ''Type of operation: ACQUIRE or RELEASE''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.NC_ID IS ''NC record that was locked/unlocked''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.USER_ID IS ''User who performed the operation''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.SESSION_ID IS ''Session ID of the operation''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.LOCK_TYPE IS ''Type of lock that was acquired/released''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NC_LOCKS_AUDIT.OPERATION_TIME IS ''When the operation occurred''';
        dbms_output.put_line('Added audit table comments');
    EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Audit comments may already exist or error occurred: ' || SQLERRM);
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