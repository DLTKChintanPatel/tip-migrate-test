/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create NC_LOCKS table and supporting infrastructure for distributed record locking
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm250730a'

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
	
    -- Create NC_LOCKS table for tracking record locks
    SELECT @cnt = COUNT(1) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'NC_LOCKS';
    IF @cnt < 1
    BEGIN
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
        PRINT 'Created NC_LOCKS table';
    End
    ELSE
    BEGIN
        PRINT 'NC_LOCKS table already exists';
    END

    -- Add extended properties for documentation
    IF NOT EXISTS (SELECT 1 FROM sys.extended_properties WHERE major_id = OBJECT_ID('NC_LOCKS') AND minor_id = 0 AND name = 'MS_Description')
    BEGIN
        EXEC sys.sp_addextendedproperty 
            @name = N'MS_Description', 
            @value = N'Distributed record locking table to prevent concurrent user overwrites in NC system',
            @level0type = N'SCHEMA', @level0name = N'dbo',
            @level1type = N'TABLE', @level1name = N'NC_LOCKS';
        PRINT 'Added table description';
    END

    -- Add column descriptions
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

    -- Create audit table
    SELECT @cnt = COUNT(1) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'NC_LOCKS_AUDIT';
    IF @cnt < 1
    BEGIN
        CREATE TABLE NC_LOCKS_AUDIT (
            AUDIT_ID        INT IDENTITY(1,1)   NOT NULL,
            OPERATION       VARCHAR(20)         NOT NULL,
            NC_ID           INT                 NOT NULL,
            USER_ID         VARCHAR(50)         NOT NULL,
            SESSION_ID      VARCHAR(100)        NOT NULL,
            LOCK_TYPE       VARCHAR(20),
            OPERATION_TIME  DATETIME2           NOT NULL DEFAULT GETUTCDATE(),
            
            CONSTRAINT PK_NC_LOCKS_AUDIT PRIMARY KEY (AUDIT_ID)
        );
        PRINT 'Created NC_LOCKS_AUDIT table';
    END
    ELSE
    BEGIN
        PRINT 'NC_LOCKS_AUDIT table already exists';
    END

    -- Add audit table description
    IF NOT EXISTS (SELECT 1 FROM sys.extended_properties WHERE major_id = OBJECT_ID('NC_LOCKS_AUDIT') AND minor_id = 0 AND name = 'MS_Description')
    BEGIN
        EXEC sys.sp_addextendedproperty 
            @name = N'MS_Description', 
            @value = N'Audit trail for NC lock operations',
            @level0type = N'SCHEMA', @level0name = N'dbo',
            @level1type = N'TABLE', @level1name = N'NC_LOCKS_AUDIT';
        PRINT 'Added audit table description';
    END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go