/*
    Dev_Sql Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/07/2023
   versions: 10.19
      issue: 2069300
       desc: Add DFLT_ITEM_TYPE column in the G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;
SELECT @filename = 'm240701a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'DFLT_ITEM_TYPE');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD DFLT_ITEM_TYPE NVARCHAR(1) DEFAULT 'E' WITH VALUES NOT NULL;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO