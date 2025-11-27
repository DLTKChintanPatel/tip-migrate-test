/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Aayush
       date: 08/28/2025
   versions: 10.19.5
      issue: 2379897
       desc: Update warnIpCantComplete to dropdown instead of true/false
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o250828a';
	res := update_begin_step(filename, '10.19.5');
	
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
				UPDATE IP_TYPE SET WARN_IP_CANT_COMPLETE = 'N' WHERE WARN_IP_CANT_COMPLETE = 'F';
				UPDATE IP_TYPE SET WARN_IP_CANT_COMPLETE = 'P' WHERE WARN_IP_CANT_COMPLETE = 'T';
			
				EXCEPTION
					WHEN column_not_exists THEN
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