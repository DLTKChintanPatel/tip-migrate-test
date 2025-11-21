-- =============================================
-- Migration Script: Add SUBTIER_SITE_CODE Column
-- Tables: G_VENDOR_SUBTIERS, G_VENDOR_SUBTIERS_HIST
-- Database: SQL Server
-- Description: Adds SUBTIER_SITE_CODE column to support multiple site codes per subtier supplier
-- =============================================

-- Begin Transaction
BEGIN TRANSACTION;

PRINT 'Starting migration: Adding SUBTIER_SITE_CODE column...';

-- =============================================
-- Step 1: Add SUBTIER_SITE_CODE to G_VENDOR_SUBTIERS
-- =============================================
IF NOT EXISTS (
    SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
    AND name = 'SUBTIER_SITE_CODE'
)
BEGIN
    PRINT 'Adding SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS...';

    ALTER TABLE G_VENDOR_SUBTIERS
    ADD SUBTIER_SITE_CODE VARCHAR(50) NULL;

    PRINT 'Column added to G_VENDOR_SUBTIERS successfully.';
END
ELSE
BEGIN
    PRINT 'SUBTIER_SITE_CODE column already exists in G_VENDOR_SUBTIERS. Skipping.';
END

-- =============================================
-- Step 2: Add SUBTIER_SITE_CODE to G_VENDOR_SUBTIERS_HIST
-- =============================================
IF NOT EXISTS (
    SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS_HIST')
    AND name = 'SUBTIER_SITE_CODE'
)
BEGIN
    PRINT 'Adding SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS_HIST...';

    ALTER TABLE G_VENDOR_SUBTIERS_HIST
    ADD SUBTIER_SITE_CODE VARCHAR(50) NULL;

    PRINT 'Column added to G_VENDOR_SUBTIERS_HIST successfully.';
END
ELSE
BEGIN
    PRINT 'SUBTIER_SITE_CODE column already exists in G_VENDOR_SUBTIERS_HIST. Skipping.';
END

-- =============================================
-- Step 3: Recreate Unique Index on G_VENDOR_SUBTIERS
-- =============================================
-- Drop existing index if it exists (without SUBTIER_SITE_CODE)
IF EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = 'G_VENDOR_SUBTIERS001'
    AND object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
)
BEGIN
    PRINT 'Dropping old index G_VENDOR_SUBTIERS001...';
    DROP INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS;
    PRINT 'Old index dropped.';
END

-- Create new unique index including SUBTIER_SITE_CODE
IF NOT EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = 'G_VENDOR_SUBTIERS001'
    AND object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
)
BEGIN
    PRINT 'Creating new unique index G_VENDOR_SUBTIERS001...';

    CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001
    ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE);

    PRINT 'New unique index created successfully.';
END
ELSE
BEGIN
    PRINT 'Index G_VENDOR_SUBTIERS001 already exists. Skipping.';
END

-- =============================================
-- Commit Transaction
-- =============================================
COMMIT TRANSACTION;

PRINT '';
PRINT '==============================================';
PRINT 'Migration completed successfully!';
PRINT 'SUBTIER_SITE_CODE column has been added to:';
PRINT '  - G_VENDOR_SUBTIERS';
PRINT '  - G_VENDOR_SUBTIERS_HIST';
PRINT 'Unique index has been updated.';
PRINT '==============================================';

GO

-- =============================================
-- ROLLBACK SCRIPT (Run this if you need to revert)
-- =============================================
/*
BEGIN TRANSACTION;

PRINT 'Rolling back SUBTIER_SITE_CODE column changes...';

-- Drop the unique index
IF EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = 'G_VENDOR_SUBTIERS001'
    AND object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
)
BEGIN
    DROP INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS;
    PRINT 'Dropped index G_VENDOR_SUBTIERS001';
END

-- Recreate old index without SUBTIER_SITE_CODE
CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001
ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK);
PRINT 'Recreated old index';

-- Drop column from G_VENDOR_SUBTIERS_HIST
IF EXISTS (
    SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS_HIST')
    AND name = 'SUBTIER_SITE_CODE'
)
BEGIN
    ALTER TABLE G_VENDOR_SUBTIERS_HIST
    DROP COLUMN SUBTIER_SITE_CODE;
    PRINT 'Dropped SUBTIER_SITE_CODE from G_VENDOR_SUBTIERS_HIST';
END

-- Drop column from G_VENDOR_SUBTIERS
IF EXISTS (
    SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID('G_VENDOR_SUBTIERS')
    AND name = 'SUBTIER_SITE_CODE'
)
BEGIN
    ALTER TABLE G_VENDOR_SUBTIERS
    DROP COLUMN SUBTIER_SITE_CODE;
    PRINT 'Dropped SUBTIER_SITE_CODE from G_VENDOR_SUBTIERS';
END

COMMIT TRANSACTION;

PRINT 'Rollback completed successfully.';
*/
