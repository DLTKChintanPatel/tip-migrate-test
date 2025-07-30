/*
  Filename:     o250730b.sql
  Package:      Database Update for Oracle
  Purpose:      Create triggers for G_LOCK_FILE optimistic locking
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Create database triggers to automatically manage version
                numbers and timestamps for optimistic locking in G_LOCK_FILE
                
  Changes:      
  - Create G_LOCK_FILE_VERSION_TRG trigger for version management
  - Handle automatic version increment on updates
  - Manage LAST_MODIFIED_DATE automatic updates
  - Set LAST_MODIFIED_BY if not explicitly provided
  
  Dependencies: G_LOCK_FILE table with VERSION_NUMBER, LAST_MODIFIED_DATE, 
                LAST_MODIFIED_BY columns must exist (run o250730a.sql first)
  
  DB Impact:    Creates database trigger
  App Impact:   Transparent - automatic version management
*/

PROMPT
PROMPT ==============================================
PROMPT Creating G_LOCK_FILE optimistic locking trigger
PROMPT ==============================================
PROMPT

DECLARE
	trigger_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(trigger_exists, -00955);
	
	table_does_not_exist EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_does_not_exist, -00942);
	
	invalid_identifier EXCEPTION;
	PRAGMA EXCEPTION_INIT(invalid_identifier, -00904);
	
BEGIN
	PROMPT Dropping existing G_LOCK_FILE_VERSION_TRG trigger if exists...
	
	BEGIN
		EXECUTE IMMEDIATE 'DROP TRIGGER G_LOCK_FILE_VERSION_TRG';
		PROMPT Existing trigger dropped.
	EXCEPTION
		WHEN OTHERS THEN
			PROMPT No existing trigger to drop.
	END;
	
	PROMPT Creating G_LOCK_FILE_VERSION_TRG trigger...
	
	BEGIN
		EXECUTE IMMEDIATE '
		CREATE OR REPLACE TRIGGER G_LOCK_FILE_VERSION_TRG
		  BEFORE UPDATE ON G_LOCK_FILE
		  FOR EACH ROW
		BEGIN
		  -- Increment version number on update (optimistic locking)
		  :NEW.VERSION_NUMBER := NVL(:OLD.VERSION_NUMBER, 0) + 1;
		  
		  -- Update last modified timestamp
		  :NEW.LAST_MODIFIED_DATE := CURRENT_TIMESTAMP;
		  
		  -- Set last modified by if not explicitly provided
		  -- Priority: explicitly set value > LOCK_BY > OLD value
		  IF :NEW.LAST_MODIFIED_BY IS NULL THEN
		    :NEW.LAST_MODIFIED_BY := COALESCE(:NEW.LOCK_BY, :OLD.LAST_MODIFIED_BY);
		  END IF;
		  
		  -- Audit log for version changes (optional debug)
		  /*
		  INSERT INTO G_AUDIT_LOG (
		    TABLE_NAME, 
		    RECORD_ID, 
		    OLD_VERSION, 
		    NEW_VERSION, 
		    MODIFIED_BY, 
		    MODIFIED_DATE
		  ) VALUES (
		    ''G_LOCK_FILE'',
		    :NEW.G_LOCK_FILE_PK,
		    :OLD.VERSION_NUMBER,
		    :NEW.VERSION_NUMBER,
		    :NEW.LAST_MODIFIED_BY,
		    CURRENT_TIMESTAMP
		  );
		  */
		END;';
		
		PROMPT G_LOCK_FILE_VERSION_TRG trigger created successfully.
		
	EXCEPTION
		WHEN table_does_not_exist THEN
			PROMPT ERROR: G_LOCK_FILE table does not exist!
			RAISE;
		WHEN invalid_identifier THEN
			PROMPT ERROR: Required columns (VERSION_NUMBER, LAST_MODIFIED_DATE, LAST_MODIFIED_BY) do not exist!
			PROMPT Please run o250730a.sql first to add the required columns.
			RAISE;
		WHEN OTHERS THEN
			PROMPT ERROR creating trigger: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Testing trigger functionality...
	
	BEGIN
		-- Test if trigger works correctly
		DECLARE
			v_test_pk NUMBER;
			v_version_before NUMBER;
			v_version_after NUMBER;
		BEGIN
			-- Find a test record
			SELECT G_LOCK_FILE_PK, VERSION_NUMBER 
			INTO v_test_pk, v_version_before
			FROM G_LOCK_FILE 
			WHERE ROWNUM = 1;
			
			-- Update the record to test trigger
			UPDATE G_LOCK_FILE 
			SET RECORD_LOCKED = RECORD_LOCKED  -- No-op update to test trigger
			WHERE G_LOCK_FILE_PK = v_test_pk;
			
			-- Check if version was incremented
			SELECT VERSION_NUMBER 
			INTO v_version_after
			FROM G_LOCK_FILE 
			WHERE G_LOCK_FILE_PK = v_test_pk;
			
			IF v_version_after = v_version_before + 1 THEN
				PROMPT Trigger test PASSED: Version incremented from || v_version_before || ' to ' || v_version_after;
			ELSE
				PROMPT Trigger test FAILED: Version should be || (v_version_before + 1) || ' but got ' || v_version_after;
			END IF;
			
			-- Rollback test changes
			ROLLBACK;
			
		EXCEPTION
			WHEN NO_DATA_FOUND THEN
				PROMPT Trigger test skipped: No test data available in G_LOCK_FILE table.
			WHEN OTHERS THEN
				PROMPT Trigger test encountered error: || SQLERRM;
				ROLLBACK;
		END;
	END;
	
END;
/

PROMPT
PROMPT =============================================
PROMPT G_LOCK_FILE optimistic locking trigger
PROMPT created successfully.
PROMPT =============================================
PROMPT