/*
   Spring Batch Metadata Tables - Oracle
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Ragini Khandelwal
       date: 12/23/2025
   versions: 10.20
      issue: 2536144
       desc: Create Spring Batch metadata tables required for batch job execution tracking
   database: Oracle

   PURPOSE:
   This script creates the 6 core Spring Batch metadata tables required by the
   Spring Batch framework to track job execution, steps, and execution context.

   These tables are used by the DMS Vector Sync batch job and any other Spring
   Batch jobs in the TIP application.

   EXECUTION:
   This script should be executed by a DBA in each environment (DEV, QA, PROD)
   BEFORE running any Spring Batch jobs for the first time.

   Oracle SQL*Plus:
   SQL> @create_spring_batch_tables_oracle.sql

   NOTES:
   - Based on Spring Batch official schema (spring-batch-core)
   - Uses BATCH_ table prefix (configurable in BatchConfiguration.java)
   - Tables are idempotent - safe to run multiple times
*/

-- Set output on for feedback
SET SERVEROUTPUT ON SIZE UNLIMITED;

DECLARE
    table_count NUMBER;
BEGIN
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('  Spring Batch Metadata Tables Creation Script (Oracle)');
    dbms_output.put_line('  Task 2536144: DMS to Vector DB Sync - Batch Infrastructure');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('');

    -- ========================================================================
    -- 1. BATCH_JOB_INSTANCE
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_JOB_INSTANCE';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_JOB_INSTANCE table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_INSTANCE (
                JOB_INSTANCE_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION NUMBER(19,0),
                JOB_NAME VARCHAR2(100) NOT NULL,
                JOB_KEY VARCHAR2(32) NOT NULL,
                CONSTRAINT JOB_INST_UN UNIQUE (JOB_NAME, JOB_KEY)
            )
        ';
        dbms_output.put_line('✓ BATCH_JOB_INSTANCE created');
    ELSE
        dbms_output.put_line('⚠ BATCH_JOB_INSTANCE already exists - skipping');
    END IF;

    -- ========================================================================
    -- 2. BATCH_JOB_EXECUTION
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_JOB_EXECUTION table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION (
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION NUMBER(19,0),
                JOB_INSTANCE_ID NUMBER(19,0) NOT NULL,
                CREATE_TIME TIMESTAMP NOT NULL,
                START_TIME TIMESTAMP DEFAULT NULL,
                END_TIME TIMESTAMP DEFAULT NULL,
                STATUS VARCHAR2(10),
                EXIT_CODE VARCHAR2(2500),
                EXIT_MESSAGE VARCHAR2(2500),
                LAST_UPDATED TIMESTAMP,
                CONSTRAINT JOB_INST_EXEC_FK FOREIGN KEY (JOB_INSTANCE_ID)
                    REFERENCES BATCH_JOB_INSTANCE(JOB_INSTANCE_ID)
            )
        ';
        dbms_output.put_line('✓ BATCH_JOB_EXECUTION created');
    ELSE
        dbms_output.put_line('⚠ BATCH_JOB_EXECUTION already exists - skipping');
    END IF;

    -- ========================================================================
    -- 3. BATCH_JOB_EXECUTION_PARAMS
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION_PARAMS';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_JOB_EXECUTION_PARAMS table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION_PARAMS (
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL,
                PARAMETER_NAME VARCHAR2(100) NOT NULL,
                PARAMETER_TYPE VARCHAR2(100) NOT NULL,
                PARAMETER_VALUE VARCHAR2(2500),
                IDENTIFYING CHAR(1) NOT NULL,
                CONSTRAINT JOB_EXEC_PARAMS_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )
        ';
        dbms_output.put_line('✓ BATCH_JOB_EXECUTION_PARAMS created');
    ELSE
        dbms_output.put_line('⚠ BATCH_JOB_EXECUTION_PARAMS already exists - skipping');
    END IF;

    -- ========================================================================
    -- 4. BATCH_STEP_EXECUTION
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_STEP_EXECUTION';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_STEP_EXECUTION table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_STEP_EXECUTION (
                STEP_EXECUTION_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION NUMBER(19,0) NOT NULL,
                STEP_NAME VARCHAR2(100) NOT NULL,
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL,
                CREATE_TIME TIMESTAMP NOT NULL,
                START_TIME TIMESTAMP DEFAULT NULL,
                END_TIME TIMESTAMP DEFAULT NULL,
                STATUS VARCHAR2(10),
                COMMIT_COUNT NUMBER(19,0),
                READ_COUNT NUMBER(19,0),
                FILTER_COUNT NUMBER(19,0),
                WRITE_COUNT NUMBER(19,0),
                READ_SKIP_COUNT NUMBER(19,0),
                WRITE_SKIP_COUNT NUMBER(19,0),
                PROCESS_SKIP_COUNT NUMBER(19,0),
                ROLLBACK_COUNT NUMBER(19,0),
                EXIT_CODE VARCHAR2(2500),
                EXIT_MESSAGE VARCHAR2(2500),
                LAST_UPDATED TIMESTAMP,
                CONSTRAINT JOB_EXEC_STEP_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )
        ';
        dbms_output.put_line('✓ BATCH_STEP_EXECUTION created');
    ELSE
        dbms_output.put_line('⚠ BATCH_STEP_EXECUTION already exists - skipping');
    END IF;

    -- ========================================================================
    -- 5. BATCH_JOB_EXECUTION_CONTEXT
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION_CONTEXT';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_JOB_EXECUTION_CONTEXT table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION_CONTEXT (
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                SHORT_CONTEXT VARCHAR2(2500) NOT NULL,
                SERIALIZED_CONTEXT CLOB,
                CONSTRAINT JOB_EXEC_CTX_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )
        ';
        dbms_output.put_line('✓ BATCH_JOB_EXECUTION_CONTEXT created');
    ELSE
        dbms_output.put_line('⚠ BATCH_JOB_EXECUTION_CONTEXT already exists - skipping');
    END IF;

    -- ========================================================================
    -- 6. BATCH_STEP_EXECUTION_CONTEXT
    -- ========================================================================
    SELECT COUNT(*) INTO table_count FROM user_tables WHERE table_name = 'BATCH_STEP_EXECUTION_CONTEXT';

    IF table_count = 0 THEN
        dbms_output.put_line('Creating BATCH_STEP_EXECUTION_CONTEXT table...');
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_STEP_EXECUTION_CONTEXT (
                STEP_EXECUTION_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                SHORT_CONTEXT VARCHAR2(2500) NOT NULL,
                SERIALIZED_CONTEXT CLOB,
                CONSTRAINT STEP_EXEC_CTX_FK FOREIGN KEY (STEP_EXECUTION_ID)
                    REFERENCES BATCH_STEP_EXECUTION(STEP_EXECUTION_ID)
            )
        ';
        dbms_output.put_line('✓ BATCH_STEP_EXECUTION_CONTEXT created');
    ELSE
        dbms_output.put_line('⚠ BATCH_STEP_EXECUTION_CONTEXT already exists - skipping');
    END IF;

    -- ========================================================================
    -- Create Sequences for ID generation
    -- ========================================================================
    dbms_output.put_line('');
    dbms_output.put_line('Creating sequences...');

    -- Sequence for BATCH_JOB_INSTANCE
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE SEQUENCE BATCH_JOB_SEQ
                START WITH 1
                INCREMENT BY 1
                NOCACHE
                NOCYCLE
        ';
        dbms_output.put_line('✓ BATCH_JOB_SEQ created');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ BATCH_JOB_SEQ already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Sequence for BATCH_JOB_EXECUTION
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE SEQUENCE BATCH_JOB_EXECUTION_SEQ
                START WITH 1
                INCREMENT BY 1
                NOCACHE
                NOCYCLE
        ';
        dbms_output.put_line('✓ BATCH_JOB_EXECUTION_SEQ created');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ BATCH_JOB_EXECUTION_SEQ already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Sequence for BATCH_STEP_EXECUTION
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE SEQUENCE BATCH_STEP_EXECUTION_SEQ
                START WITH 1
                INCREMENT BY 1
                NOCACHE
                NOCYCLE
        ';
        dbms_output.put_line('✓ BATCH_STEP_EXECUTION_SEQ created');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
                dbms_output.put_line('⚠ BATCH_STEP_EXECUTION_SEQ already exists');
            ELSE
                RAISE;
            END IF;
    END;

    dbms_output.put_line('');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('  Spring Batch Tables Creation Complete');
    dbms_output.put_line('═══════════════════════════════════════════════════════════════');
    dbms_output.put_line('');
    dbms_output.put_line('Created 6 tables + 3 sequences:');
    dbms_output.put_line('  • BATCH_JOB_INSTANCE');
    dbms_output.put_line('  • BATCH_JOB_EXECUTION');
    dbms_output.put_line('  • BATCH_JOB_EXECUTION_PARAMS');
    dbms_output.put_line('  • BATCH_STEP_EXECUTION');
    dbms_output.put_line('  • BATCH_JOB_EXECUTION_CONTEXT');
    dbms_output.put_line('  • BATCH_STEP_EXECUTION_CONTEXT');
    dbms_output.put_line('');
    dbms_output.put_line('Next Steps:');
    dbms_output.put_line('1. Grant permissions to application user if needed');
    dbms_output.put_line('2. Run create_dms_sync_status_table_oracle.sql (if not already done)');
    dbms_output.put_line('3. Spring Batch jobs are now ready to run');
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

-- Verification queries
PROMPT
PROMPT Verification - Spring Batch tables created:
SELECT table_name
FROM user_tables
WHERE table_name LIKE 'BATCH_%'
ORDER BY table_name;

PROMPT
PROMPT Verification - Spring Batch sequences created:
SELECT sequence_name
FROM user_sequences
WHERE sequence_name LIKE 'BATCH_%'
ORDER BY sequence_name;

PROMPT
PROMPT Table count (should be 6):
SELECT COUNT(*) as table_count
FROM user_tables
WHERE table_name LIKE 'BATCH_%';

EXIT;
