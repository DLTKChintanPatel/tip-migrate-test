/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/16/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Add RESPONSIBLE_USER column to NCLINE, NCLINE_HIST, NCLINE_C, NCLINE_C_HIST, NCLINE_CLS, NCLINE_CLS_HIST, NCLINE_D and NCLINE_D_HIST.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o221121a';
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

		-- Updating NCLINE and NCLINE_HIST tables --

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NCLINE ADD RESPONSIBLE_USER VARCHAR2(8 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NCLINE_HIST ADD RESPONSIBLE_USER VARCHAR2(8 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		
		
		
		-- Updating NC_TYPE_EXT and NC_TYPE_EXT_HIST tables --
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_EXT ADD VALIDATE_RESPONSIBLE_USER VARCHAR2(1 CHAR) DEFAULT (''O'') NOT NULL';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_EXT_HIST ADD VALIDATE_RESPONSIBLE_USER VARCHAR2(1 CHAR) DEFAULT (''O'') NOT NULL';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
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
