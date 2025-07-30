/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create NC_LOCKS table for distributed record locking to prevent concurrent user overwrites
*/

-- Create NC_LOCKS table for tracking record locks
-- This table supports distributed locking across multiple WebSocket servers
-- to prevent concurrent users from overwriting each other's changes

CREATE TABLE NC_LOCKS (
    LOCK_ID             NUMBER(10)          NOT NULL,
    NC_ID               NUMBER(10)          NOT NULL,
    USER_ID             VARCHAR2(50)        NOT NULL,
    SESSION_ID          VARCHAR2(100)       NOT NULL,
    LOCK_TIMESTAMP      DATE                NOT NULL,
    LAST_ACTIVITY       DATE                NOT NULL,
    LOCK_TYPE           VARCHAR2(20)        NOT NULL,
    CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID),
    CONSTRAINT UK_NC_LOCKS_NC_ID UNIQUE (NC_ID),
    CONSTRAINT CK_NC_LOCKS_TYPE CHECK (LOCK_TYPE IN ('EDIT', 'VIEW', 'EXCLUSIVE'))
);

-- Add comments for documentation
COMMENT ON TABLE NC_LOCKS IS 'Distributed record locking table to prevent concurrent user overwrites in NC system';
COMMENT ON COLUMN NC_LOCKS.LOCK_ID IS 'Unique identifier for the lock record';
COMMENT ON COLUMN NC_LOCKS.NC_ID IS 'Foreign key reference to NONCONFORM.NCSN - the NC record being locked';
COMMENT ON COLUMN NC_LOCKS.USER_ID IS 'User ID who holds the lock';
COMMENT ON COLUMN NC_LOCKS.SESSION_ID IS 'Session ID to identify specific user session';
COMMENT ON COLUMN NC_LOCKS.LOCK_TIMESTAMP IS 'When the lock was initially acquired';
COMMENT ON COLUMN NC_LOCKS.LAST_ACTIVITY IS 'Last activity timestamp - used for timeout detection';
COMMENT ON COLUMN NC_LOCKS.LOCK_TYPE IS 'Type of lock: EDIT (exclusive write), VIEW (read-only), EXCLUSIVE (full lock)';

-- Create sequence for LOCK_ID generation
CREATE SEQUENCE SEQ_NC_LOCKS_ID
    START WITH 1
    INCREMENT BY 1
    NOCACHE
    NOMAXVALUE;

-- Grant necessary permissions (following existing patterns)
-- These will be handled by the standard permission scripts