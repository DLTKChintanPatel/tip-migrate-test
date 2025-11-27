/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 09/24/2025
   versions: 10.19.6
      issue: TFS-2331817
       desc: Add enhanced TCM requalification modal fields (JMW-0001.08-0001.12)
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

    -- Add fields to TCM_INVENTORY table (Bug TFS-2331817)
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

    -- Add NEW_LIFE_LIMIT_EXP_DATE column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.08)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_LIFE_LIMIT_EXP_DATE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_LIFE_LIMIT_EXP_DATE DATETIME;
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column NEW_LIFE_LIMIT_EXP_DATE already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add NEW_MECHANICAL_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.09)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_MECHANICAL_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_MECHANICAL_LIFE_MINUTES NUMERIC(10,0);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column NEW_MECHANICAL_LIFE_MINUTES already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add NEW_HANDLING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.10)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_HANDLING_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_HANDLING_LIFE_MINUTES NUMERIC(10,0);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column NEW_HANDLING_LIFE_MINUTES already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add NEW_ACCUMULATED_TIME column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.11)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_ACCUMULATED_TIME');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_ACCUMULATED_TIME NUMERIC(10,0);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column NEW_ACCUMULATED_TIME already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add NEW_STAGING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.12)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_STAGING_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_STAGING_LIFE_MINUTES NUMERIC(10,0);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column NEW_STAGING_LIFE_MINUTES already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add REQUALIFICATION_MODE column to TCM_INVENTORY_REQUALIFICATION table (Modal functionality)
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'REQUALIFICATION_MODE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD REQUALIFICATION_MODE NVARCHAR(20);
	END;
    ELSE IF @tex <= 0
    BEGIN
        PRINT 'Table TCM_INVENTORY_REQUALIFICATION does not exist.';
    END;
    ELSE IF @cex >= 1
    BEGIN
        PRINT 'Column REQUALIFICATION_MODE already exists in Table TCM_INVENTORY_REQUALIFICATION.';
    END;

    -- Add missing fields to TCM_INVENTORY_REQUALIFICATION table
    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_REMAINING_MECHANICAL_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_MECHANICAL_LIFE_MINUTES NUMERIC(18,0);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_REMAINING_HANDLING_LIFE_MINUTES');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_HANDLING_LIFE_MINUTES NUMERIC(18,0);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_SHELF_LIFE_WIP_EXP_DATE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_SHELF_LIFE_WIP_EXP_DATE DATETIME;
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_STORAGE_LIFE_EXP_DATE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_STORAGE_LIFE_EXP_DATE DATETIME;
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'INVENTORY_STATUS_UPDATE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD INVENTORY_STATUS_UPDATE NVARCHAR(50);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'PRE_RELEASE_NUMBER_UPDATE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD PRE_RELEASE_NUMBER_UPDATE NVARCHAR(50);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'CLEAR_PRE_RELEASE_NUMBER');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CLEAR_PRE_RELEASE_NUMBER NVARCHAR(1);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_REMAINING_CONTAINER_QTY');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_CONTAINER_QTY NUMERIC(18,4);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'CONTAINER_QTY_UPDATE_TYPE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CONTAINER_QTY_UPDATE_TYPE NVARCHAR(10);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'CONTAINER_QTY_UPDATE_VALUE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CONTAINER_QTY_UPDATE_VALUE NUMERIC(18,4);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'MECHANICAL_LIFE_UPDATE_TYPE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD MECHANICAL_LIFE_UPDATE_TYPE NVARCHAR(10);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'MECHANICAL_LIFE_UPDATE_VALUE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD MECHANICAL_LIFE_UPDATE_VALUE NUMERIC(10,0);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'HANDLING_LIFE_UPDATE_TYPE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD HANDLING_LIFE_UPDATE_TYPE NVARCHAR(10);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'HANDLING_LIFE_UPDATE_VALUE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD HANDLING_LIFE_UPDATE_VALUE NUMERIC(10,0);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'REASON_FOR_ADJUSTMENT');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD REASON_FOR_ADJUSTMENT NTEXT;
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'DATE_OF_INV_MAN_REC_SHI');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD DATE_OF_INV_MAN_REC_SHI DATETIME;
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'SHELF_LIFE_CALC_DATE_TYPE');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD SHELF_LIFE_CALC_DATE_TYPE NVARCHAR(20);
	END;

    SET @tex = dbo.tableExists('TCM_INVENTORY_REQUALIFICATION');
	SET @cex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'LAUNCHED_FROM_HEADER');

	IF @tex > 0 AND @cex < 1
	BEGIN
		ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD LAUNCHED_FROM_HEADER NVARCHAR(1);
	END;

    -- Add extended properties (comments) to document the new columns
    IF EXISTS (SELECT * FROM sys.objects WHERE name = 'TCM_INVENTORY_REQUALIFICATION' AND type = 'U')
    BEGIN
        -- Add extended property for TCM_INVENTORY fields
        IF dbo.columnExists('TCM_INVENTORY', 'MECHANICAL_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Mechanical Life Minutes value from Item Master for enhanced requalification',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'MECHANICAL_LIFE_MINUTES';
        END;

        IF dbo.columnExists('TCM_INVENTORY', 'STAGING_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Staging Life Minutes calculated value for enhanced requalification',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'STAGING_LIFE_MINUTES';
        END;

        IF dbo.columnExists('TCM_INVENTORY', 'ACCUMULATED_TIME') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Accumulated Time calculated as Mechanical Life - Remaining Mechanical Life',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY',
                @level2type = N'COLUMN', @level2name = N'ACCUMULATED_TIME';
        END;

    END;

    IF EXISTS (SELECT * FROM sys.objects WHERE name = 'TCM_INVENTORY_REQUALIFICATION' AND type = 'U')
    BEGIN
        -- Add extended property for NEW_LIFE_LIMIT_EXP_DATE
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_LIFE_LIMIT_EXP_DATE') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'New Life Limit Expiration Date for requalification modal (JMW-0001.08)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'NEW_LIFE_LIMIT_EXP_DATE';
        END;

        -- Add extended property for NEW_MECHANICAL_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_MECHANICAL_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'New Mechanical Life Minutes for requalification modal (JMW-0001.09)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'NEW_MECHANICAL_LIFE_MINUTES';
        END;

        -- Add extended property for NEW_HANDLING_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_HANDLING_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'New Handling Life Minutes for requalification modal (JMW-0001.10)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'NEW_HANDLING_LIFE_MINUTES';
        END;

        -- Add extended property for NEW_ACCUMULATED_TIME
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_ACCUMULATED_TIME') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'New Accumulated Time calculated field for requalification modal (JMW-0001.11)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'NEW_ACCUMULATED_TIME';
        END;

        -- Add extended property for NEW_STAGING_LIFE_MINUTES
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'NEW_STAGING_LIFE_MINUTES') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'New Staging Life Minutes for requalification modal (JMW-0001.12)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'NEW_STAGING_LIFE_MINUTES';
        END;

        -- Add extended property for REQUALIFICATION_MODE
        IF dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'REQUALIFICATION_MODE') >= 1
        BEGIN
            EXEC sys.sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Requalification mode (Requalification/Update) for modal functionality',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'TCM_INVENTORY_REQUALIFICATION',
                @level2type = N'COLUMN', @level2name = N'REQUALIFICATION_MODE';
        END;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO