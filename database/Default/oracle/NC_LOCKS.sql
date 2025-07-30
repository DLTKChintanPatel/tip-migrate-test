SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('NC_LOCKS');
end;
/

-- NC_LOCKS table for Non-Conformance record locking system
-- Purpose: Prevent concurrent user overwrites of NC records
-- Design: Database-level locking with session management for distributed WebSocket servers

CREATE TABLE NC_LOCKS (
    LOCK_ID         NUMBER(10,0)    NOT NULL,
    NC_ID           NUMBER(10,0)    NOT NULL,
    USER_ID         VARCHAR2(50)    NOT NULL,
    SESSION_ID      VARCHAR2(100)   NOT NULL,
    LOCK_TIMESTAMP  DATE            NOT NULL,
    SERVER_ID       VARCHAR2(50),
    LOCK_TYPE       VARCHAR2(10)    DEFAULT 'EDIT' NOT NULL,
    EXPIRES_AT      DATE            NOT NULL,
    CREATED_BY      VARCHAR2(50)    NOT NULL,
    CREATED_DATE    DATE            DEFAULT SYSDATE NOT NULL,
    LAST_HEARTBEAT  DATE            DEFAULT SYSDATE NOT NULL,
    STATUS          VARCHAR2(10)    DEFAULT 'ACTIVE' NOT NULL,
    
    -- Primary key constraint
    CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID),
    
    -- Unique constraint to prevent multiple locks on same NC
    CONSTRAINT UK_NC_LOCKS_NC_USER UNIQUE (NC_ID, USER_ID),
    
    -- Check constraints for data integrity
    CONSTRAINT CK_NC_LOCKS_LOCK_TYPE CHECK (LOCK_TYPE IN ('EDIT', 'VIEW', 'ADMIN')),
    CONSTRAINT CK_NC_LOCKS_STATUS CHECK (STATUS IN ('ACTIVE', 'EXPIRED', 'RELEASED')),
    
    -- Foreign key constraint to NONCONFORM table
    CONSTRAINT FK_NC_LOCKS_NONCONFORM FOREIGN KEY (NC_ID) REFERENCES NONCONFORM(NCSN)
);

-- Create sequence for LOCK_ID
CREATE SEQUENCE SEQ_NC_LOCKS_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOCYCLE;

-- Create indexes for performance optimization
CREATE INDEX IDX_NC_LOCKS_NC_ID ON NC_LOCKS(NC_ID);
CREATE INDEX IDX_NC_LOCKS_USER_ID ON NC_LOCKS(USER_ID);
CREATE INDEX IDX_NC_LOCKS_SESSION_ID ON NC_LOCKS(SESSION_ID);
CREATE INDEX IDX_NC_LOCKS_EXPIRES_AT ON NC_LOCKS(EXPIRES_AT);
CREATE INDEX IDX_NC_LOCKS_STATUS ON NC_LOCKS(STATUS);
CREATE INDEX IDX_NC_LOCKS_TIMESTAMP ON NC_LOCKS(LOCK_TIMESTAMP);
CREATE INDEX IDX_NC_LOCKS_HEARTBEAT ON NC_LOCKS(LAST_HEARTBEAT);

-- Composite index for common query patterns
CREATE INDEX IDX_NC_LOCKS_NC_STATUS ON NC_LOCKS(NC_ID, STATUS);
CREATE INDEX IDX_NC_LOCKS_USER_STATUS ON NC_LOCKS(USER_ID, STATUS);

COMMIT;
EXIT;