/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 05/19/2023
    versions: 10.0.0.17
    issue: TWJ-9525
    desc: Update SHELF_LIFE_CALC_DATE_TYPE Of G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST for existing parts
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230519b1';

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
		UPDATE G_ITEM_MASTER_EXT SET SHELF_LIFE_CALC_DATE_TYPE = 'M' WHERE REQUIRE_MANUFACTURE_DATE = 'T';
	END;

	SET @ex = dbo.columnExists('TCM_INVENTORY', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex = 1
	BEGIN
		UPDATE TCM_INVENTORY 
		SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
		WHERE PART_NUMBER IN (SELECT G_ITEM_MASTER_EXT.PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE = 'M' AND 
		(G_ITEM_MASTER_EXT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT OR
		G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (SELECT G_BUSINESS_UNIT.PARENT_BU FROM G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT AND G_BUSINESS_UNIT.PARENT_BU IS NOT NULL)));
	END

	SET @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex = 1
	BEGIN
		UPDATE TCM_INVENTORY_HIST 
		SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
		WHERE PART_NUMBER IN (SELECT G_ITEM_MASTER_EXT.PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE = 'M' AND 
		(G_ITEM_MASTER_EXT.BUSINESS_UNIT = TCM_INVENTORY_HIST.BUSINESS_UNIT OR
		G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (SELECT G_BUSINESS_UNIT.PARENT_BU FROM G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = TCM_INVENTORY_HIST.BUSINESS_UNIT AND G_BUSINESS_UNIT.PARENT_BU IS NOT NULL)));
	END
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
