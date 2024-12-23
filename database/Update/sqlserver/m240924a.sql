/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/24/2024
   versions: 10.19
      issue: 2240124
       desc: 
            - Add REVISION column to G_ITEM_MASTER, G_ITEM_MASTER_REL_SEGMENT, G_ALT_ITEM, G_PN_TO_OPERATION tables.
            - Add REVISION, WHO_MODIFIED, and DATE_MODIFIED columns to G_ITEM_MASTER_INT_CONTROL table.
*/

DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;

SELECT @filename = 'm240924a';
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

    SET @ex = dbo.columnExists('G_ITEM_MASTER', 'REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ITEM_MASTER ADD REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_ITEM_MASTER_REL_SEGMENT', 'REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ADD REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_ALT_ITEM', 'REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ALT_ITEM ADD REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_PN_TO_OPERATION', 'REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_PN_TO_OPERATION ADD REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'REVISION');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD REVISION NUMERIC(10, 0) DEFAULT 1 WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'WHO_MODIFIED');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD WHO_MODIFIED NVARCHAR(8) DEFAULT 'system' WITH VALUES;
    END;

    SET @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'DATE_MODIFIED');
    IF @ex < 1
    BEGIN
        ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD DATE_MODIFIED DATETIME DEFAULT GETDATE() WITH VALUES;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
