/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/17/2022
   versions: 10.0.0.17
   issue: TWJ-8083
   desc:  Create new table TCM_EXCLUDED_LOCATION_CODE
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
  
BEGIN
	filename := 'o220617c';
	res := update_begin_step(filename, '10.0.0.17');

	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(concat('skipped ', filename));
		RETURN;
	END;

	ELSE
	BEGIN
		dbms_output.put_line(concat('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		BEGIN
			EXECUTE IMMEDIATE 
				'CREATE TABLE TCM_EXCLUDED_LOCATION_CODE (
					LOCATE_CODE VARCHAR2(60 CHAR) NOT NULL,
					REVISION NUMBER(10,0) NOT NULL,
					BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
					CONSTRAINT TCM_EXCLUDED_LOCATION_CODE_PK PRIMARY KEY (LOCATE_CODE, REVISION, BUSINESS_UNIT)
				)';
			EXCEPTION
				WHEN object_exists THEN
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