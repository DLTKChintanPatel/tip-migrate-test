/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/08/2025
   versions: 10.19.2
      issue: 2366964
       desc: Add menu item access record for "FME -> Notification Template, and RSK -> Notification Template".
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o250508a';
	res := update_begin_step(filename, '10.19.2');
	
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
			VALUES (1165, 'FME', 17, 1111, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE');
			EXCEPTION 
				WHEN DUP_VAL_ON_INDEX THEN NULL;
		END;
		
		BEGIN
			INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
			VALUES (1166, 'RSK', 116, 1124, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE');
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