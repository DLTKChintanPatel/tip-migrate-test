/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/08/2025
   versions: 10.19.2
      issue: 2366964
       desc: Add menu item access record for "FME -> Notification Template, and RSK -> Notification Template".
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;

SELECT @filename = 'm250508a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.2';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	SELECT @cnt = COUNT(*) FROM AC_MENU_WEB WHERE MENU_ID = 1165;
	IF @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1165, 'FME', 17, 1111, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE');
    END;
	
	SELECT @cnt = COUNT(*) FROM AC_MENU_WEB WHERE MENU_ID = 1166;
	IF @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1166, 'RSK', 116, 1124, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE');
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO