/*
  Filename:     deployment-oracle.sql
  Package:      Production Deployment Script for Oracle
  Purpose:      Deploy G_LOCK_FILE optimistic locking enhancement
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Master deployment script for Oracle databases to implement
                optimistic locking in G_LOCK_FILE table. This script runs
                all required updates in the correct order.
                
  WARNING:      This script makes structural changes to the database.
                Test thoroughly in development environment before production deployment.
                
  Changes:      
  1. Add optimistic locking columns to G_LOCK_FILE
  2. Create version management triggers
  3. Create conflict detection stored procedures
  
  Dependencies: Oracle 11g or higher
                G_LOCK_FILE table must exist
                Sufficient privileges to ALTER TABLE and CREATE TRIGGER/PROCEDURE
  
  Rollback:     See rollback-oracle.sql for rollback procedures
*/

PROMPT ============================================================
PROMPT TIP Quality Assurance System
PROMPT G_LOCK_FILE Optimistic Locking Enhancement Deployment
PROMPT Oracle Database Version
PROMPT ============================================================
PROMPT
PROMPT This script will enhance the G_LOCK_FILE table with optimistic
PROMPT locking capabilities to prevent concurrent user conflicts.
PROMPT
PROMPT WARNING: This script will make structural changes to your database.
PROMPT Ensure you have a complete backup before proceeding.
PROMPT
PROMPT Starting deployment at:
SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') as DEPLOYMENT_START FROM DUAL;
PROMPT

-- Set error handling
WHENEVER SQLERROR EXIT SQL.SQLCODE

-- Verify prerequisites
PROMPT Verifying prerequisites...
PROMPT

-- Check Oracle version (minimum 11g required)
DECLARE
  v_version VARCHAR2(100);
  v_major_version NUMBER;
BEGIN
  SELECT VERSION INTO v_version FROM V$INSTANCE;
  v_major_version := TO_NUMBER(SUBSTR(v_version, 1, INSTR(v_version, '.') - 1));
  
  IF v_major_version < 11 THEN
    RAISE_APPLICATION_ERROR(-20001, 'Oracle 11g or higher is required. Current version: ' || v_version);
  END IF;
  
  PROMPT Oracle version check passed: || v_version;
END;
/

-- Check if G_LOCK_FILE table exists
DECLARE
  v_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_count 
  FROM USER_TABLES 
  WHERE TABLE_NAME = 'G_LOCK_FILE';
  
  IF v_count = 0 THEN
    RAISE_APPLICATION_ERROR(-20002, 'G_LOCK_FILE table does not exist. Cannot proceed with deployment.');
  END IF;
  
  PROMPT G_LOCK_FILE table exists: PASSED;
END;
/

-- Check for required privileges
DECLARE
  insufficient_privs EXCEPTION;
  PRAGMA EXCEPTION_INIT(insufficient_privs, -01031);
BEGIN
  -- Test ALTER TABLE privilege
  EXECUTE IMMEDIATE 'COMMENT ON TABLE G_LOCK_FILE IS ''Testing ALTER privilege''';
  PROMPT ALTER TABLE privilege: PASSED;
  
  -- Test CREATE TRIGGER privilege (will be tested during actual creation)
  PROMPT CREATE TRIGGER privilege will be tested during deployment;
EXCEPTION
  WHEN insufficient_privs THEN
    RAISE_APPLICATION_ERROR(-20003, 'Insufficient privileges. ALTER TABLE and CREATE TRIGGER privileges required.');
END;
/

PROMPT
PROMPT Prerequisites verification completed successfully.
PROMPT Starting deployment steps...
PROMPT

-- Step 1: Add optimistic locking columns
PROMPT ============================================================
PROMPT STEP 1: Adding optimistic locking columns to G_LOCK_FILE
PROMPT ============================================================
PROMPT

@@o250730a.sql

-- Step 2: Create version management triggers
PROMPT ============================================================
PROMPT STEP 2: Creating version management triggers
PROMPT ============================================================
PROMPT

@@o250730b.sql

-- Step 3: Create conflict detection procedures
PROMPT ============================================================
PROMPT STEP 3: Creating conflict detection stored procedures
PROMPT ============================================================
PROMPT

@@o250730c.sql

-- Final verification
PROMPT ============================================================
PROMPT DEPLOYMENT VERIFICATION
PROMPT ============================================================
PROMPT

-- Verify all columns were added
DECLARE
  v_version_col NUMBER;
  v_modified_date_col NUMBER;
  v_modified_by_col NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_version_col
  FROM USER_TAB_COLUMNS
  WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'VERSION_NUMBER';
  
  SELECT COUNT(*) INTO v_modified_date_col
  FROM USER_TAB_COLUMNS
  WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_DATE';
  
  SELECT COUNT(*) INTO v_modified_by_col
  FROM USER_TAB_COLUMNS
  WHERE TABLE_NAME = 'G_LOCK_FILE' AND COLUMN_NAME = 'LAST_MODIFIED_BY';
  
  IF v_version_col = 1 AND v_modified_date_col = 1 AND v_modified_by_col = 1 THEN
    PROMPT Column verification: ALL COLUMNS ADDED SUCCESSFULLY;
  ELSE
    RAISE_APPLICATION_ERROR(-20004, 'Column verification failed. Some columns may not have been added.');
  END IF;
END;
/

-- Verify trigger was created
DECLARE
  v_trigger_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_trigger_count
  FROM USER_TRIGGERS
  WHERE TRIGGER_NAME = 'G_LOCK_FILE_VERSION_TRG';
  
  IF v_trigger_count = 1 THEN
    PROMPT Trigger verification: G_LOCK_FILE_VERSION_TRG CREATED SUCCESSFULLY;
  ELSE
    PROMPT WARNING: G_LOCK_FILE_VERSION_TRG trigger not found;
  END IF;
END;
/

-- Verify stored procedures were created
DECLARE
  v_function_count NUMBER;
  v_proc_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_function_count
  FROM USER_OBJECTS
  WHERE OBJECT_NAME = 'CHECK_LOCK_VERSION_CONFLICT' AND OBJECT_TYPE = 'FUNCTION';
  
  SELECT COUNT(*) INTO v_proc_count
  FROM USER_OBJECTS
  WHERE OBJECT_NAME IN ('GET_LOCK_VERSION_INFO', 'RESOLVE_LOCK_CONFLICT') 
    AND OBJECT_TYPE = 'PROCEDURE';
  
  IF v_function_count = 1 AND v_proc_count = 2 THEN
    PROMPT Stored procedure verification: ALL PROCEDURES CREATED SUCCESSFULLY;
  ELSE
    PROMPT WARNING: Some stored procedures may not have been created properly;
  END IF;
END;
/

-- Final status report
PROMPT
PROMPT ============================================================
PROMPT DEPLOYMENT COMPLETED
PROMPT ============================================================
PROMPT
PROMPT Deployment completed at:
SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') as DEPLOYMENT_END FROM DUAL;
PROMPT
PROMPT Summary of changes:
PROMPT - Added VERSION_NUMBER column to G_LOCK_FILE
PROMPT - Added LAST_MODIFIED_DATE column to G_LOCK_FILE  
PROMPT - Added LAST_MODIFIED_BY column to G_LOCK_FILE
PROMPT - Created G_LOCK_FILE_VERSION_TRG trigger for automatic version management
PROMPT - Created CHECK_LOCK_VERSION_CONFLICT function
PROMPT - Created GET_LOCK_VERSION_INFO procedure
PROMPT - Created RESOLVE_LOCK_CONFLICT procedure
PROMPT
PROMPT IMPORTANT: 
PROMPT 1. Update application code to use version checking before saves
PROMPT 2. Test thoroughly in development environment
PROMPT 3. Monitor performance after deployment
PROMPT 4. Review application logs for any version conflicts
PROMPT
PROMPT For rollback instructions, see rollback-oracle.sql
PROMPT
PROMPT ============================================================

EXIT;