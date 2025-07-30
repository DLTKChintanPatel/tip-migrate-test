/*
  Filename:     rollback-oracle.sql
  Package:      Rollback Script for Oracle
  Purpose:      Rollback G_LOCK_FILE optimistic locking enhancement
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Rollback script to remove optimistic locking enhancements
                from G_LOCK_FILE table. Use this script if you need to
                revert the database changes.
                
  WARNING:      This script will permanently remove the optimistic locking
                columns and all version history data. Ensure this is what
                you want before proceeding.
                
  Changes Reverted:      
  - Remove VERSION_NUMBER column from G_LOCK_FILE
  - Remove LAST_MODIFIED_DATE column from G_LOCK_FILE
  - Remove LAST_MODIFIED_BY column from G_LOCK_FILE
  - Drop G_LOCK_FILE_VERSION_TRG trigger
  - Drop optimistic locking stored procedures
  
  Dependencies: Oracle database with G_LOCK_FILE optimistic locking enhancements
*/

PROMPT ============================================================
PROMPT TIP Quality Assurance System
PROMPT G_LOCK_FILE Optimistic Locking Enhancement ROLLBACK
PROMPT Oracle Database Version
PROMPT ============================================================
PROMPT
PROMPT WARNING: This script will permanently remove optimistic locking
PROMPT enhancements from the G_LOCK_FILE table, including all version
PROMPT history data.
PROMPT
PROMPT Starting rollback at:
SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') as ROLLBACK_START FROM DUAL;
PROMPT

-- Set error handling
WHENEVER SQLERROR EXIT SQL.SQLCODE

-- Step 1: Drop stored procedures and functions
PROMPT ============================================================
PROMPT STEP 1: Dropping optimistic locking stored procedures
PROMPT ============================================================
PROMPT

BEGIN
  PROMPT Dropping CHECK_LOCK_VERSION_CONFLICT function...
  
  BEGIN
    EXECUTE IMMEDIATE 'DROP FUNCTION CHECK_LOCK_VERSION_CONFLICT';
    PROMPT CHECK_LOCK_VERSION_CONFLICT function dropped successfully.
  EXCEPTION
    WHEN OTHERS THEN
      IF SQLCODE = -942 THEN -- Object does not exist
        PROMPT CHECK_LOCK_VERSION_CONFLICT function does not exist, skipping...
      ELSE
        PROMPT ERROR dropping CHECK_LOCK_VERSION_CONFLICT: || SQLERRM;
        RAISE;
      END IF;
  END;
  
  PROMPT Dropping GET_LOCK_VERSION_INFO procedure...
  
  BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE GET_LOCK_VERSION_INFO';
    PROMPT GET_LOCK_VERSION_INFO procedure dropped successfully.
  EXCEPTION
    WHEN OTHERS THEN
      IF SQLCODE = -942 THEN -- Object does not exist
        PROMPT GET_LOCK_VERSION_INFO procedure does not exist, skipping...
      ELSE
        PROMPT ERROR dropping GET_LOCK_VERSION_INFO: || SQLERRM;
        RAISE;
      END IF;
  END;
  
  PROMPT Dropping RESOLVE_LOCK_CONFLICT procedure...
  
  BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE RESOLVE_LOCK_CONFLICT';
    PROMPT RESOLVE_LOCK_CONFLICT procedure dropped successfully.
  EXCEPTION
    WHEN OTHERS THEN
      IF SQLCODE = -942 THEN -- Object does not exist
        PROMPT RESOLVE_LOCK_CONFLICT procedure does not exist, skipping...
      ELSE
        PROMPT ERROR dropping RESOLVE_LOCK_CONFLICT: || SQLERRM;
        RAISE;
      END IF;
  END;
  
END;
/

-- Step 2: Drop trigger
PROMPT ============================================================
PROMPT STEP 2: Dropping version management trigger
PROMPT ============================================================
PROMPT

BEGIN
  PROMPT Dropping G_LOCK_FILE_VERSION_TRG trigger...
  
  BEGIN
    EXECUTE IMMEDIATE 'DROP TRIGGER G_LOCK_FILE_VERSION_TRG';
    PROMPT G_LOCK_FILE_VERSION_TRG trigger dropped successfully.
  EXCEPTION
    WHEN OTHERS THEN
      IF SQLCODE = -942 THEN -- Object does not exist
        PROMPT G_LOCK_FILE_VERSION_TRG trigger does not exist, skipping...
      ELSE
        PROMPT ERROR dropping G_LOCK_FILE_VERSION_TRG: || SQLERRM;
        RAISE;
      END IF;
  END;
  
END;
/

-- Step 3: Drop columns
PROMPT ============================================================
PROMPT STEP 3: Removing optimistic locking columns from G_LOCK_FILE
PROMPT ============================================================
PROMPT

DECLARE
  column_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_does_not_exist, -00904);
  
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -00942);
  
BEGIN
  PROMPT Removing VERSION_NUMBER column...
  
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN VERSION_NUMBER';
    PROMPT VERSION_NUMBER column removed successfully.
  EXCEPTION
    WHEN column_does_not_exist THEN
      PROMPT VERSION_NUMBER column does not exist, skipping...
    WHEN table_does_not_exist THEN
      PROMPT ERROR: G_LOCK_FILE table does not exist!
      RAISE;
    WHEN OTHERS THEN
      PROMPT ERROR removing VERSION_NUMBER column: || SQLERRM;
      RAISE;
  END;
  
  PROMPT Removing LAST_MODIFIED_DATE column...
  
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN LAST_MODIFIED_DATE';
    PROMPT LAST_MODIFIED_DATE column removed successfully.
  EXCEPTION
    WHEN column_does_not_exist THEN
      PROMPT LAST_MODIFIED_DATE column does not exist, skipping...
    WHEN OTHERS THEN
      PROMPT ERROR removing LAST_MODIFIED_DATE column: || SQLERRM;
      RAISE;
  END;
  
  PROMPT Removing LAST_MODIFIED_BY column...
  
  BEGIN
    EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE DROP COLUMN LAST_MODIFIED_BY';
    PROMPT LAST_MODIFIED_BY column removed successfully.
  EXCEPTION
    WHEN column_does_not_exist THEN
      PROMPT LAST_MODIFIED_BY column does not exist, skipping...
    WHEN OTHERS THEN
      PROMPT ERROR removing LAST_MODIFIED_BY column: || SQLERRM;
      RAISE;
  END;
  
END;
/

-- Verification
PROMPT ============================================================
PROMPT ROLLBACK VERIFICATION
PROMPT ============================================================
PROMPT

-- Verify columns were removed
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
  
  IF v_version_col = 0 AND v_modified_date_col = 0 AND v_modified_by_col = 0 THEN
    PROMPT Column verification: ALL COLUMNS REMOVED SUCCESSFULLY;
  ELSE
    PROMPT WARNING: Some columns may not have been removed:;
    IF v_version_col > 0 THEN
      PROMPT - VERSION_NUMBER column still exists;
    END IF;
    IF v_modified_date_col > 0 THEN
      PROMPT - LAST_MODIFIED_DATE column still exists;
    END IF;
    IF v_modified_by_col > 0 THEN
      PROMPT - LAST_MODIFIED_BY column still exists;
    END IF;
  END IF;
END;
/

-- Verify trigger was removed
DECLARE
  v_trigger_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_trigger_count
  FROM USER_TRIGGERS
  WHERE TRIGGER_NAME = 'G_LOCK_FILE_VERSION_TRG';
  
  IF v_trigger_count = 0 THEN
    PROMPT Trigger verification: G_LOCK_FILE_VERSION_TRG REMOVED SUCCESSFULLY;
  ELSE
    PROMPT WARNING: G_LOCK_FILE_VERSION_TRG trigger still exists;
  END IF;
END;
/

-- Verify stored procedures were removed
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
  
  IF v_function_count = 0 AND v_proc_count = 0 THEN
    PROMPT Stored procedure verification: ALL PROCEDURES REMOVED SUCCESSFULLY;
  ELSE
    PROMPT WARNING: Some stored procedures may still exist:;
    IF v_function_count > 0 THEN
      PROMPT - CHECK_LOCK_VERSION_CONFLICT function still exists;
    END IF;
    IF v_proc_count > 0 THEN
      PROMPT - Some procedures (GET_LOCK_VERSION_INFO, RESOLVE_LOCK_CONFLICT) still exist;
    END IF;
  END IF;
END;
/

-- Final status report
PROMPT
PROMPT ============================================================
PROMPT ROLLBACK COMPLETED
PROMPT ============================================================
PROMPT
PROMPT Rollback completed at:
SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') as ROLLBACK_END FROM DUAL;
PROMPT
PROMPT Summary of changes reverted:
PROMPT - Removed VERSION_NUMBER column from G_LOCK_FILE
PROMPT - Removed LAST_MODIFIED_DATE column from G_LOCK_FILE  
PROMPT - Removed LAST_MODIFIED_BY column from G_LOCK_FILE
PROMPT - Dropped G_LOCK_FILE_VERSION_TRG trigger
PROMPT - Dropped CHECK_LOCK_VERSION_CONFLICT function
PROMPT - Dropped GET_LOCK_VERSION_INFO procedure
PROMPT - Dropped RESOLVE_LOCK_CONFLICT procedure
PROMPT
PROMPT IMPORTANT: 
PROMPT 1. All version history data has been permanently lost
PROMPT 2. Application code using optimistic locking will need to be reverted
PROMPT 3. The G_LOCK_FILE table is now back to its original structure
PROMPT 4. Monitor applications for any errors related to missing columns
PROMPT
PROMPT ============================================================

EXIT;