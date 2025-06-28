/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/11/2024
   versions: 10.19
      issue: 2240130
       desc: Add the DOC_REVISION column to the IM_CUSTOM_DATA table.
*/

DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;

SELECT @filename = 'm241011a';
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

    SET @ex = dbo.columnExists('IM_CUSTOM_DATA', 'DOC_REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE IM_CUSTOM_DATA ADD DOC_REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
