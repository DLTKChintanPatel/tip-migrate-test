/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 09/24/2025
   versions: 10.19.6
      issue: TFS-2331817
       desc: Add new grid columns for enhanced TCM requalification modal (JMW-0001.15)
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cex int;
DECLARE @tex int;
SELECT @filename = 'm250924a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.6';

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

    -- Add MECHANICAL_LIFE_MINUTES column to TCM_INVENTORY table
    SET @tex = dbo.tableExists('TCM_INVENTORY');
	SET @cex = dbo.columnExists('TCM_INVENTORY', 'MECHANICAL_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD MECHANICAL_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0;
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column MECHANICAL_LIFE_MINUTES already exists in Table TCM_INVENTORY.';
    END;

    -- Add HANDLING_LIFE_MINUTES column to TCM_INVENTORY table
    SET @tex = dbo.tableExists('TCM_INVENTORY');
	SET @cex = dbo.columnExists('TCM_INVENTORY', 'HANDLING_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0;
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column HANDLING_LIFE_MINUTES already exists in Table TCM_INVENTORY.';
    END;

    -- Add STAGING_LIFE_MINUTES column to TCM_INVENTORY table
    SET @tex = dbo.tableExists('TCM_INVENTORY');
	SET @cex = dbo.columnExists('TCM_INVENTORY', 'STAGING_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD STAGING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0;
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column STAGING_LIFE_MINUTES already exists in Table TCM_INVENTORY.';
    END;

    -- Add ACCUMULATED_TIME column to TCM_INVENTORY table
    SET @tex = dbo.tableExists('TCM_INVENTORY');
	SET @cex = dbo.columnExists('TCM_INVENTORY', 'ACCUMULATED_TIME');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY ADD ACCUMULATED_TIME NUMERIC(10,0) DEFAULT 0;
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column ACCUMULATED_TIME already exists in Table TCM_INVENTORY.';
    END;

    -- Add extended properties (comments) to document the new columns
    IF EXISTS (SELECT * FROM sys.objects WHERE name = 'TCM_INVENTORY' AND type = 'U')
    BEGIN
        -- Add extended property for MECHANICAL_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY', 'MECHANICAL_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Mechanical Life Minutes value for enhanced requalification modal (TFS-2331817 JMW-0001.15)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'MECHANICAL_LIFE_MINUTES';
        END;

        -- Add extended property for HANDLING_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY', 'HANDLING_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Handling Life Minutes value for enhanced requalification modal (TFS-2331817 JMW-0001.15)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'HANDLING_LIFE_MINUTES';
        END;

        -- Add extended property for STAGING_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY', 'STAGING_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Staging Life Minutes value for enhanced requalification modal (TFS-2331817 JMW-0001.15)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'STAGING_LIFE_MINUTES';
        END;

        -- Add extended property for ACCUMULATED_TIME
        IF dbo.columnExists('TCM_INVENTORY', 'ACCUMULATED_TIME') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Accumulated Time calculated as Mechanical Life - Remaining Mechanical Life (TFS-2331817 JMW-0001.15)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'ACCUMULATED_TIME';
        END;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO