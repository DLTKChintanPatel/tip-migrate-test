/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 04/27/2023
    versions: 10.0.0.17
    issue: TWJ-9525
    desc: Update SHELF_LIFE_CALC_DATE_TYPE Of G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST for existing parts
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230427DX';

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
	SET @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex = 1
	BEGIN
		UPDATE G_ITEM_MASTER_EXT SET SHELF_LIFE_CALC_DATE_TYPE = 'T' WHERE REQUIRE_MANUFACTURE_DATE = 'M';
	END;

	SET @ex = dbo.columnExists('TCM_INVENTORY', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex = 1
	BEGIN
		UPDATE TCM_INVENTORY 
		SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
		WHERE PART_NUMBER IN (SELECT PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE SHELF_LIFE_CALC_DATE_TYPE = 'M');
	END

	SET @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex = 1
	BEGIN
		UPDATE TCM_INVENTORY_HIST 
		SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
		WHERE PART_NUMBER IN (SELECT PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE SHELF_LIFE_CALC_DATE_TYPE = 'M');
	END
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
