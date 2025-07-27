/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/22/2025
   versions: 10.19.2
      issue: 2294711, 2375853
       desc: Add RI_QUALITY_ACTIVITY to SR_VENDOR_RATE_ACTIVITY, G_VENDOR and G_VENDOR_HIST table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cex int;
DECLARE @tex int;
SELECT @filename = 'm250522a';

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

    -- Add RI_QUALITY_ACTIVITY column to SR_VENDOR_RATE_ACTIVITY table
    SET @tex = dbo.tableExists('SR_VENDOR_RATE_ACTIVITY');
	SET @cex = dbo.columnExists('SR_VENDOR_RATE_ACTIVITY', 'RI_QUALITY_ACTIVITY');
	
	IF @tex > 0 AND @cex > 0
	BEGIN
		UPDATE SR_VENDOR_RATE_ACTIVITY
        SET RI_QUALITY_ACTIVITY = 'Q',
            RI_ACTIVITY = 'N'
        WHERE RI_ACTIVITY = 'Q';
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table SR_VENDOR_RATE_ACTIVITY does not exist.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;
    ELSE IF @cex <= 0
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY does not exist in Table SR_VENDOR_RATE_ACTIVITY.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR table
    SET @tex = dbo.tableExists('G_VENDOR');
	SET @cex = dbo.columnExists('G_VENDOR', 'RI_QUALITY_ACTIVITY');
	
	IF @tex > 0 AND @cex > 0
	BEGIN
		UPDATE SR_VENDOR_RATE_ACTIVITY
        SET RI_QUALITY_ACTIVITY = 'Q',
            RI_ACTIVITY = 'N'
        WHERE RI_ACTIVITY = 'Q';
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR does not exist.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;
    ELSE IF @cex <= 0
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY does not exist in Table G_VENDOR.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR_HIST table
    SET @tex = dbo.tableExists('G_VENDOR_HIST');
	SET @cex = dbo.columnExists('G_VENDOR_HIST', 'RI_QUALITY_ACTIVITY');
	
	IF @tex > 0 AND @cex > 0
	BEGIN
		UPDATE SR_VENDOR_RATE_ACTIVITY
        SET RI_QUALITY_ACTIVITY = 'Q',
            RI_ACTIVITY = 'N'
        WHERE RI_ACTIVITY = 'Q';
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR_HIST does not exist.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;
    ELSE IF @cex <= 0
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY does not exist in Table G_VENDOR_HIST.';
        DELETE FROM SQL_UPDATE WHERE UPDATE_FILENAME=@filename;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO