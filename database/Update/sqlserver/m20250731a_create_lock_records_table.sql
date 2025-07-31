/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 1 - Database Schema Foundation Agent
       date: 07/31/2025
   versions: 10.0.0
      issue: 2224393
       desc: Create LOCK_RECORDS table for distributed record locking system
             to prevent concurrent NC editing conflicts
New Tables: LOCK_RECORDS
New Indexes: IDX_LOCK_RECORDS_UNIQUE, IDX_LOCK_RECORDS_USER, IDX_LOCK_RECORDS_SESSION,
             IDX_LOCK_RECORDS_EXPIRY, IDX_LOCK_RECORDS_TYPE_TIME
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm20250731a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Create LOCK_RECORDS table and related structures
	-- ----------------------------------------------------------------------
	
	-- Create the LOCK_RECORDS table for managing distributed record locks
	IF OBJECT_ID('LOCK_RECORDS', 'U') IS NULL
	BEGIN
		PRINT 'Creating LOCK_RECORDS table...'
		
		CREATE TABLE LOCK_RECORDS (
			LOCK_RECORDS_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			LOCK_ID NUMERIC(10,0) NOT NULL,
			RECORD_ID NVARCHAR(50) NOT NULL,
			RECORD_TYPE NVARCHAR(10) NOT NULL,
			USER_ID NVARCHAR(50) NOT NULL,
			SESSION_ID NVARCHAR(100) NOT NULL,
			LOCK_TIMESTAMP DATETIME NOT NULL,
			LOCK_TYPE NVARCHAR(10) NOT NULL,
			EXPIRY_TIME DATETIME NOT NULL,
			HOST_NAME NVARCHAR(100) NULL,
			CLIENT_IP NVARCHAR(45) NULL,
			BROWSER_INFO NVARCHAR(500) NULL,
			CREATED_DATE DATETIME DEFAULT GETDATE() NOT NULL,
			MODIFIED_DATE DATETIME DEFAULT GETDATE() NOT NULL,
			WHO_MODIFIED NVARCHAR(50) NOT NULL,
			CONSTRAINT LOCK_RECORDS_PK PRIMARY KEY (LOCK_RECORDS_PK)
		)
		
		PRINT 'LOCK_RECORDS table created successfully.'
	END
	ELSE
		PRINT 'LOCK_RECORDS table already exists, skipping creation.'
	
	-- Create unique index to prevent duplicate locks on same record
	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_UNIQUE')
	BEGIN
		PRINT 'Creating unique index on RECORD_ID, RECORD_TYPE...'
		
		CREATE UNIQUE INDEX IDX_LOCK_RECORDS_UNIQUE 
		ON LOCK_RECORDS (RECORD_ID, RECORD_TYPE)
		
		PRINT 'Unique index created successfully.'
	END
	ELSE
		PRINT 'Unique index already exists, skipping creation.'
	
	-- Create index for user-based queries
	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_USER')
	BEGIN
		PRINT 'Creating index on USER_ID...'
		
		CREATE INDEX IDX_LOCK_RECORDS_USER 
		ON LOCK_RECORDS (USER_ID)
		
		PRINT 'User index created successfully.'
	END
	ELSE
		PRINT 'User index already exists, skipping creation.'
	
	-- Create index for session-based queries
	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_SESSION')
	BEGIN
		PRINT 'Creating index on SESSION_ID...'
		
		CREATE INDEX IDX_LOCK_RECORDS_SESSION 
		ON LOCK_RECORDS (SESSION_ID)
		
		PRINT 'Session index created successfully.'
	END
	ELSE
		PRINT 'Session index already exists, skipping creation.'
	
	-- Create index for expiry time queries (cleanup operations)
	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_EXPIRY')
	BEGIN
		PRINT 'Creating index on EXPIRY_TIME...'
		
		CREATE INDEX IDX_LOCK_RECORDS_EXPIRY 
		ON LOCK_RECORDS (EXPIRY_TIME)
		
		PRINT 'Expiry index created successfully.'
	END
	ELSE
		PRINT 'Expiry index already exists, skipping creation.'
	
	-- Create composite index for lock type and timestamp queries
	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_TYPE_TIME')
	BEGIN
		PRINT 'Creating composite index on LOCK_TYPE, LOCK_TIMESTAMP...'
		
		CREATE INDEX IDX_LOCK_RECORDS_TYPE_TIME 
		ON LOCK_RECORDS (LOCK_TYPE, LOCK_TIMESTAMP)
		
		PRINT 'Composite index created successfully.'
	END
	ELSE
		PRINT 'Composite index already exists, skipping creation.'
	
	-- Add entry to Z_GLOBAL_ID for LOCK_ID sequence management
	IF NOT EXISTS (SELECT * FROM Z_GLOBAL_ID WHERE NAME = 'LOCK_RECORDS_ID')
	BEGIN
		PRINT 'Adding LOCK_RECORDS_ID to Z_GLOBAL_ID...'
		
		INSERT INTO Z_GLOBAL_ID (NAME, NEXT_ID) VALUES ('LOCK_RECORDS_ID', 1)
		
		PRINT 'LOCK_RECORDS_ID added to Z_GLOBAL_ID with initial value 1.'
	END
	ELSE
		PRINT 'LOCK_RECORDS_ID already exists in Z_GLOBAL_ID.'
	
	-- Add table and column comments using extended properties
	BEGIN
		PRINT 'Adding table and column comments...'
		
		-- Table comment
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 0)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'Distributed record locking table to prevent concurrent editing conflicts', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS'
		
		-- Column comments
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 2)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'Unique identifier for the lock record', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'LOCK_ID'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 3)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'ID of the record being locked (e.g., NCSN for NC records)', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'RECORD_ID'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 4)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'Type of record being locked (NC, CA, GT, etc.)', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'RECORD_TYPE'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 5)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'User ID who owns the lock (from AC_IDS.LOGINID)', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'USER_ID'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 6)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'Session identifier for the user session', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'SESSION_ID'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 7)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'When the lock was acquired', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'LOCK_TIMESTAMP'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 8)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'Type of lock: EDIT, VIEW, EXCLUSIVE', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'LOCK_TYPE'
		
		IF NOT EXISTS (SELECT * FROM sys.extended_properties WHERE major_id = OBJECT_ID('LOCK_RECORDS') AND minor_id = 9)
			EXEC sys.sp_addextendedproperty @name=N'MS_Description', 
				@value=N'When the lock expires and should be cleaned up', 
				@level0type=N'SCHEMA', @level0name=N'dbo', 
				@level1type=N'TABLE', @level1name=N'LOCK_RECORDS',
				@level2type=N'COLUMN', @level2name=N'EXPIRY_TIME'
		
		PRINT 'Comments added successfully.'
	END
	
	-- Mark the update step as completed
	execute update_end_step @p_update_filename = @filename;
	PRINT 'Update step ' + @filename + ' completed successfully.'
End