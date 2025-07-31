/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create NC record locking tables for multi-user concurrency control
 New Tables: NC_RECORD_LOCKS, NC_RECORD_VERSIONS, NC_LOCK_HISTORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '8.0.0';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Create NC Record Locks Table
	-- ----------------------------------------------------------------------
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[NC_RECORD_LOCKS]') AND type in (N'U'))
    BEGIN
        CREATE TABLE NC_RECORD_LOCKS (
            LOCK_ID BIGINT IDENTITY(1,1) NOT NULL,
            NCSN INT NOT NULL,
            LOCK_TYPE NVARCHAR(10) NOT NULL,
            LOCK_STATUS NVARCHAR(10) NOT NULL,
            SESSION_ID NVARCHAR(128) NOT NULL,
            USER_ID NVARCHAR(50) NOT NULL,
            LOCK_TIMESTAMP DATETIME2 DEFAULT GETDATE() NOT NULL,
            LAST_ACTIVITY DATETIME2 DEFAULT GETDATE() NOT NULL,
            EXPIRY_TIME DATETIME2 NOT NULL,
            CLIENT_INFO NVARCHAR(500),
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            CONSTRAINT PK_NC_RECORD_LOCKS PRIMARY KEY CLUSTERED (LOCK_ID ASC),
            CONSTRAINT UK_NC_RECORD_LOCKS_NCSN UNIQUE (NCSN),
            CONSTRAINT CK_NC_LOCK_TYPE CHECK (LOCK_TYPE IN ('READ', 'WRITE', 'EDIT')),
            CONSTRAINT CK_NC_LOCK_STATUS CHECK (LOCK_STATUS IN ('ACTIVE', 'EXPIRED', 'RELEASED'))
        );
        PRINT 'Created NC_RECORD_LOCKS table';
    END
    ELSE
        PRINT 'NC_RECORD_LOCKS table already exists';

	-- ----------------------------------------------------------------------
	--			Create NC Record Versions Table  
	-- ----------------------------------------------------------------------
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[NC_RECORD_VERSIONS]') AND type in (N'U'))
    BEGIN
        CREATE TABLE NC_RECORD_VERSIONS (
            VERSION_ID BIGINT IDENTITY(1,1) NOT NULL,
            NCSN INT NOT NULL,
            VERSION_NUMBER INT NOT NULL,
            MODIFICATION_TIMESTAMP DATETIME2 DEFAULT GETDATE() NOT NULL,
            MODIFIED_BY NVARCHAR(50) NOT NULL,
            SESSION_ID NVARCHAR(128),
            RECORD_CHECKSUM NVARCHAR(64),
            MODIFICATION_TYPE NVARCHAR(20) NOT NULL,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            IS_CURRENT NCHAR(1) DEFAULT 'Y' NOT NULL,
            CONSTRAINT PK_NC_RECORD_VERSIONS PRIMARY KEY CLUSTERED (VERSION_ID ASC),
            CONSTRAINT UK_NC_VERSIONS_NCSN_VER UNIQUE (NCSN, VERSION_NUMBER),
            CONSTRAINT CK_NC_MOD_TYPE CHECK (MODIFICATION_TYPE IN ('INSERT', 'UPDATE', 'DELETE', 'LOCK', 'UNLOCK')),
            CONSTRAINT CK_NC_IS_CURRENT CHECK (IS_CURRENT IN ('Y', 'N'))
        );
        PRINT 'Created NC_RECORD_VERSIONS table';
    END
    ELSE
        PRINT 'NC_RECORD_VERSIONS table already exists';

	-- ----------------------------------------------------------------------
	--			Create NC Lock History Table
	-- ----------------------------------------------------------------------
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[NC_LOCK_HISTORY]') AND type in (N'U'))
    BEGIN
        CREATE TABLE NC_LOCK_HISTORY (
            HISTORY_ID BIGINT IDENTITY(1,1) NOT NULL,
            NCSN INT NOT NULL,
            LOCK_TYPE NVARCHAR(10) NOT NULL,
            ACTION_TYPE NVARCHAR(20) NOT NULL,
            SESSION_ID NVARCHAR(128) NOT NULL,
            USER_ID NVARCHAR(50) NOT NULL,
            ACTION_TIMESTAMP DATETIME2 DEFAULT GETDATE() NOT NULL,
            LOCK_DURATION_MS BIGINT,
            CLIENT_INFO NVARCHAR(500),
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            SUCCESS_FLAG NCHAR(1) NOT NULL,
            ERROR_MESSAGE NVARCHAR(1000),
            CONSTRAINT PK_NC_LOCK_HISTORY PRIMARY KEY CLUSTERED (HISTORY_ID ASC),
            CONSTRAINT CK_NC_HIST_LOCK_TYPE CHECK (LOCK_TYPE IN ('read', 'WRITE', 'EDIT')),
            CONSTRAINT CK_NC_HIST_ACTION CHECK (ACTION_TYPE IN ('ACQUIRE', 'RELEASE', 'TIMEOUT', 'CONFLICT', 'UPGRADE', 'DOWNGRADE')),
            CONSTRAINT CK_NC_HIST_SUCCESS CHECK (SUCCESS_FLAG IN ('Y', 'N'))
        );
        PRINT 'Created NC_LOCK_HISTORY table';
    END
    ELSE
        PRINT 'NC_LOCK_HISTORY table already exists';

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '8.0.0';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go