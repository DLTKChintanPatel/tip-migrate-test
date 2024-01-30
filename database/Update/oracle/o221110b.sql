/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/10/2022
   versions: 10.0.0.17
      issue: TWJ-8226
       desc: Adding menu item for IP Lot Cretification Letter
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o221110b';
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
			INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
			VALUES (1160, 'IP', 10, 1092, 'F', 'frmIpLotCertificationLetterRpt', 'LOT_CERTIFICATION_LETTER');
			EXCEPTION 
				WHEN DUP_VAL_ON_INDEX THEN 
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