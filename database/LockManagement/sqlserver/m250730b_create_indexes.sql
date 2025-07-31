/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create indexes for NC record locking system performance optimization
 New Objects: Indexes for fast lookups and performance
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730b'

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
	--			Create Indexes for Performance
	-- ----------------------------------------------------------------------

    -- Index on NC_RECORD_LOCKS for session-based lookups
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_RECORD_LOCKS') AND name = 'IDX_NC_LOCKS_SESSION')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_SESSION 
        ON NC_RECORD_LOCKS (SESSION_ID, LOCK_STATUS)
        INCLUDE (NCSN, LOCK_TYPE, USER_ID, EXPIRY_TIME);
        PRINT 'Created IDX_NC_LOCKS_SESSION index';
    END
    ELSE
        PRINT 'IDX_NC_LOCKS_SESSION index already exists';

    -- Index on NC_RECORD_LOCKS for user-based lookups
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_RECORD_LOCKS') AND name = 'IDX_NC_LOCKS_USER')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_USER 
        ON NC_RECORD_LOCKS (USER_ID, LOCK_STATUS)
        INCLUDE (NCSN, LOCK_TYPE, SESSION_ID, EXPIRY_TIME);
        PRINT 'Created IDX_NC_LOCKS_USER index';
    END
    ELSE
        PRINT 'IDX_NC_LOCKS_USER index already exists';

    -- Index on NC_RECORD_LOCKS for expiry-based cleanup
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_RECORD_LOCKS') AND name = 'IDX_NC_LOCKS_EXPIRY')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_EXPIRY 
        ON NC_RECORD_LOCKS (EXPIRY_TIME, LOCK_STATUS)
        INCLUDE (LOCK_ID, NCSN, SESSION_ID, USER_ID);
        PRINT 'Created IDX_NC_LOCKS_EXPIRY index';
    END
    ELSE
        PRINT 'IDX_NC_LOCKS_EXPIRY index already exists';

    -- Index on NC_RECORD_VERSIONS for NCSN-based version lookups
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_RECORD_VERSIONS') AND name = 'IDX_NC_VERSIONS_NCSN')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_VERSIONS_NCSN 
        ON NC_RECORD_VERSIONS (NCSN, IS_CURRENT)
        INCLUDE (VERSION_NUMBER, MODIFICATION_TIMESTAMP, MODIFIED_BY);
        PRINT 'Created IDX_NC_VERSIONS_NCSN index';
    END
    ELSE
        PRINT 'IDX_NC_VERSIONS_NCSN index already exists';

    -- Index on NC_RECORD_VERSIONS for timestamp-based queries
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_RECORD_VERSIONS') AND name = 'IDX_NC_VERSIONS_TIMESTAMP')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_VERSIONS_TIMESTAMP 
        ON NC_RECORD_VERSIONS (MODIFICATION_TIMESTAMP)
        INCLUDE (NCSN, VERSION_NUMBER, MODIFIED_BY);
        PRINT 'Created IDX_NC_VERSIONS_TIMESTAMP index';
    END
    ELSE
        PRINT 'IDX_NC_VERSIONS_TIMESTAMP index already exists';

    -- Index on NC_LOCK_HISTORY for NCSN-based history queries
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_LOCK_HISTORY') AND name = 'IDX_NC_HISTORY_NCSN')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_HISTORY_NCSN 
        ON NC_LOCK_HISTORY (NCSN, ACTION_TIMESTAMP)
        INCLUDE (LOCK_TYPE, ACTION_TYPE, USER_ID, SUCCESS_FLAG);
        PRINT 'Created IDX_NC_HISTORY_NCSN index';
    END
    ELSE
        PRINT 'IDX_NC_HISTORY_NCSN index already exists';

    -- Index on NC_LOCK_HISTORY for session-based history queries
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_LOCK_HISTORY') AND name = 'IDX_NC_HISTORY_SESSION')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_HISTORY_SESSION 
        ON NC_LOCK_HISTORY (SESSION_ID, ACTION_TIMESTAMP)
        INCLUDE (NCSN, LOCK_TYPE, ACTION_TYPE, SUCCESS_FLAG);
        PRINT 'Created IDX_NC_HISTORY_SESSION index';
    END
    ELSE
        PRINT 'IDX_NC_HISTORY_SESSION index already exists';

    -- Index on NC_LOCK_HISTORY for user-based history queries
    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE object_id = OBJECT_ID('NC_LOCK_HISTORY') AND name = 'IDX_NC_HISTORY_USER')
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_HISTORY_USER 
        ON NC_LOCK_HISTORY (USER_ID, ACTION_TIMESTAMP)
        INCLUDE (NCSN, LOCK_TYPE, ACTION_TYPE, SUCCESS_FLAG);
        PRINT 'Created IDX_NC_HISTORY_USER index';
    END
    ELSE
        PRINT 'IDX_NC_HISTORY_USER index already exists';

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730b'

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