/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/10/2022
   versions: 10.0.0.17
      issue: TWJ-8226
       desc: Adding menu item for IP Lot Cretification Letter
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;
SELECT @filename = 'm221110b';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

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
	
	SELECT @cnt = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1160;
    IF @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1160, 'IP', 10, 1092, 'F', 'frmIpLotCertificationLetterRpt', 'LOT_CERTIFICATION_LETTER');
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
