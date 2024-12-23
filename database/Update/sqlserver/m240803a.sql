/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/03/2024
   versions: 10.18.4
      issue: 2148692
       desc: Add ORIGINATING_BUSINESS_UNIT column in the DM_WHERE_USED table.
*/

DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;
SELECT @filename = 'm240803a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.4';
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

    SET @ex = dbo.columnExists('DM_WHERE_USED', 'ORIGINATING_BUSINESS_UNIT');
    IF @ex < 1
    BEGIN
        ALTER TABLE DM_WHERE_USED ADD ORIGINATING_BUSINESS_UNIT NVARCHAR(3);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
