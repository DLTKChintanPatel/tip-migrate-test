SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Creating NC_LOCK_AUDIT_TRAIL table');
end;
/

-- Drop table if exists (for clean reinstall)
DECLARE
    table_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists
    FROM user_tables 
    WHERE table_name = 'NC_LOCK_AUDIT_TRAIL';
    
    IF table_exists > 0 THEN
        EXECUTE IMMEDIATE 'DROP TABLE NC_LOCK_AUDIT_TRAIL CASCADE CONSTRAINTS';
        dbms_output.put_line('Dropped existing NC_LOCK_AUDIT_TRAIL table');
    END IF;
END;
/

-- Create audit trail table for lock history and monitoring
CREATE TABLE NC_LOCK_AUDIT_TRAIL (
    AUDIT_ID                NUMBER(19) PRIMARY KEY,
    LOCK_ID                 NUMBER(19),             -- References NC_RECORD_LOCKS.LOCK_ID
    RECORD_TYPE             VARCHAR2(10) NOT NULL,
    RECORD_KEY              VARCHAR2(50) NOT NULL,
    ACTION_TYPE             VARCHAR2(30) NOT NULL,  -- 'ACQUIRE', 'EXTEND', 'RELEASE', 'EXPIRE', 'CONFLICT', 'HEARTBEAT'
    ACTION_STATUS           VARCHAR2(20) NOT NULL,  -- 'SUCCESS', 'FAILED', 'WARNING'
    LOCK_TYPE               VARCHAR2(20),
    SESSION_ID              VARCHAR2(100),
    USER_ID                 VARCHAR2(50) NOT NULL,
    CLIENT_IP               VARCHAR2(45),
    USER_AGENT              VARCHAR2(500),
    LOCK_TOKEN              VARCHAR2(100),
    PREVIOUS_LOCK_ID        NUMBER(19),             -- For conflict tracking
    PREVIOUS_USER_ID        VARCHAR2(50),
    CONFLICT_REASON         VARCHAR2(200),
    ACTION_DETAILS          CLOB,                   -- JSON data with detailed information
    SERVER_NODE             VARCHAR2(50),
    ERROR_MESSAGE           VARCHAR2(1000),
    PROCESSING_TIME_MS      NUMBER(10),             -- Time taken to process the action
    CREATED_DATE            DATE DEFAULT SYSDATE NOT NULL,
    CREATED_BY              VARCHAR2(50) DEFAULT USER NOT NULL
);

-- Add comments
COMMENT ON TABLE NC_LOCK_AUDIT_TRAIL IS 'Audit trail for all lock-related activities and conflicts';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.AUDIT_ID IS 'Primary key - unique audit record identifier';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.LOCK_ID IS 'Lock ID this audit record relates to';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.ACTION_TYPE IS 'Type of action performed on the lock';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.ACTION_STATUS IS 'Whether the action succeeded or failed';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.PREVIOUS_LOCK_ID IS 'Previous lock ID in case of conflicts or takeovers';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.CONFLICT_REASON IS 'Reason for lock conflicts';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.ACTION_DETAILS IS 'JSON data with detailed action information';
COMMENT ON COLUMN NC_LOCK_AUDIT_TRAIL.PROCESSING_TIME_MS IS 'Time taken to process the lock action in milliseconds';

-- Create sequence
CREATE SEQUENCE SEQ_NC_LOCK_AUDIT_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOMAXVALUE;

-- Create indexes for performance and reporting
CREATE INDEX IX_NC_LOCK_AUDIT_LOCK_ID ON NC_LOCK_AUDIT_TRAIL (LOCK_ID);
CREATE INDEX IX_NC_LOCK_AUDIT_RECORD ON NC_LOCK_AUDIT_TRAIL (RECORD_TYPE, RECORD_KEY);
CREATE INDEX IX_NC_LOCK_AUDIT_USER ON NC_LOCK_AUDIT_TRAIL (USER_ID, CREATED_DATE);
CREATE INDEX IX_NC_LOCK_AUDIT_ACTION ON NC_LOCK_AUDIT_TRAIL (ACTION_TYPE, ACTION_STATUS, CREATED_DATE);
CREATE INDEX IX_NC_LOCK_AUDIT_SESSION ON NC_LOCK_AUDIT_TRAIL (SESSION_ID, CREATED_DATE);
CREATE INDEX IX_NC_LOCK_AUDIT_DATE ON NC_LOCK_AUDIT_TRAIL (CREATED_DATE);
CREATE INDEX IX_NC_LOCK_AUDIT_CONFLICTS ON NC_LOCK_AUDIT_TRAIL (ACTION_TYPE, ACTION_STATUS) 
    WHERE ACTION_TYPE = 'CONFLICT';

-- Add constraints
ALTER TABLE NC_LOCK_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_AUDIT_ACTION_TYPE 
    CHECK (ACTION_TYPE IN ('ACQUIRE', 'EXTEND', 'RELEASE', 'EXPIRE', 'CONFLICT', 'HEARTBEAT', 'FORCE_RELEASE', 'CLEANUP'));
    
ALTER TABLE NC_LOCK_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_AUDIT_STATUS 
    CHECK (ACTION_STATUS IN ('SUCCESS', 'FAILED', 'WARNING'));

