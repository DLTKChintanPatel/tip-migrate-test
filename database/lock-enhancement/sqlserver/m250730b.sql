/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create indexes for NC_LOCKS table for optimal query performance
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm250730b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = 'Next Release';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
    -- Index for fast lookup by NC_ID (most common query pattern)
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_NC_ID' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_NC_ID 
        ON NC_LOCKS (NC_ID)
        INCLUDE (USER_ID, SESSION_ID, LOCK_TYPE, LAST_ACTIVITY);
        PRINT 'Created IDX_NC_LOCKS_NC_ID index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_NC_ID index already exists';
    END

    -- Index for fast lookup by USER_ID
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_USER_ID' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_USER_ID 
        ON NC_LOCKS (USER_ID)
        INCLUDE (NC_ID, SESSION_ID, LOCK_TYPE);
        PRINT 'Created IDX_NC_LOCKS_USER_ID index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_USER_ID index already exists';
    END

    -- Index for fast lookup by SESSION_ID
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_SESSION_ID' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_SESSION_ID 
        ON NC_LOCKS (SESSION_ID)
        INCLUDE (USER_ID, NC_ID, LOCK_TYPE);
        PRINT 'Created IDX_NC_LOCKS_SESSION_ID index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_SESSION_ID index already exists';
    END

    -- Composite index for timeout cleanup queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_TIMEOUT' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_TIMEOUT 
        ON NC_LOCKS (LAST_ACTIVITY, LOCK_TYPE)
        INCLUDE (NC_ID, USER_ID, SESSION_ID);
        PRINT 'Created IDX_NC_LOCKS_TIMEOUT index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_TIMEOUT index already exists';
    END

    -- Composite index for user session queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_USER_SESSION' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_USER_SESSION 
        ON NC_LOCKS (USER_ID, SESSION_ID)
        INCLUDE (NC_ID, LOCK_TYPE, LAST_ACTIVITY);
        PRINT 'Created IDX_NC_LOCKS_USER_SESSION index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_USER_SESSION index already exists';
    END

    -- Index for lock type queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_TYPE' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_TYPE 
        ON NC_LOCKS (LOCK_TYPE, LOCK_TIMESTAMP)
        INCLUDE (NC_ID, USER_ID, SESSION_ID);
        PRINT 'Created IDX_NC_LOCKS_TYPE index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_TYPE index already exists';
    END

    -- Composite index for comprehensive lock queries
    IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IDX_NC_LOCKS_COMPREHENSIVE' AND object_id = OBJECT_ID('NC_LOCKS'))
    BEGIN
        CREATE NONCLUSTERED INDEX IDX_NC_LOCKS_COMPREHENSIVE 
        ON NC_LOCKS (NC_ID, USER_ID, LOCK_TYPE, LAST_ACTIVITY)
        INCLUDE (SESSION_ID, LOCK_TIMESTAMP);
        PRINT 'Created IDX_NC_LOCKS_COMPREHENSIVE index';
    END
    ELSE
    BEGIN
        PRINT 'IDX_NC_LOCKS_COMPREHENSIVE index already exists';
    END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go