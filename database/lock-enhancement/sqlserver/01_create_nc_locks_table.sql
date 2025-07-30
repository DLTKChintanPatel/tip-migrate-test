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
    LOCK_ID             INT IDENTITY(1,1)   NOT NULL,
    NC_ID               INT                 NOT NULL,
    USER_ID             VARCHAR(50)         NOT NULL,
    SESSION_ID          VARCHAR(100)        NOT NULL,
    LOCK_TIMESTAMP      DATETIME2           NOT NULL DEFAULT GETUTCDATE(),
    LAST_ACTIVITY       DATETIME2           NOT NULL DEFAULT GETUTCDATE(),
    LOCK_TYPE           VARCHAR(20)         NOT NULL DEFAULT 'EDIT',
    
    CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID),
    CONSTRAINT UK_NC_LOCKS_NC_ID UNIQUE (NC_ID),
    CONSTRAINT CK_NC_LOCKS_TYPE CHECK (LOCK_TYPE IN ('EDIT', 'VIEW', 'EXCLUSIVE'))
);

-- Add extended properties for documentation (SQL Server equivalent of Oracle comments)
EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Distributed record locking table to prevent concurrent user overwrites in NC system',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Unique identifier for the lock record',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'LOCK_ID';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Foreign key reference to NONCONFORM.NCSN - the NC record being locked',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'NC_ID';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'User ID who holds the lock',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'USER_ID';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Session ID to identify specific user session',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'SESSION_ID';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'When the lock was initially acquired',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'LOCK_TIMESTAMP';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Last activity timestamp - used for timeout detection',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'LAST_ACTIVITY';

EXEC sys.sp_addextendedproperty 
    @name = N'MS_Description', 
    @value = N'Type of lock: EDIT (exclusive write), VIEW (read-only), EXCLUSIVE (full lock)',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'NC_LOCKS',
    @level2type = N'COLUMN', @level2name = N'LOCK_TYPE';