-- Add foreign key constraint to NC_RECORD_LOCKS (optional, allows for orphaned audit records)
-- ALTER TABLE NC_LOCK_AUDIT_TRAIL ADD CONSTRAINT FK_NC_AUDIT_LOCK_ID 
--     FOREIGN KEY (LOCK_ID) REFERENCES NC_RECORD_LOCKS (LOCK_ID) ON DELETE SET NULL;

dbms_output.put_line('NC_LOCK_AUDIT_TRAIL table created successfully');

/

-- Create version change audit table
begin
  dbms_output.put_line('Creating NC_VERSION_AUDIT_TRAIL table');
end;
/

DECLARE
    table_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists
    FROM user_tables 
    WHERE table_name = 'NC_VERSION_AUDIT_TRAIL';
    
    IF table_exists > 0 THEN
        EXECUTE IMMEDIATE 'DROP TABLE NC_VERSION_AUDIT_TRAIL CASCADE CONSTRAINTS';
        dbms_output.put_line('Dropped existing NC_VERSION_AUDIT_TRAIL table');
    END IF;
END;
/

-- Create version audit trail for tracking optimistic locking version changes
CREATE TABLE NC_VERSION_AUDIT_TRAIL (
    VERSION_AUDIT_ID        NUMBER(19) PRIMARY KEY,
    RECORD_TYPE             VARCHAR2(10) NOT NULL,
    RECORD_KEY              VARCHAR2(50) NOT NULL,
    OLD_VERSION             NUMBER(19),
    NEW_VERSION             NUMBER(19) NOT NULL,
    CHANGE_TYPE             VARCHAR2(30) NOT NULL,  -- 'UPDATE', 'INSERT', 'DELETE', 'CONFLICT_RESOLVED'
    USER_ID                 VARCHAR2(50) NOT NULL,
    SESSION_ID              VARCHAR2(100),
    LOCK_TOKEN              VARCHAR2(100),
    TRANSACTION_ID          VARCHAR2(100),
    CHANGED_FIELDS          CLOB,                   -- JSON array of changed field names
    FIELD_CHANGES           CLOB,                   -- JSON object with old/new values
    CONFLICT_DETECTED       CHAR(1) DEFAULT 'N',   -- 'Y' if version conflict was detected
    CONFLICT_RESOLUTION     VARCHAR2(100),          -- How the conflict was resolved
    CLIENT_IP               VARCHAR2(45),
    USER_AGENT              VARCHAR2(500),
    SERVER_NODE             VARCHAR2(50),
    CREATED_DATE            DATE DEFAULT SYSDATE NOT NULL,
    CREATED_BY              VARCHAR2(50) DEFAULT USER NOT NULL
);

-- Add comments
COMMENT ON TABLE NC_VERSION_AUDIT_TRAIL IS 'Audit trail for version changes and optimistic locking conflicts';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.OLD_VERSION IS 'Previous version number before change';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.NEW_VERSION IS 'New version number after change';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.CHANGE_TYPE IS 'Type of change that triggered version increment';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.CHANGED_FIELDS IS 'JSON array of field names that were modified';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.FIELD_CHANGES IS 'JSON object containing old and new values for changed fields';
COMMENT ON COLUMN NC_VERSION_AUDIT_TRAIL.CONFLICT_DETECTED IS 'Whether a version conflict was detected during this change';

-- Create sequence
CREATE SEQUENCE SEQ_NC_VERSION_AUDIT_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOMAXVALUE;

-- Create indexes
CREATE INDEX IX_NC_VER_AUDIT_RECORD ON NC_VERSION_AUDIT_TRAIL (RECORD_TYPE, RECORD_KEY);
CREATE INDEX IX_NC_VER_AUDIT_USER ON NC_VERSION_AUDIT_TRAIL (USER_ID, CREATED_DATE);
CREATE INDEX IX_NC_VER_AUDIT_VERSION ON NC_VERSION_AUDIT_TRAIL (RECORD_TYPE, RECORD_KEY, NEW_VERSION);
CREATE INDEX IX_NC_VER_AUDIT_CONFLICTS ON NC_VERSION_AUDIT_TRAIL (CONFLICT_DETECTED, CREATED_DATE)
    WHERE CONFLICT_DETECTED = 'Y';
CREATE INDEX IX_NC_VER_AUDIT_SESSION ON NC_VERSION_AUDIT_TRAIL (SESSION_ID, CREATED_DATE);

-- Add constraints
ALTER TABLE NC_VERSION_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_VER_AUDIT_CHANGE_TYPE 
    CHECK (CHANGE_TYPE IN ('UPDATE', 'INSERT', 'DELETE', 'CONFLICT_RESOLVED', 'FORCE_UPDATE'));
    
ALTER TABLE NC_VERSION_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_VER_AUDIT_CONFLICT 
    CHECK (CONFLICT_DETECTED IN ('Y', 'N'));

-- Ensure new version is greater than old version for updates
ALTER TABLE NC_VERSION_AUDIT_TRAIL ADD CONSTRAINT CHK_NC_VER_AUDIT_VERSION_INCREMENT
    CHECK (OLD_VERSION IS NULL OR NEW_VERSION > OLD_VERSION OR CHANGE_TYPE IN ('INSERT', 'DELETE'));

dbms_output.put_line('NC_VERSION_AUDIT_TRAIL table created successfully');

/