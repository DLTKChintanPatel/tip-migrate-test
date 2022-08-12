/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 08/10/2022
   versions: 10.0.0.17
      issue: TWJ-8331
       desc: Add Values to SN_TRANS_SPEC_INST_REL.ORG_BUSINESS_UNIT
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o220810b';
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
			EXECUTE IMMEDIATE 'UPDATE SN_TRANS_SPEC_INST_REL SET ORG_BUSINESS_UNIT = BUSINESS_UNIT;';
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
