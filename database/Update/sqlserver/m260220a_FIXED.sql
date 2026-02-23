-- =============================================================================
-- Script: m260220a_FIXED.sql
-- Issue: 2407204 - Multi-User Concurrent Editing Fix
-- Database: SQL Server
-- Description: Add VERSION column to 14 tables for optimistic locking
-- Fixed: Removed UPDATE statements, added column existence checks
-- =============================================================================

PRINT '====================================================================';
PRINT 'Adding VERSION column for optimistic locking - Issue 2407204';
PRINT '====================================================================';
GO

-- =============================================================================
-- 1. NC_RECORD (Nonconformance)
-- =============================================================================
PRINT 'Adding VERSION to NC_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'NC_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE NC_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to NC_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in NC_RECORD - skipping';
GO

-- =============================================================================
-- 2. CA_RECORD (Corrective Action)
-- =============================================================================
PRINT 'Adding VERSION to CA_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'CA_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE CA_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to CA_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in CA_RECORD - skipping';
GO

-- =============================================================================
-- 3. IP_RECORD (In-Process Inspection)
-- =============================================================================
PRINT 'Adding VERSION to IP_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'IP_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE IP_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to IP_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in IP_RECORD - skipping';
GO

-- =============================================================================
-- 4. RI_RECORD (Receiving Inspection)
-- =============================================================================
PRINT 'Adding VERSION to RI_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'RI_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE RI_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to RI_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in RI_RECORD - skipping';
GO

-- =============================================================================
-- 5. APQ_RECORD (Advanced Product Quality)
-- =============================================================================
PRINT 'Adding VERSION to APQ_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'APQ_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE APQ_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to APQ_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in APQ_RECORD - skipping';
GO

-- =============================================================================
-- 6. AM_RECORD (Audit Management)
-- =============================================================================
PRINT 'Adding VERSION to AM_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'AM_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE AM_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to AM_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in AM_RECORD - skipping';
GO

-- =============================================================================
-- 7. CM_RECORD (Complaint Management)
-- =============================================================================
PRINT 'Adding VERSION to CM_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'CM_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE CM_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to CM_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in CM_RECORD - skipping';
GO

-- =============================================================================
-- 8. CH_RECORD (Change Management)
-- =============================================================================
PRINT 'Adding VERSION to CH_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'CH_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE CH_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to CH_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in CH_RECORD - skipping';
GO

-- =============================================================================
-- 9. DM_RECORD (Document Management)
-- =============================================================================
PRINT 'Adding VERSION to DM_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'DM_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE DM_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to DM_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in DM_RECORD - skipping';
GO

-- =============================================================================
-- 10. FME_RECORD (FMEA)
-- =============================================================================
PRINT 'Adding VERSION to FME_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'FME_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE FME_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to FME_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in FME_RECORD - skipping';
GO

-- =============================================================================
-- 11. GT_RECORD (Gage Tracking)
-- =============================================================================
PRINT 'Adding VERSION to GT_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'GT_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE GT_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to GT_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in GT_RECORD - skipping';
GO

-- =============================================================================
-- 12. RSK_RECORD (Risk Management)
-- =============================================================================
PRINT 'Adding VERSION to RSK_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'RSK_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE RSK_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to RSK_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in RSK_RECORD - skipping';
GO

-- =============================================================================
-- 13. SFE_RECORD (Shop Floor Execution)
-- =============================================================================
PRINT 'Adding VERSION to SFE_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'SFE_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE SFE_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to SFE_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in SFE_RECORD - skipping';
GO

-- =============================================================================
-- 14. SN_RECORD (Serial Number Tracking)
-- =============================================================================
PRINT 'Adding VERSION to SN_RECORD...';
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'SN_RECORD' AND COLUMN_NAME = 'VERSION')
BEGIN
    ALTER TABLE SN_RECORD ADD VERSION BIGINT NOT NULL DEFAULT 1;
    PRINT 'VERSION column added to SN_RECORD';
END
ELSE
    PRINT 'VERSION column already exists in SN_RECORD - skipping';
GO

-- =============================================================================
-- Verification
-- =============================================================================
PRINT '====================================================================';
PRINT 'Verifying VERSION column added to all tables...';
PRINT '====================================================================';

SELECT TABLE_NAME, COUNT(*) AS COLUMN_EXISTS
FROM INFORMATION_SCHEMA.COLUMNS
WHERE COLUMN_NAME = 'VERSION'
AND TABLE_NAME IN ('NC_RECORD', 'CA_RECORD', 'IP_RECORD', 'RI_RECORD',
                   'APQ_RECORD', 'AM_RECORD', 'CM_RECORD', 'CH_RECORD',
                   'DM_RECORD', 'FME_RECORD', 'GT_RECORD', 'RSK_RECORD',
                   'SFE_RECORD', 'SN_RECORD')
GROUP BY TABLE_NAME
ORDER BY TABLE_NAME;
GO

PRINT '====================================================================';
PRINT 'All tables should show COLUMN_EXISTS = 1';
PRINT 'Script m260220a_FIXED.sql completed successfully.';
PRINT '====================================================================';
GO
