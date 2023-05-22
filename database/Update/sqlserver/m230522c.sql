/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-9446
       desc: 1. Add LL_HOST_LAST_MODIFIED_DATE column to STG_BOM_LOWER table
             2. Add LAST_MODIFIED_DATE column to SN_BOM_LOWER table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230522c';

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
	SET @ex = dbo.columnExists('STG_BOM_LOWER', 'LL_HOST_LAST_MODIFIED_DATE');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_BOM_LOWER ADD LL_HOST_LAST_MODIFIED_DATE datetime;
	END;

    SET @ex = dbo.columnExists('SN_BOM_LOWER', 'LAST_MODIFIED_DATE');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE SN_BOM_LOWER ADD LAST_MODIFIED_DATE datetime;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
