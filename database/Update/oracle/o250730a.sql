/*
  Filename:     o250730a.sql
  Package:      Database Update for Oracle
  Purpose:      Add optimistic locking columns to G_LOCK_FILE table
  Version:      TIP 5.x
  Author:       Database Schema Enhancement Agent
  Date:         July 30, 2025
  
  Description:  Enhance G_LOCK_FILE table with optimistic locking support
                to prevent concurrent user conflicts (Ticket: 2224393)
                
  Changes:      
  - Add VERSION_NUMBER column for optimistic locking
  - Add LAST_MODIFIED_DATE column for audit trail
  - Add LAST_MODIFIED_BY column for audit trail
  
  Dependencies: G_LOCK_FILE table must exist
  
  DB Impact:    Schema change - adds 3 new columns
  App Impact:   Backward compatible - all new columns have defaults
*/

PROMPT
PROMPT ===============================================
PROMPT Add optimistic locking columns to G_LOCK_FILE
PROMPT ===============================================
PROMPT

DECLARE
	column_exists_exception EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists_exception, -01430);
	
	table_does_not_exist EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_does_not_exist, -00942);
	
	invalid_identifier EXCEPTION;
	PRAGMA EXCEPTION_INIT(invalid_identifier, -00904);
	
BEGIN
	PROMPT Adding VERSION_NUMBER column to G_LOCK_FILE...
	
	BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD VERSION_NUMBER NUMBER(10,0) DEFAULT 1 NOT NULL';
		PROMPT VERSION_NUMBER column added successfully.
	EXCEPTION
		WHEN column_exists_exception THEN
			PROMPT VERSION_NUMBER column already exists, skipping...
		WHEN table_does_not_exist THEN
			PROMPT ERROR: G_LOCK_FILE table does not exist!
			RAISE;
		WHEN OTHERS THEN
			PROMPT ERROR adding VERSION_NUMBER column: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Adding LAST_MODIFIED_DATE column to G_LOCK_FILE...
	
	BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD LAST_MODIFIED_DATE TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL';
		PROMPT LAST_MODIFIED_DATE column added successfully.
	EXCEPTION
		WHEN column_exists_exception THEN
			PROMPT LAST_MODIFIED_DATE column already exists, skipping...
		WHEN OTHERS THEN
			PROMPT ERROR adding LAST_MODIFIED_DATE column: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Adding LAST_MODIFIED_BY column to G_LOCK_FILE...
	
	BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE G_LOCK_FILE ADD LAST_MODIFIED_BY VARCHAR2(8 CHAR)';
		PROMPT LAST_MODIFIED_BY column added successfully.
	EXCEPTION
		WHEN column_exists_exception THEN
			PROMPT LAST_MODIFIED_BY column already exists, skipping...
		WHEN OTHERS THEN
			PROMPT ERROR adding LAST_MODIFIED_BY column: || SQLERRM;
			RAISE;
	END;
	
	PROMPT Initializing existing records with default values...
	
	BEGIN
		-- Initialize LAST_MODIFIED_BY for existing records
		EXECUTE IMMEDIATE '
			UPDATE G_LOCK_FILE 
			SET LAST_MODIFIED_BY = LOCK_BY 
			WHERE LAST_MODIFIED_BY IS NULL AND LOCK_BY IS NOT NULL';
		
		PROMPT Updated || SQL%ROWCOUNT || ' existing records with LAST_MODIFIED_BY values.';
		COMMIT;
	EXCEPTION
		WHEN OTHERS THEN
			PROMPT ERROR initializing existing records: || SQLERRM;
			ROLLBACK;
			RAISE;
	END;
	
END;
/

PROMPT
PROMPT =============================================
PROMPT G_LOCK_FILE optimistic locking enhancement
PROMPT completed successfully.
PROMPT =============================================
PROMPT