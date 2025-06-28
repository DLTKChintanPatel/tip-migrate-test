/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/22/2023
   versions: 10.18
      issue: 2026479
       desc: Rename "Inspection Type" Q_FIELD to "Default Inspection Type".
			 Add "Default Inspection Type" quick find field for IP Inspection screen.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o231222a';
	res := update_begin_step(filename, '10.18');
	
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
			UPDATE Q_FIELD SET DISPLAY_KEY = 'DEFAULT_INSPECTION_TYPE' WHERE ID = 518;
		END;
		
		BEGIN
			INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
			VALUES ('IP', 518, 7, 'ipType', NULL, NULL);
			EXCEPTION 
				WHEN DUP_VAL_ON_INDEX THEN NULL;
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