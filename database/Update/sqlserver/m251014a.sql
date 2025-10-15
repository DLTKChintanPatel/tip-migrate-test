/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Development
       date: 10/14/2025
   versions: 10.19.6
      issue: BUG-2499125
       desc: Add tsQualitativeAnalysis to AC_MENU_WEB for Menu Item Access support in Supplier Master module
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @nextMenuId int;
SELECT @filename = 'm251014a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';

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

    -- Check if tsQualitativeAnalysis already exists in AC_MENU_WEB
    IF NOT EXISTS (SELECT 1 FROM AC_MENU_WEB WHERE MENU_ITEM = 'tsQualitativeAnalysis' AND MODULE_TYPE = 'SR')
    BEGIN
        -- Get the next available MENU_ID
        SELECT @nextMenuId = ISNULL(MAX(MENU_ID), 0) + 1 FROM AC_MENU_WEB;

        -- Insert the Qualitative Analysis tab entry for Menu Item Access support
        INSERT INTO AC_MENU_WEB (MENU_ID, MENU_ITEM, MENU_ITEM_DESC, MENU_TYPE, MODULE_TYPE, PARENT_MENU_ID, MODULE_SEQ)
        VALUES (@nextMenuId, 'tsQualitativeAnalysis', 'Qualitative Analysis', 'T', 'SR', 7, 17);

        PRINT 'Inserted tsQualitativeAnalysis into AC_MENU_WEB table with MENU_ID: ' + CAST(@nextMenuId AS VARCHAR(10));
    END;
    ELSE
    BEGIN
        PRINT 'tsQualitativeAnalysis already exists in AC_MENU_WEB table, skipping';
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
