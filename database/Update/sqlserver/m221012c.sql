/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/12/2022
   versions: 10.0.0.17
      issue: TWJ-8214
       desc: Adding new column LOCATION_CODE in TCM_INVENTORY and TCM_INVENTORY_HIST table.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm221012c';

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
	SET @ex = dbo.columnExists('TCM_INVENTORY', 'LOCATION_CODE');
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD LOCATION_CODE NVARCHAR(60);
	END;
	
	SET @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'LOCATION_CODE');
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_HIST ADD LOCATION_CODE NVARCHAR(60);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
