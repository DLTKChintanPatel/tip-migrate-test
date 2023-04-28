/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 04/26/2023
    versions: 10.0.0.17
    issue: TWJ-9525
    desc: Add SHELF_LIFE_CALC_DATE_TYPE to G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230426DX';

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
	IF @ex < 1
	BEGIN
		ALTER TABLE G_ITEM_MASTER_EXT ADD SHELF_LIFE_CALC_DATE_TYPE NVARCHAR(1) DEFAULT 'I' NOT NULL;
	END;

	SET @ex = dbo.columnExists('TCM_INVENTORY', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_CALC_DATE_TYPE NVARCHAR(1) DEFAULT 'I' NOT NULL;
	END;

	SET @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SHELF_LIFE_CALC_DATE_TYPE');	
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_CALC_DATE_TYPE NVARCHAR(1) DEFAULT 'I' NOT NULL;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
