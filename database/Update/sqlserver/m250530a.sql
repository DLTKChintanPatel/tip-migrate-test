/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/30/2025
   versions: 10.19.2
      issue: 2125496, 2397545
       desc: Add IS_LOGGED_IN to G_AUDIT table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cex int;
DECLARE @tex int;
SELECT @filename = 'm250530a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.2';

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

    -- Add IS_LOGGED_IN column to G_AUDIT table
    SET @tex = dbo.tableExists('G_AUDIT');
	SET @cex = dbo.columnExists('G_AUDIT', 'IS_LOGGED_IN');
	
	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE G_AUDIT ADD IS_LOGGED_IN NVARCHAR(1);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_AUDIT does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column IS_LOGGED_IN already exists in Table G_AUDIT.';
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO