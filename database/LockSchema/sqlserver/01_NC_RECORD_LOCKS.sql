-- SQL Server version of NC_RECORD_LOCKS table creation
-- This script creates the main lock management table for SQL Server

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

PRINT 'Creating NC_RECORD_LOCKS table for SQL Server'
GO

-- Drop table if exists (for clean reinstall)
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[NC_RECORD_LOCKS]') AND type in (N'U'))
BEGIN
    DROP TABLE [dbo].[NC_RECORD_LOCKS]
    PRINT 'Dropped existing NC_RECORD_LOCKS table'
END
GO

-- Create NC_RECORD_LOCKS table for managing record-level locks
CREATE TABLE [dbo].[NC_RECORD_LOCKS] (
    [LOCK_ID]                 BIGINT IDENTITY(1,1) PRIMARY KEY,
    [RECORD_TYPE]             VARCHAR(10) NOT NULL,  -- 'NC', 'CA', 'CH', etc.
    [RECORD_KEY]              VARCHAR(50) NOT NULL,  -- NCSN, etc.
    [LOCK_TYPE]               VARCHAR(20) NOT NULL,  -- 'EDIT', 'VIEW', 'EXCLUSIVE'
    [LOCK_STATUS]             VARCHAR(20) NOT NULL DEFAULT 'ACTIVE', -- 'ACTIVE', 'EXPIRED', 'RELEASED'
    [SESSION_ID]              VARCHAR(100) NOT NULL, -- Unique session identifier
    [USER_ID]                 VARCHAR(50) NOT NULL,  -- Username who holds the lock
    [CLIENT_IP]               VARCHAR(45) NULL,      -- Client IP address
    [USER_AGENT]              VARCHAR(500) NULL,     -- Browser/client info
    [LOCK_TOKEN]              VARCHAR(100) NOT NULL, -- Unique token for lock validation
    [ACQUIRED_DATE]           DATETIME2 NOT NULL DEFAULT GETDATE(),
    [LAST_HEARTBEAT]          DATETIME2 NOT NULL DEFAULT GETDATE(),
    [EXPIRES_DATE]            DATETIME2 NOT NULL,
    [RELEASED_DATE]           DATETIME2 NULL,
    [RELEASED_BY]             VARCHAR(50) NULL,
    [RELEASE_REASON]          VARCHAR(100) NULL,     -- 'MANUAL', 'TIMEOUT', 'SYSTEM', 'CONFLICT'
    [LOCK_DATA]               NVARCHAR(MAX) NULL,    -- JSON data for lock context
    [SERVER_NODE]             VARCHAR(50) NULL,      -- Server node identifier for multi-node setups
    [CREATED_BY]              VARCHAR(50) NOT NULL DEFAULT SYSTEM_USER,
    [CREATED_DATE]            DATETIME2 NOT NULL DEFAULT GETDATE(),
    [MODIFIED_BY]             VARCHAR(50) NOT NULL DEFAULT SYSTEM_USER,
    [MODIFIED_DATE]           DATETIME2 NOT NULL DEFAULT GETDATE()
);
GO

-- Add table and column descriptions
EXEC sys.sp_addextendedproperty 
    @name=N'MS_Description', 
    @value=N'Manages record-level locks to prevent concurrent editing conflicts', 
    @level0type=N'SCHEMA', @level0name=N'dbo', 
    @level1type=N'TABLE', @level1name=N'NC_RECORD_LOCKS'
GO

EXEC sys.sp_addextendedproperty 
    @name=N'MS_Description', 
    @value=N'Primary key - unique lock identifier', 
    @level0type=N'SCHEMA', @level0name=N'dbo', 
    @level1type=N'TABLE', @level1name=N'NC_RECORD_LOCKS', 
    @level2type=N'COLUMN', @level2name=N'LOCK_ID'
GO

EXEC sys.sp_addextendedproperty 
    @name=N'MS_Description', 
    @value=N'Type of record being locked (NC, CA, CH, etc.)', 
    @level0type=N'SCHEMA', @level0name=N'dbo', 
    @level1type=N'TABLE', @level1name=N'NC_RECORD_LOCKS', 
    @level2type=N'COLUMN', @level2name=N'RECORD_TYPE'
GO

-- Create unique constraint to prevent duplicate active locks on same record
CREATE UNIQUE INDEX [UK_NC_RECORD_LOCKS_ACTIVE] 
ON [NC_RECORD_LOCKS] ([RECORD_TYPE], [RECORD_KEY], [LOCK_TYPE])
WHERE [LOCK_STATUS] = 'ACTIVE'
GO

-- Create indexes for performance
CREATE INDEX [IX_NC_RECORD_LOCKS_SESSION] ON [NC_RECORD_LOCKS] ([SESSION_ID], [LOCK_STATUS])
GO
CREATE INDEX [IX_NC_RECORD_LOCKS_USER] ON [NC_RECORD_LOCKS] ([USER_ID], [LOCK_STATUS])
GO
CREATE INDEX [IX_NC_RECORD_LOCKS_EXPIRES] ON [NC_RECORD_LOCKS] ([EXPIRES_DATE], [LOCK_STATUS])
GO
CREATE INDEX [IX_NC_RECORD_LOCKS_HEARTBEAT] ON [NC_RECORD_LOCKS] ([LAST_HEARTBEAT], [LOCK_STATUS])
GO
CREATE INDEX [IX_NC_RECORD_LOCKS_TYPE_KEY] ON [NC_RECORD_LOCKS] ([RECORD_TYPE], [RECORD_KEY])
GO
CREATE INDEX [IX_NC_RECORD_LOCKS_SERVER] ON [NC_RECORD_LOCKS] ([SERVER_NODE], [LOCK_STATUS])
GO

-- Add constraints
ALTER TABLE [NC_RECORD_LOCKS] ADD CONSTRAINT [CHK_NC_LOCKS_TYPE] 
    CHECK ([LOCK_TYPE] IN ('EDIT', 'VIEW', 'EXCLUSIVE'))
GO
    
ALTER TABLE [NC_RECORD_LOCKS] ADD CONSTRAINT [CHK_NC_LOCKS_STATUS] 
    CHECK ([LOCK_STATUS] IN ('ACTIVE', 'EXPIRED', 'RELEASED'))
GO
    
ALTER TABLE [NC_RECORD_LOCKS] ADD CONSTRAINT [CHK_NC_LOCKS_RECORD_TYPE] 
    CHECK ([RECORD_TYPE] IN ('NC', 'CA', 'CH', 'IP', 'RI', 'SPC', 'AM', 'GT', 'SN', 'SR', 'DM'))
GO

-- Ensure expires_date is after acquired_date
ALTER TABLE [NC_RECORD_LOCKS] ADD CONSTRAINT [CHK_NC_LOCKS_DATES]
    CHECK ([EXPIRES_DATE] > [ACQUIRED_DATE])
GO

PRINT 'NC_RECORD_LOCKS table created successfully for SQL Server'
GO