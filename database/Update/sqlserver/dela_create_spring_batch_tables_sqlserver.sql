/*
   Spring Batch Metadata Tables - SQL Server
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Ragini Khandelwal
       date: 12/23/2025
   versions: 10.20
      issue: 2536144
       desc: Create Spring Batch metadata tables required for batch job execution tracking
   database: SQL Server

   PURPOSE:
   This script creates the 6 core Spring Batch metadata tables required by the
   Spring Batch framework to track job execution, steps, and execution context.

   These tables are used by the DMS Vector Sync batch job and any other Spring
   Batch jobs in the TIP application.

   EXECUTION:
   This script should be executed by a DBA in each environment (DEV, QA, PROD)
   BEFORE running any Spring Batch jobs for the first time.

   SQL Server Management Studio or sqlcmd:
   sqlcmd -S server_name -d database_name -i create_spring_batch_tables_sqlserver.sql

   NOTES:
   - Based on Spring Batch official schema (spring-batch-core)
   - Uses BATCH_ table prefix (configurable in BatchConfiguration.java)
   - Tables are idempotent - safe to run multiple times
*/

SET NOCOUNT ON;
GO

PRINT '═══════════════════════════════════════════════════════════════';
PRINT '  Spring Batch Metadata Tables Creation Script (SQL Server)';
PRINT '  Task 2536144: DMS to Vector DB Sync - Batch Infrastructure';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '';
GO

-- ========================================================================
-- 1. BATCH_JOB_INSTANCE
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_INSTANCE')
BEGIN
    PRINT 'Creating BATCH_JOB_INSTANCE table...';

    CREATE TABLE BATCH_JOB_INSTANCE (
        JOB_INSTANCE_ID BIGINT NOT NULL PRIMARY KEY,
        VERSION BIGINT,
        JOB_NAME NVARCHAR(100) NOT NULL,
        JOB_KEY NVARCHAR(32) NOT NULL,
        CONSTRAINT JOB_INST_UN UNIQUE (JOB_NAME, JOB_KEY)
    );

    PRINT '✓ BATCH_JOB_INSTANCE created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_INSTANCE already exists - skipping';
END
GO

-- ========================================================================
-- 2. BATCH_JOB_EXECUTION
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION')
BEGIN
    PRINT 'Creating BATCH_JOB_EXECUTION table...';

    CREATE TABLE BATCH_JOB_EXECUTION (
        JOB_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
        VERSION BIGINT,
        JOB_INSTANCE_ID BIGINT NOT NULL,
        CREATE_TIME DATETIME2 NOT NULL,
        START_TIME DATETIME2 DEFAULT NULL,
        END_TIME DATETIME2 DEFAULT NULL,
        STATUS NVARCHAR(10),
        EXIT_CODE NVARCHAR(2500),
        EXIT_MESSAGE NVARCHAR(2500),
        LAST_UPDATED DATETIME2,
        CONSTRAINT JOB_INST_EXEC_FK FOREIGN KEY (JOB_INSTANCE_ID)
            REFERENCES BATCH_JOB_INSTANCE(JOB_INSTANCE_ID)
    );

    PRINT '✓ BATCH_JOB_EXECUTION created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_EXECUTION already exists - skipping';
END
GO

-- ========================================================================
-- 3. BATCH_JOB_EXECUTION_PARAMS
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION_PARAMS')
BEGIN
    PRINT 'Creating BATCH_JOB_EXECUTION_PARAMS table...';

    CREATE TABLE BATCH_JOB_EXECUTION_PARAMS (
        JOB_EXECUTION_ID BIGINT NOT NULL,
        PARAMETER_NAME NVARCHAR(100) NOT NULL,
        PARAMETER_TYPE NVARCHAR(100) NOT NULL,
        PARAMETER_VALUE NVARCHAR(2500),
        IDENTIFYING CHAR(1) NOT NULL,
        CONSTRAINT JOB_EXEC_PARAMS_FK FOREIGN KEY (JOB_EXECUTION_ID)
            REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
    );

    PRINT '✓ BATCH_JOB_EXECUTION_PARAMS created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_EXECUTION_PARAMS already exists - skipping';
END
GO

-- ========================================================================
-- 4. BATCH_STEP_EXECUTION
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_STEP_EXECUTION')
BEGIN
    PRINT 'Creating BATCH_STEP_EXECUTION table...';

    CREATE TABLE BATCH_STEP_EXECUTION (
        STEP_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
        VERSION BIGINT NOT NULL,
        STEP_NAME NVARCHAR(100) NOT NULL,
        JOB_EXECUTION_ID BIGINT NOT NULL,
        CREATE_TIME DATETIME2 NOT NULL,
        START_TIME DATETIME2 DEFAULT NULL,
        END_TIME DATETIME2 DEFAULT NULL,
        STATUS NVARCHAR(10),
        COMMIT_COUNT BIGINT,
        READ_COUNT BIGINT,
        FILTER_COUNT BIGINT,
        WRITE_COUNT BIGINT,
        READ_SKIP_COUNT BIGINT,
        WRITE_SKIP_COUNT BIGINT,
        PROCESS_SKIP_COUNT BIGINT,
        ROLLBACK_COUNT BIGINT,
        EXIT_CODE NVARCHAR(2500),
        EXIT_MESSAGE NVARCHAR(2500),
        LAST_UPDATED DATETIME2,
        CONSTRAINT JOB_EXEC_STEP_FK FOREIGN KEY (JOB_EXECUTION_ID)
            REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
    );

    PRINT '✓ BATCH_STEP_EXECUTION created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_STEP_EXECUTION already exists - skipping';
END
GO

-- ========================================================================
-- 5. BATCH_JOB_EXECUTION_CONTEXT
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION_CONTEXT')
BEGIN
    PRINT 'Creating BATCH_JOB_EXECUTION_CONTEXT table...';

    CREATE TABLE BATCH_JOB_EXECUTION_CONTEXT (
        JOB_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
        SHORT_CONTEXT NVARCHAR(2500) NOT NULL,
        SERIALIZED_CONTEXT NVARCHAR(MAX),
        CONSTRAINT JOB_EXEC_CTX_FK FOREIGN KEY (JOB_EXECUTION_ID)
            REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
    );

    PRINT '✓ BATCH_JOB_EXECUTION_CONTEXT created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_EXECUTION_CONTEXT already exists - skipping';
END
GO

-- ========================================================================
-- 6. BATCH_STEP_EXECUTION_CONTEXT
-- ========================================================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_STEP_EXECUTION_CONTEXT')
BEGIN
    PRINT 'Creating BATCH_STEP_EXECUTION_CONTEXT table...';

    CREATE TABLE BATCH_STEP_EXECUTION_CONTEXT (
        STEP_EXECUTION_ID BIGINT NOT NULL PRIMARY KEY,
        SHORT_CONTEXT NVARCHAR(2500) NOT NULL,
        SERIALIZED_CONTEXT NVARCHAR(MAX),
        CONSTRAINT STEP_EXEC_CTX_FK FOREIGN KEY (STEP_EXECUTION_ID)
            REFERENCES BATCH_STEP_EXECUTION(STEP_EXECUTION_ID)
    );

    PRINT '✓ BATCH_STEP_EXECUTION_CONTEXT created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_STEP_EXECUTION_CONTEXT already exists - skipping';
END
GO

-- ========================================================================
-- Create Sequences for ID generation
-- ========================================================================
PRINT '';
PRINT 'Creating sequences...';
GO

-- Sequence for BATCH_JOB_INSTANCE
IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_JOB_SEQ')
BEGIN
    CREATE SEQUENCE BATCH_JOB_SEQ
        START WITH 1
        INCREMENT BY 1
        NO CACHE;
    PRINT '✓ BATCH_JOB_SEQ created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_SEQ already exists';
END
GO

-- Sequence for BATCH_JOB_EXECUTION
IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_JOB_EXECUTION_SEQ')
BEGIN
    CREATE SEQUENCE BATCH_JOB_EXECUTION_SEQ
        START WITH 1
        INCREMENT BY 1
        NO CACHE;
    PRINT '✓ BATCH_JOB_EXECUTION_SEQ created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_JOB_EXECUTION_SEQ already exists';
END
GO

-- Sequence for BATCH_STEP_EXECUTION
IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_STEP_EXECUTION_SEQ')
BEGIN
    CREATE SEQUENCE BATCH_STEP_EXECUTION_SEQ
        START WITH 1
        INCREMENT BY 1
        NO CACHE;
    PRINT '✓ BATCH_STEP_EXECUTION_SEQ created';
END
ELSE
BEGIN
    PRINT '⚠ BATCH_STEP_EXECUTION_SEQ already exists';
END
GO

PRINT '';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '  Spring Batch Tables Creation Complete';
PRINT '═══════════════════════════════════════════════════════════════';
PRINT '';
PRINT 'Created 6 tables + 3 sequences:';
PRINT '  • BATCH_JOB_INSTANCE';
PRINT '  • BATCH_JOB_EXECUTION';
PRINT '  • BATCH_JOB_EXECUTION_PARAMS';
PRINT '  • BATCH_STEP_EXECUTION';
PRINT '  • BATCH_JOB_EXECUTION_CONTEXT';
PRINT '  • BATCH_STEP_EXECUTION_CONTEXT';
PRINT '';
PRINT 'Next Steps:';
PRINT '1. Grant permissions to application user if needed';
PRINT '2. Run create_dms_sync_status_table_sqlserver.sql (if not already done)';
PRINT '3. Spring Batch jobs are now ready to run';
PRINT '';
GO

-- Verification queries
PRINT 'Verification - Spring Batch tables created:';
SELECT name as table_name
FROM sys.tables
WHERE name LIKE 'BATCH_%'
ORDER BY name;
GO

PRINT '';
PRINT 'Verification - Spring Batch sequences created:';
SELECT name as sequence_name
FROM sys.sequences
WHERE name LIKE 'BATCH_%'
ORDER BY name;
GO

PRINT '';
PRINT 'Table count (should be 6):';
SELECT COUNT(*) as table_count
FROM sys.tables
WHERE name LIKE 'BATCH_%';
GO
