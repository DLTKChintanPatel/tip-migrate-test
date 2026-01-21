/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Asik Gazi
   date: 01/13/2026
   versions: 10.20
   issue: Bug 2570689 - JDBC exception in APQ module due to missing NOTIFI_TEMPLT_ASSIGNED column
   desc: Adds NOTIFI_TEMPLT_ASSIGNED column to APQ_TYPE and APQ_TYPE_HIST tables.
         This column stores the notification template name/code for task plan assignments.
         Data type: nvarchar(100) as per Hibernate mapping (ApqTypeHist.hbm.xml line 238-242).

   PROBLEM TRACED TO:
   - Original Issue: Bug 2288695 - Email Notifications for Task Plan Assignments
   - Original Migration: m251204a.sql (Date: 12/04/2025)
   - Root Cause: Migration script m251204a.sql only added column to APQ_TYPE_HIST (not APQ_TYPE).
   - Hibernate Mapping: ApqTypeHist.hbm.xml expects NOTIFI_TEMPLT_ASSIGNED nvarchar(100) column
   - This script adds the column to both tables with correct data type, or corrects existing
     columns if they were created with wrong data type (INT).
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @dtype_apq nvarchar(50);
DECLARE @dtype_hist nvarchar(50);

SELECT @filename = 'm260113a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;
    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    PRINT '';
    PRINT '========================================================================';
    PRINT 'Bug 2570689: Fix NOTIFI_TEMPLT_ASSIGNED Column in APQ Module';
    PRINT 'Author: Asik Gazi | Date: 01/13/2026';
    PRINT '========================================================================';
    PRINT '';

    -- Get current data types
    SELECT @dtype_apq = DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    SELECT @dtype_hist = DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE_HIST' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    -- ========================================================================
    -- Process APQ_TYPE table
    -- ========================================================================
    PRINT 'Processing APQ_TYPE.NOTIFI_TEMPLT_ASSIGNED...';

    IF @dtype_apq IS NULL
    BEGIN
        -- Add new column
        ALTER TABLE dbo.APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Notification template for task assignment',
            @level0type = N'SCHEMA', @level0name = N'dbo',
            @level1type = N'TABLE', @level1name = N'APQ_TYPE',
            @level2type = N'COLUMN', @level2name = N'NOTIFI_TEMPLT_ASSIGNED';
        PRINT '  Column added with correct type (nvarchar(100))';
    END
    ELSE IF @dtype_apq = 'nvarchar'
    BEGIN
        -- Already correct
        PRINT '  Column exists with correct type (nvarchar)';
    END
    ELSE
    BEGIN
        -- Wrong type - try ALTER COLUMN, fallback to drop/add
        PRINT '  Incorrect type (' + @dtype_apq + ') - correcting...';
        BEGIN TRY
            ALTER TABLE dbo.APQ_TYPE ALTER COLUMN NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
            PRINT '  Type corrected to nvarchar(100) using ALTER COLUMN';
        END TRY
        BEGIN CATCH
            PRINT '  ALTER COLUMN failed - using DROP/ADD approach';
            ALTER TABLE dbo.APQ_TYPE DROP COLUMN NOTIFI_TEMPLT_ASSIGNED;
            ALTER TABLE dbo.APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
            EXEC sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Notification template for task assignment',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'APQ_TYPE',
                @level2type = N'COLUMN', @level2name = N'NOTIFI_TEMPLT_ASSIGNED';
            PRINT '  Column recreated with correct type (nvarchar(100))';
        END CATCH
    END

    PRINT '';

    -- ========================================================================
    -- Process APQ_TYPE_HIST table
    -- ========================================================================
    PRINT 'Processing APQ_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED...';

    IF @dtype_hist IS NULL
    BEGIN
        -- Add new column
        ALTER TABLE dbo.APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Notification template for task assignment (history)',
            @level0type = N'SCHEMA', @level0name = N'dbo',
            @level1type = N'TABLE', @level1name = N'APQ_TYPE_HIST',
            @level2type = N'COLUMN', @level2name = N'NOTIFI_TEMPLT_ASSIGNED';
        PRINT '  Column added with correct type (nvarchar(100))';
    END
    ELSE IF @dtype_hist = 'nvarchar'
    BEGIN
        -- Already correct
        PRINT '  Column exists with correct type (nvarchar)';
    END
    ELSE
    BEGIN
        -- Wrong type - try ALTER COLUMN, fallback to drop/add
        PRINT '  Incorrect type (' + @dtype_hist + ') - correcting...';
        BEGIN TRY
            ALTER TABLE dbo.APQ_TYPE_HIST ALTER COLUMN NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
            PRINT '  Type corrected to nvarchar(100) using ALTER COLUMN';
        END TRY
        BEGIN CATCH
            PRINT '  ALTER COLUMN failed - using DROP/ADD approach';
            ALTER TABLE dbo.APQ_TYPE_HIST DROP COLUMN NOTIFI_TEMPLT_ASSIGNED;
            ALTER TABLE dbo.APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
            EXEC sp_addextendedproperty
                @name = N'MS_Description',
                @value = N'Notification template for task assignment (history)',
                @level0type = N'SCHEMA', @level0name = N'dbo',
                @level1type = N'TABLE', @level1name = N'APQ_TYPE_HIST',
                @level2type = N'COLUMN', @level2name = N'NOTIFI_TEMPLT_ASSIGNED';
            PRINT '  Column recreated with correct type (nvarchar(100))';
        END CATCH
    END

    PRINT '';

    -- ========================================================================
    -- Verification
    -- ========================================================================
    PRINT '========================================================================';
    PRINT 'Verification...';

    SET @dtype_apq = NULL;
    SET @dtype_hist = NULL;

    SELECT @dtype_apq = DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    SELECT @dtype_hist = DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE_HIST' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    -- Verify results
    IF @dtype_apq = 'nvarchar'
        PRINT '  APQ_TYPE: OK (nvarchar)';
    ELSE
        PRINT '  APQ_TYPE: ERROR';

    IF @dtype_hist = 'nvarchar'
        PRINT '  APQ_TYPE_HIST: OK (nvarchar)';
    ELSE
        PRINT '  APQ_TYPE_HIST: ERROR';

    PRINT '';

    IF @dtype_apq = 'nvarchar' AND @dtype_hist = 'nvarchar'
    BEGIN
        PRINT '========================================================================';
        PRINT 'SUCCESS: Bug 2570689 fix completed!';
        PRINT '';
        PRINT 'Next Steps:';
        PRINT '  1. Restart TIP application';
        PRINT '  2. Test APQ module (Query/Edit/Create)';
        PRINT '  3. Verify no JDBC exceptions in logs';
        PRINT '========================================================================';
    END
    ELSE
    BEGIN
        PRINT '========================================================================';
        PRINT 'ERROR: Fix incomplete - see messages above';
        PRINT '========================================================================';
        RAISERROR('Bug 2570689 fix failed', 16, 1);
    END

    PRINT '';

    -- ----------------------------------------------------------------------
    --          Log the mod - do not modify this procedure call
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
