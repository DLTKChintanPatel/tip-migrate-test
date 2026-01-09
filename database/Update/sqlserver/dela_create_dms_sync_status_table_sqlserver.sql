/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Ragini Khandelwal
       date: 12/23/2025
   versions: 10.20
      issue: 2536144
       desc: Create DMS_SYNC_STATUS table for tracking DMS to Vector DB sync batch job execution
   database: SQL Server

   PURPOSE:
   This script creates the DMS_SYNC_STATUS table used by the Spring Batch job to track
   the execution status of the one-time DMS to Vector DB synchronization. The table
   prevents accidental re-execution after successful completion and provides detailed
   tracking of sync progress and results.

   EXECUTION:
   This script should be executed by a DBA in each environment (DEV, QA, PROD) before
   running the DMS Vector Sync batch job for the first time.

   SQL Server Management Studio or sqlcmd:
   sqlcmd -S server_name -d database_name -i create_dms_sync_status_table_sqlserver.sql
*/

SET NOCOUNT ON;
GO

PRINT '═══════════════════════════════════════════════════════════════';
PRINT '  DMS Sync Status Table Creation Script (SQL Server)';
PRINT '  Task 2536144: DMS to Vector DB Sync';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '';
GO

-- Check if DMS_SYNC_STATUS table already exists
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'DMS_SYNC_STATUS')
BEGIN
    PRINT 'Creating DMS_SYNC_STATUS table...';

    -- Create the DMS_SYNC_STATUS table
    CREATE TABLE DMS_SYNC_STATUS (
        ID INT IDENTITY(1,1) NOT NULL,
        JOB_NAME NVARCHAR(100) NOT NULL,
        JOB_EXECUTION_ID BIGINT,
        SYNC_STATUS NVARCHAR(20) NOT NULL,
        START_TIME DATETIME2,
        END_TIME DATETIME2,
        DURATION_SECONDS INT,
        TOTAL_DOCUMENTS_PROCESSED INT DEFAULT 0,
        SUCCESSFUL_DOCUMENTS INT DEFAULT 0,
        FAILED_DOCUMENTS INT DEFAULT 0,
        TOTAL_CHUNKS_CREATED INT DEFAULT 0,
        LAST_PROCESSED_DMSN BIGINT,
        LAST_PROCESSED_BUSINESS_UNIT NVARCHAR(50),
        CHECKPOINT_FILE NVARCHAR(255),
        ERROR_LOG_FILE NVARCHAR(255),
        ERROR_MESSAGE NVARCHAR(MAX),
        CREATED_DATE DATETIME2 NOT NULL DEFAULT GETDATE(),
        CREATED_BY NVARCHAR(50) NOT NULL DEFAULT 'SYSTEM',
        UPDATED_DATE DATETIME2,
        UPDATED_BY NVARCHAR(50),
        CONSTRAINT PK_DMS_SYNC_STATUS PRIMARY KEY (ID),
        CONSTRAINT CHK_SYNC_STATUS CHECK (SYNC_STATUS IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED'))
    );

    PRINT '✓ DMS_SYNC_STATUS table created successfully';
END
ELSE
BEGIN
    PRINT '⚠ Table DMS_SYNC_STATUS already exists - skipping creation';
END
GO

-- Create indexes for performance
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_JOB_NAME' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
BEGIN
    CREATE INDEX IDX_DMS_SYNC_JOB_NAME ON DMS_SYNC_STATUS(JOB_NAME);
    PRINT '✓ Index IDX_DMS_SYNC_JOB_NAME created';
END
ELSE
BEGIN
    PRINT '⚠ Index IDX_DMS_SYNC_JOB_NAME already exists';
END
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_STATUS' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
BEGIN
    CREATE INDEX IDX_DMS_SYNC_STATUS ON DMS_SYNC_STATUS(SYNC_STATUS);
    PRINT '✓ Index IDX_DMS_SYNC_STATUS created';
END
ELSE
BEGIN
    PRINT '⚠ Index IDX_DMS_SYNC_STATUS already exists';
END
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_START_TIME' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
BEGIN
    CREATE INDEX IDX_DMS_SYNC_START_TIME ON DMS_SYNC_STATUS(START_TIME);
    PRINT '✓ Index IDX_DMS_SYNC_START_TIME created';
END
ELSE
BEGIN
    PRINT '⚠ Index IDX_DMS_SYNC_START_TIME already exists';
END
GO

-- Add extended properties (SQL Server equivalent of Oracle comments)
EXEC sys.sp_addextendedproperty
    @name = N'MS_Description',
    @value = N'Tracks execution status of DMS to Vector DB sync batch job (Task 2536144)',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE',  @level1name = N'DMS_SYNC_STATUS';

EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Primary key', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'ID';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Spring Batch job name (always dmsVectorSyncJob)', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'JOB_NAME';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Reference to Spring Batch BATCH_JOB_EXECUTION.JOB_EXECUTION_ID', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'JOB_EXECUTION_ID';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Current sync status: NOT_STARTED, IN_PROGRESS, COMPLETED, FAILED, CANCELLED', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'SYNC_STATUS';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Job start timestamp', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'START_TIME';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Job end timestamp', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'END_TIME';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Total execution time in seconds', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'DURATION_SECONDS';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Total number of documents processed', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'TOTAL_DOCUMENTS_PROCESSED';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Number of successfully synced documents', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'SUCCESSFUL_DOCUMENTS';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Number of documents that failed to sync', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'FAILED_DOCUMENTS';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Total number of text chunks created', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'TOTAL_CHUNKS_CREATED';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Last processed DMSN (for resume capability)', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'LAST_PROCESSED_DMSN';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Last processed business unit', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'LAST_PROCESSED_BUSINESS_UNIT';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Path to checkpoint file (sync_checkpoint.json)', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'CHECKPOINT_FILE';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Path to error log file (sync_errors.log)', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'ERROR_LOG_FILE';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Error message if job failed', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'ERROR_MESSAGE';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Record creation timestamp', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'CREATED_DATE';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'User who created the record', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'CREATED_BY';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'Last update timestamp', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'UPDATED_DATE';
EXEC sys.sp_addextendedproperty @name = N'MS_Description', @value = N'User who last updated the record', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'DMS_SYNC_STATUS', @level2type = N'COLUMN', @level2name = N'UPDATED_BY';

PRINT '✓ Extended properties (column descriptions) added successfully';
GO

PRINT '';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '  DMS_SYNC_STATUS Table Creation Complete';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '';
PRINT 'Next Steps:';
PRINT '1. Verify the table exists: SELECT * FROM sys.tables WHERE name = ''DMS_SYNC_STATUS'';';
PRINT '2. Grant necessary permissions to application user if needed';
PRINT '3. Ensure Spring Batch metadata tables exist (BATCH_JOB_EXECUTION, etc.)';
PRINT '4. Run the DMS Vector Sync batch job';
PRINT '';
GO

-- Verification query
PRINT 'Verification - Checking if table was created:';
SELECT
    t.name as table_name,
    (SELECT COUNT(*) FROM sys.columns WHERE object_id = t.object_id) as column_count,
    (SELECT COUNT(*) FROM sys.indexes WHERE object_id = t.object_id AND is_primary_key = 0) as index_count
FROM sys.tables t
WHERE t.name = 'DMS_SYNC_STATUS';
GO

PRINT '';
PRINT 'Verification - Checking identity column (auto-increment):';
SELECT
    c.name as column_name,
    IDENT_SEED('DMS_SYNC_STATUS') as seed_value,
    IDENT_INCR('DMS_SYNC_STATUS') as increment_value
FROM sys.columns c
WHERE c.object_id = OBJECT_ID('DMS_SYNC_STATUS') AND c.name = 'ID';
GO
