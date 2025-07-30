SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Creating NC_RECORD_LOCKS table');
end;
/

-- Drop table if exists (for clean reinstall)
DECLARE
    table_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists
    FROM user_tables 
    WHERE table_name = 'NC_RECORD_LOCKS';
    
    IF table_exists > 0 THEN
        EXECUTE IMMEDIATE 'DROP TABLE NC_RECORD_LOCKS CASCADE CONSTRAINTS';
        dbms_output.put_line('Dropped existing NC_RECORD_LOCKS table');
    END IF;
END;
/

-- Create NC_RECORD_LOCKS table for managing record-level locks
CREATE TABLE NC_RECORD_LOCKS (
    LOCK_ID                 NUMBER(19) PRIMARY KEY,
    RECORD_TYPE             VARCHAR2(10) NOT NULL,  -- 'NC', 'CA', 'CH', etc.
    RECORD_KEY              VARCHAR2(50) NOT NULL,  -- NCSN, etc.
    LOCK_TYPE               VARCHAR2(20) NOT NULL,  -- 'EDIT', 'VIEW', 'EXCLUSIVE'
    LOCK_STATUS             VARCHAR2(20) DEFAULT 'ACTIVE' NOT NULL, -- 'ACTIVE', 'EXPIRED', 'RELEASED'
    SESSION_ID              VARCHAR2(100) NOT NULL, -- Unique session identifier
    USER_ID                 VARCHAR2(50) NOT NULL,  -- Username who holds the lock
    CLIENT_IP               VARCHAR2(45),           -- Client IP address
    USER_AGENT              VARCHAR2(500),          -- Browser/client info
    LOCK_TOKEN              VARCHAR2(100) NOT NULL, -- Unique token for lock validation
    ACQUIRED_DATE           DATE DEFAULT SYSDATE NOT NULL,
    LAST_HEARTBEAT          DATE DEFAULT SYSDATE NOT NULL,
    EXPIRES_DATE            DATE NOT NULL,
    RELEASED_DATE           DATE,
    RELEASED_BY             VARCHAR2(50),
    RELEASE_REASON          VARCHAR2(100),          -- 'MANUAL', 'TIMEOUT', 'SYSTEM', 'CONFLICT'
    LOCK_DATA               CLOB,                   -- JSON data for lock context
    SERVER_NODE             VARCHAR2(50),           -- Server node identifier for multi-node setups
    CREATED_BY              VARCHAR2(50) DEFAULT USER NOT NULL,
    CREATED_DATE            DATE DEFAULT SYSDATE NOT NULL,
    MODIFIED_BY             VARCHAR2(50) DEFAULT USER NOT NULL,
    MODIFIED_DATE           DATE DEFAULT SYSDATE NOT NULL
);

-- Add comments to table and columns
COMMENT ON TABLE NC_RECORD_LOCKS IS 'Manages record-level locks to prevent concurrent editing conflicts';
COMMENT ON COLUMN NC_RECORD_LOCKS.LOCK_ID IS 'Primary key - unique lock identifier';
COMMENT ON COLUMN NC_RECORD_LOCKS.RECORD_TYPE IS 'Type of record being locked (NC, CA, CH, etc.)';
COMMENT ON COLUMN NC_RECORD_LOCKS.RECORD_KEY IS 'Primary key of the locked record (NCSN, etc.)';
COMMENT ON COLUMN NC_RECORD_LOCKS.LOCK_TYPE IS 'Type of lock: EDIT (exclusive), VIEW (shared), EXCLUSIVE (blocks all)';
COMMENT ON COLUMN NC_RECORD_LOCKS.LOCK_STATUS IS 'Current status of the lock';
COMMENT ON COLUMN NC_RECORD_LOCKS.SESSION_ID IS 'Unique session identifier from the application';
COMMENT ON COLUMN NC_RECORD_LOCKS.USER_ID IS 'Username of the user holding the lock';
COMMENT ON COLUMN NC_RECORD_LOCKS.LOCK_TOKEN IS 'Unique token used to validate lock ownership';
COMMENT ON COLUMN NC_RECORD_LOCKS.ACQUIRED_DATE IS 'When the lock was first acquired';
COMMENT ON COLUMN NC_RECORD_LOCKS.LAST_HEARTBEAT IS 'Last heartbeat received from the client';
COMMENT ON COLUMN NC_RECORD_LOCKS.EXPIRES_DATE IS 'When the lock will expire if no heartbeat received';
COMMENT ON COLUMN NC_RECORD_LOCKS.LOCK_DATA IS 'JSON data containing lock context and metadata';
COMMENT ON COLUMN NC_RECORD_LOCKS.SERVER_NODE IS 'Server node that issued the lock (for multi-node deployments)';

-- Create sequence for LOCK_ID
CREATE SEQUENCE SEQ_NC_RECORD_LOCKS_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOMAXVALUE;

-- Create unique constraint to prevent duplicate active locks on same record
CREATE UNIQUE INDEX UK_NC_RECORD_LOCKS_ACTIVE 
ON NC_RECORD_LOCKS (RECORD_TYPE, RECORD_KEY, LOCK_STATUS, LOCK_TYPE)
WHERE LOCK_STATUS = 'ACTIVE';

-- Create indexes for performance
CREATE INDEX IX_NC_RECORD_LOCKS_SESSION ON NC_RECORD_LOCKS (SESSION_ID, LOCK_STATUS);
CREATE INDEX IX_NC_RECORD_LOCKS_USER ON NC_RECORD_LOCKS (USER_ID, LOCK_STATUS);
CREATE INDEX IX_NC_RECORD_LOCKS_EXPIRES ON NC_RECORD_LOCKS (EXPIRES_DATE, LOCK_STATUS);
CREATE INDEX IX_NC_RECORD_LOCKS_HEARTBEAT ON NC_RECORD_LOCKS (LAST_HEARTBEAT, LOCK_STATUS);
CREATE INDEX IX_NC_RECORD_LOCKS_TYPE_KEY ON NC_RECORD_LOCKS (RECORD_TYPE, RECORD_KEY);
CREATE INDEX IX_NC_RECORD_LOCKS_SERVER ON NC_RECORD_LOCKS (SERVER_NODE, LOCK_STATUS);

-- Add constraints
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_TYPE 
    CHECK (LOCK_TYPE IN ('EDIT', 'VIEW', 'EXCLUSIVE'));
    
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_STATUS 
    CHECK (LOCK_STATUS IN ('ACTIVE', 'EXPIRED', 'RELEASED'));
    
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_RECORD_TYPE 
    CHECK (RECORD_TYPE IN ('NC', 'CA', 'CH', 'IP', 'RI', 'SPC', 'AM', 'GT', 'SN', 'SR', 'DM'));

-- Ensure expires_date is after acquired_date
ALTER TABLE NC_RECORD_LOCKS ADD CONSTRAINT CHK_NC_LOCKS_DATES
    CHECK (EXPIRES_DATE > ACQUIRED_DATE);

-- Ensure released_date is set when status is RELEASED
-- This will be enforced by triggers

dbms_output.put_line('NC_RECORD_LOCKS table created successfully');

/