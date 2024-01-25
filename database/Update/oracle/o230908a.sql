/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis Solutions
   date: 09/08/2023
   versions: 10.0.0.17
   issue: 1980511
   desc: Update G_OPERATION_EXT set ALLOW_PROCESS_PRERELEASE_TCM to 'F' where ALLOW_PROCESS_PRERELEASE_TCM is null
*/ 

DECLARE 
	filename varchar(10);
	res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o230908a';
	res := update_BEGIN_step(filename, '10.0.0.17');
	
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
			 UPDATE G_OPERATION_EXT SET ALLOW_PROCESS_PRERELEASE_TCM = 'F' WHERE ALLOW_PROCESS_PRERELEASE_TCM IS NULL;
			 EXCEPTION
			 WHEN column_not_exists THEN
		     NULL;
		END;
        
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_END_step(filename);
		COMMIT;

	END;
	
	END IF;
END;
/
EXIT;
