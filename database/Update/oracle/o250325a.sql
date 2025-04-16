/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/25/2025
   versions: 10.19
      issue: 2350575
       desc: Sync GtMasterUsage with old RiToolUsage data.
*/


DECLARE 
	filename VARCHAR(10);
 	res NUMBER;
	
BEGIN
	filename := 'o250325a';
	res := update_begin_step(filename, '10.19');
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
			-- This script is only a placeholder.
			-- Actual logic has been implemented in DBUpdater code.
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