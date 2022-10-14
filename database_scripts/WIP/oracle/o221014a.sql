/*
    Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-6421
       desc: Add PROCESS_CODE, PART_GROUP, COMM_CODE  columns to AM_RESULT and AM_RESULT_HIST table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o221014a';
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
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT ADD PROCESS_CODE VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT ADD PART_GROUP VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT ADD COMM_CODE VARCHAR2(81 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT_HIST ADD PROCESS_CODE VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT_HIST ADD PART_GROUP VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE AM_RESULT_HIST ADD COMM_CODE VARCHAR2(81 CHAR)';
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
