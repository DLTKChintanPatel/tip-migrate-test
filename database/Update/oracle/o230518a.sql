/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/18/2023
   versions: 10.0.0.17
      issue: TWJ-9552
       desc: Update Old records for newly added filed 'ISSUED_QUANTITY'.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o230518a';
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
			EXECUTE IMMEDIATE 
				'UPDATE (SELECT IM_MATERIAL_ALLOCATION.ISSUED_QUANTITY AS IQ, SN_LOWER_LEVEL.* FROM IM_MATERIAL_ALLOCATION JOIN SN_LOWER_LEVEL 
				ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK) 
				SET IQ = ISSUED_QUANTITY';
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
