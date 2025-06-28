/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-9581
       desc: Add WORKFLOW and READ_ONLY column to G_LOGGED_IN_USERS table, 
		     WORKFLOW column to G_AUDIT_HOURLY_CNT table,
			 READONLY column to G_AUDIT table
			
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o230522a';
	res := update_begin_step(filename, '10.0.0.17');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_LOGGED_IN_USERS ADD WORKFLOW VARCHAR2(8 CHAR)';
			EXCEPTION
				WHEN column_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_LOGGED_IN_USERS ADD READ_ONLY VARCHAR2(1 CHAR)';
			EXCEPTION
				WHEN column_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_AUDIT_HOURLY_CNT ADD WORKFLOW VARCHAR2(1 CHAR)';
			EXCEPTION
				WHEN column_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE G_AUDIT ADD READ_ONLY VARCHAR2(1 CHAR)';
			EXCEPTION
				WHEN column_exists THEN NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;

	END;
	
	END IF;
END;
/
EXIT;

