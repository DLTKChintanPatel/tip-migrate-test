/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Wasim Shaikh
       date: 10/14/2025
   versions: 10.20
      issue: BUG-2499125
       desc: Add tsQualitativeAnalysis to AC_MENU_WEB for Menu Item Access support in Supplier Master module
*/

set serveroutput on;

DECLARE
	filename varchar(10);
	res NUMBER;
	nextMenuId NUMBER;
	recordExists NUMBER;

BEGIN
	filename := 'o251014a';
	res := update_begin_step(filename, '10.19.6');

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

		-- Check if tsQualitativeAnalysis already exists in AC_MENU_WEB
		SELECT COUNT(*) INTO recordExists
		FROM AC_MENU_WEB
		WHERE MENU_ITEM = 'tsQualitativeAnalysis' AND MODULE_TYPE = 'SR';

		IF recordExists = 0 THEN
		BEGIN
			-- Get the next available MENU_ID
			SELECT NVL(MAX(MENU_ID), 0) + 1 INTO nextMenuId FROM AC_MENU_WEB;

			-- Insert the Qualitative Analysis tab entry for Menu Item Access support
			INSERT INTO AC_MENU_WEB (MENU_ID, MENU_ITEM, MENU_ITEM_DESC, MENU_TYPE, MODULE_TYPE, PARENT_MENU_ID, MODULE_SEQ)
			VALUES (nextMenuId, 'tsQualitativeAnalysis', 'Qualitative Analysis', 'T', 'SR', 7, 17);

			dbms_output.put_line('Inserted tsQualitativeAnalysis into AC_MENU_WEB table with MENU_ID: ' || nextMenuId);
		END;
		ELSE
		BEGIN
			dbms_output.put_line('tsQualitativeAnalysis already exists in AC_MENU_WEB table, skipping');
		END;
		END IF;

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
