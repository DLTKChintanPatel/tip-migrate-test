/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 02/16/2024
   versions: 10.18
      issue: 2085370
       desc: Change DATE_MODIFIED column's data type to DATETIME2 in the IM_MATERIAL_ALLOCATION table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'o240216a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	SET @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'DATE_MODIFIED');
	IF @ex > 0
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ALTER COLUMN DATE_MODIFIED DATETIME2(3);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
