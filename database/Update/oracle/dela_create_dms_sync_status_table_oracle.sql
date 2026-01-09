/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Ragini Khandelwal
       date: 12/23/2025
   versions: 10.20
      issue: 2536144
       desc: Create DMS_SYNC_STATUS table for tracking DMS to Vector DB sync batch job execution
   database: Oracle

   PURPOSE:
   This script creates the DMS_SYNC_STATUS table used by the Spring Batch job to track
   the execution status of the one-time DMS to Vector DB synchronization. The table
   prevents accidental re-execution after successful completion and provides detailed
   tracking of sync progress and results.

   EXECUTION:
   This script should be executed by a DBA in each environment (DEV, QA, PROD) before
   running the DMS Vector Sync batch job for the first time.

   Oracle SQL*Plus:
   SQL> @create_dms_sync_status_table_oracle.sql
*/

-- Set output on for feedback
SET SERVEROUTPUT ON SIZE UNLIMITED;

DECLARE
    table_exists NUMBER;
    sequence_exists NUMBER;
BEGIN
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('  DMS Sync Status Table Creation Script (Oracle)');
    dbms_output.put_line('  Task 2536144: DMS to Vector DB Sync');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('');

    -- Check if DMS_SYNC_STATUS table already exists
    SELECT COUNT(*)
    INTO table_exists
    FROM user_tables
    WHERE table_name = 'DMS_SYNC_STATUS';

    IF table_exists = 0 THEN
    BEGIN
        dbms_output.put_line('Creating DMS_SYNC_STATUS table...');

        -- Create the DMS_SYNC_STATUS table
        EXECUTE IMMEDIATE '
            CREATE TABLE DMS_SYNC_STATUS (
                ID NUMBER(10) NOT NULL,
                JOB_NAME VARCHAR2(100) NOT NULL,
                JOB_EXECUTION_ID NUMBER(19),
                SYNC_STATUS VARCHAR2(20) NOT NULL,
                START_TIME TIMESTAMP,
                END_TIME TIMESTAMP,
                DURATION_SECONDS NUMBER(10),
                TOTAL_DOCUMENTS_PROCESSED NUMBER(10) DEFAULT 0,
                SUCCESSFUL_DOCUMENTS NUMBER(10) DEFAULT 0,
                FAILED_DOCUMENTS NUMBER(10) DEFAULT 0,
                TOTAL_CHUNKS_CREATED NUMBER(10) DEFAULT 0,
                LAST_PROCESSED_DMSN NUMBER(19),
                LAST_PROCESSED_BUSINESS_UNIT VARCHAR2(50),
                CHECKPOINT_FILE VARCHAR2(255),
                ERROR_LOG_FILE VARCHAR2(255),
                ERROR_MESSAGE VARCHAR2(4000),
                CREATED_DATE TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
                CREATED_BY VARCHAR2(50) DEFAULT ''SYSTEM'' NOT NULL,
                UPDATED_DATE TIMESTAMP,
                UPDATED_BY VARCHAR2(50),
                CONSTRAINT PK_DMS_SYNC_STATUS PRIMARY KEY (ID),
                CONSTRAINT CHK_SYNC_STATUS CHECK (SYNC_STATUS IN (''NOT_STARTED'', ''IN_PROGRESS'', ''COMPLETED'', ''FAILED'', ''CANCELLED''))
            )
        ';

        dbms_output.put_line('✓ DMS_SYNC_STATUS table created successfully');
    END;
    ELSE
        dbms_output.put_line('⚠ Table DMS_SYNC_STATUS already exists - skipping creation');
    END IF;

    -- Create sequence for ID generation
    SELECT COUNT(*)
    INTO sequence_exists
    FROM user_sequences
    WHERE sequence_name = 'DMS_SYNC_STATUS_SEQ';

    IF sequence_exists = 0 THEN
    BEGIN
        dbms_output.put_line('Creating DMS_SYNC_STATUS_SEQ sequence...');

        EXECUTE IMMEDIATE '
            CREATE SEQUENCE DMS_SYNC_STATUS_SEQ
                START WITH 1
                INCREMENT BY 1
                NOCACHE
                NOCYCLE
        ';

        dbms_output.put_line('✓ DMS_SYNC_STATUS_SEQ sequence created successfully');
    END;
    ELSE
        dbms_output.put_line('⚠ Sequence DMS_SYNC_STATUS_SEQ already exists - skipping creation');
    END IF;

    -- Create indexes for performance
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_JOB_NAME ON DMS_SYNC_STATUS(JOB_NAME)';
        dbms_output.put_line('✓ Index IDX_DMS_SYNC_JOB_NAME created');
        EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ Index IDX_DMS_SYNC_JOB_NAME already exists');
            ELSE
                RAISE;
            END IF;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_STATUS ON DMS_SYNC_STATUS(SYNC_STATUS)';
        dbms_output.put_line('✓ Index IDX_DMS_SYNC_STATUS created');
        EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ Index IDX_DMS_SYNC_STATUS already exists');
            ELSE
                RAISE;
            END IF;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_START_TIME ON DMS_SYNC_STATUS(START_TIME)';
        dbms_output.put_line('✓ Index IDX_DMS_SYNC_START_TIME created');
        EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ Index IDX_DMS_SYNC_START_TIME already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Add table and column comments
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON TABLE DMS_SYNC_STATUS IS ''Tracks execution status of DMS to Vector DB sync batch job (Task 2536144)''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.ID IS ''Primary key''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.JOB_NAME IS ''Spring Batch job name (always dmsVectorSyncJob)''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.JOB_EXECUTION_ID IS ''Reference to Spring Batch BATCH_JOB_EXECUTION.JOB_EXECUTION_ID''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.SYNC_STATUS IS ''Current sync status: NOT_STARTED, IN_PROGRESS, COMPLETED, FAILED, CANCELLED''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.START_TIME IS ''Job start timestamp''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.END_TIME IS ''Job end timestamp''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.DURATION_SECONDS IS ''Total execution time in seconds''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.TOTAL_DOCUMENTS_PROCESSED IS ''Total number of documents processed''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.SUCCESSFUL_DOCUMENTS IS ''Number of successfully synced documents''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.FAILED_DOCUMENTS IS ''Number of documents that failed to sync''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.TOTAL_CHUNKS_CREATED IS ''Total number of text chunks created''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.LAST_PROCESSED_DMSN IS ''Last processed DMSN (for resume capability)''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.LAST_PROCESSED_BUSINESS_UNIT IS ''Last processed business unit''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.CHECKPOINT_FILE IS ''Path to checkpoint file (sync_checkpoint.json)''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.ERROR_LOG_FILE IS ''Path to error log file (sync_errors.log)''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.ERROR_MESSAGE IS ''Error message if job failed''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.CREATED_DATE IS ''Record creation timestamp''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.CREATED_BY IS ''User who created the record''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.UPDATED_DATE IS ''Last update timestamp''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN DMS_SYNC_STATUS.UPDATED_BY IS ''User who last updated the record''';

        dbms_output.put_line('✓ Table and column comments added successfully');
    END;

    dbms_output.put_line('');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('  DMS_SYNC_STATUS Table Creation Complete');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('');
    dbms_output.put_line('Next Steps:');
    dbms_output.put_line('1. Verify the table exists: SELECT * FROM user_tables WHERE table_name = ''DMS_SYNC_STATUS'';');
    dbms_output.put_line('2. Grant necessary permissions to application user if needed');
    dbms_output.put_line('3. Ensure Spring Batch metadata tables exist (BATCH_JOB_EXECUTION, etc.)');
    dbms_output.put_line('4. Run the DMS Vector Sync batch job');
    dbms_output.put_line('');

    COMMIT;

EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('');
        dbms_output.put_line('ERROR: ' || SQLERRM);
        dbms_output.put_line('SQL Code: ' || SQLCODE);
        ROLLBACK;
        RAISE;
END;
/

-- Verification query
PROMPT
PROMPT Verification - Checking if table was created:
SELECT table_name,
       (SELECT COUNT(*) FROM user_tab_columns WHERE table_name = 'DMS_SYNC_STATUS') as column_count,
       (SELECT COUNT(*) FROM user_indexes WHERE table_name = 'DMS_SYNC_STATUS') as index_count
FROM user_tables
WHERE table_name = 'DMS_SYNC_STATUS';

PROMPT
PROMPT Verification - Checking if sequence was created:
SELECT sequence_name, min_value, max_value, increment_by, last_number
FROM user_sequences
WHERE sequence_name = 'DMS_SYNC_STATUS_SEQ';

EXIT;
