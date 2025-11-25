/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 11/25/2025
   versions: 10.19.7
      issue: 1981404
       desc: Add SUBTIER_SITE_CODE column to support multiple site codes per subtier supplier
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @tex int;
DECLARE @cex int;
DECLARE @idx_exists int;
SELECT @filename = 'm251125a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.7';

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

    -- Add SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS table
    SET @tex = dbo.tableExists('G_VENDOR_SUBTIERS');
	SET @cex = dbo.columnExists('G_VENDOR_SUBTIERS', 'SUBTIER_SITE_CODE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE G_VENDOR_SUBTIERS ADD SUBTIER_SITE_CODE VARCHAR(50) NULL;
		PRINT 'Column SUBTIER_SITE_CODE added to G_VENDOR_SUBTIERS.';
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR_SUBTIERS does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column SUBTIER_SITE_CODE already exists in Table G_VENDOR_SUBTIERS.';
    END;

    -- Add SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS_HIST table
    SET @tex = dbo.tableExists('G_VENDOR_SUBTIERS_HIST');
	SET @cex = dbo.columnExists('G_VENDOR_SUBTIERS_HIST', 'SUBTIER_SITE_CODE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD SUBTIER_SITE_CODE VARCHAR(50) NULL;
		PRINT 'Column SUBTIER_SITE_CODE added to G_VENDOR_SUBTIERS_HIST.';
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table G_VENDOR_SUBTIERS_HIST does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column SUBTIER_SITE_CODE already exists in Table G_VENDOR_SUBTIERS_HIST.';
    END;

    -- Drop old unique index G_VENDOR_SUBTIERS001 if it exists
    IF EXISTS (
        SELECT 1
        FROM sys.indexes
        WHERE name = 'G_VENDOR_SUBTIERS001'
        AND object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
    )
    BEGIN
        -- Check if index has 3 columns (new version) or 2 columns (old version)
        SELECT @idx_exists = COUNT(*)
        FROM sys.index_columns ic
        JOIN sys.indexes i ON ic.object_id = i.object_id AND ic.index_id = i.index_id
        WHERE i.name = 'G_VENDOR_SUBTIERS001'
        AND i.object_id = OBJECT_ID('G_VENDOR_SUBTIERS');

        -- Only drop and recreate if it's the old 2-column version
        IF @idx_exists = 2
        BEGIN
            PRINT 'Dropping old index G_VENDOR_SUBTIERS001...';
            DROP INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS;
            PRINT 'Old index dropped.';

            -- Create new unique index including SUBTIER_SITE_CODE
            PRINT 'Creating new unique index G_VENDOR_SUBTIERS001 with SUBTIER_SITE_CODE...';
            CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001
            ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE);
            PRINT 'New unique index created successfully.';
        END;
        ELSE IF @idx_exists = 3
        BEGIN
            PRINT 'Index G_VENDOR_SUBTIERS001 already includes SUBTIER_SITE_CODE. Skipping.';
        END;
    END;
    ELSE
    BEGIN
        -- Index doesn't exist, create it with the new structure
        PRINT 'Creating unique index G_VENDOR_SUBTIERS001...';
        CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001
        ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE);
        PRINT 'Unique index created successfully.';
    END;

    -- Add extended properties (comments) to document the new columns
    IF EXISTS (SELECT * FROM sys.objects WHERE name = 'G_VENDOR_SUBTIERS' AND type = 'U')
    BEGIN
        IF dbo.columnExists('G_VENDOR_SUBTIERS', 'SUBTIER_SITE_CODE') >= 1
        BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM sys.extended_properties
                WHERE major_id = OBJECT_ID('G_VENDOR_SUBTIERS')
                AND name = 'MS_Description'
                AND minor_id = (
                    SELECT column_id FROM sys.columns
                    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
                    AND name = 'SUBTIER_SITE_CODE'
                )
            )
            BEGIN
                EXEC sys.sp_addextendedproperty
                    @name = N'MS_Description',
                    @value = N'Site code of the subtier supplier. Allows same subtier to be associated with multiple site codes for a parent supplier.',
                    @level0type = N'SCHEMA', @level0name = N'dbo',
                    @level1type = N'TABLE', @level1name = N'G_VENDOR_SUBTIERS',
                    @level2type = N'COLUMN', @level2name = N'SUBTIER_SITE_CODE';
                PRINT 'Extended property added for G_VENDOR_SUBTIERS.SUBTIER_SITE_CODE.';
            END;
        END;
    END;

    IF EXISTS (SELECT * FROM sys.objects WHERE name = 'G_VENDOR_SUBTIERS_HIST' AND type = 'U')
    BEGIN
        IF dbo.columnExists('G_VENDOR_SUBTIERS_HIST', 'SUBTIER_SITE_CODE') >= 1
        BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM sys.extended_properties
                WHERE major_id = OBJECT_ID('G_VENDOR_SUBTIERS_HIST')
                AND name = 'MS_Description'
                AND minor_id = (
                    SELECT column_id FROM sys.columns
                    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS_HIST')
                    AND name = 'SUBTIER_SITE_CODE'
                )
            )
            BEGIN
                EXEC sys.sp_addextendedproperty
                    @name = N'MS_Description',
                    @value = N'Site code of the subtier supplier (historical record).',
                    @level0type = N'SCHEMA', @level0name = N'dbo',
                    @level1type = N'TABLE', @level1name = N'G_VENDOR_SUBTIERS_HIST',
                    @level2type = N'COLUMN', @level2name = N'SUBTIER_SITE_CODE';
                PRINT 'Extended property added for G_VENDOR_SUBTIERS_HIST.SUBTIER_SITE_CODE.';
            END;
        END;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
