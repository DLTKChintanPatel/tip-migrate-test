/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/20/2025
   versions: 10.19.2
      issue: 2294711, 2375853
       desc: Add RI_QUALITY_ACTIVITY to SR_VENDOR_RATE_ACTIVITY, G_VENDOR and G_VENDOR_HIST table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cex int;
DECLARE @tex int;
SELECT @filename = 'm250520b';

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
	
	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD RI_QUALITY_ACTIVITY NVARCHAR(1);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table SR_VENDOR_RATE_ACTIVITY does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY already exists in Table SR_VENDOR_RATE_ACTIVITY.';
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR table
    SET @tex = dbo.tableExists('G_VENDOR');
	SET @cex = dbo.columnExists('G_VENDOR', 'RI_QUALITY_ACTIVITY');
	
	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE G_VENDOR ADD RI_QUALITY_ACTIVITY NVARCHAR(1);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY already exists in Table G_VENDOR.';
    END;

    -- Add RI_QUALITY_ACTIVITY column to G_VENDOR_HIST table
    SET @tex = dbo.tableExists('G_VENDOR_HIST');
	SET @cex = dbo.columnExists('G_VENDOR_HIST', 'RI_QUALITY_ACTIVITY');
	
	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE G_VENDOR_HIST ADD RI_QUALITY_ACTIVITY NVARCHAR(1);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR_HIST does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column RI_QUALITY_ACTIVITY already exists in Table G_VENDOR_HIST.';
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO