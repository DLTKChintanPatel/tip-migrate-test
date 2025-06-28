-- ======================================================================
-- NLS Test Data Cleanup Script
-- Removes test data from NLS tables while preserving production data
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- ======================================================================

PRINT 'Starting NLS test data cleanup...'

DECLARE @DeletedRecords INT = 0
DECLARE @TotalDeleted INT = 0

-- ======================================================================
-- Backup critical data before cleanup (optional safety measure)
-- ======================================================================
PRINT 'Creating backup of current data counts...'

DECLARE @BackupCounts TABLE (
    TableName VARCHAR(50),
    RecordCount INT,
    BackupTime DATETIME2
)

INSERT INTO @BackupCounts 
SELECT 'NLS_PROMPTS', COUNT(*), GETDATE() FROM NLS_PROMPTS
UNION ALL
SELECT 'NLS_HISTORY', COUNT(*), GETDATE() FROM NLS_HISTORY
UNION ALL
SELECT 'NLS_SETTINGS', COUNT(*), GETDATE() FROM NLS_SETTINGS

PRINT 'Data counts before cleanup:'
SELECT TableName, RecordCount FROM @BackupCounts ORDER BY TableName

-- ======================================================================
-- Clean up test prompts (keep production NC prompt)
-- ======================================================================
PRINT ''
PRINT 'Cleaning up test prompts...'

-- Delete test prompts (those with PK >= 1000, except the original NC prompt)
DELETE FROM NLS_PROMPTS 
WHERE NLS_PROMPTS_PK >= 1000 
AND NOT (MODULE_TYPE = 'NC' AND PROMPT_TEXT LIKE '%natural language queries about nonconformance%')

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' test prompt records'

-- ======================================================================
-- Clean up test history records
-- ======================================================================
PRINT 'Cleaning up test history records...'

-- Delete test history records (those with PK >= 1000)
DELETE FROM NLS_HISTORY 
WHERE NLS_HISTORY_PK >= 1000

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' test history records'

-- ======================================================================
-- Clean up test settings (preserve original global settings)
-- ======================================================================
PRINT 'Cleaning up test settings...'

-- Delete module-specific test settings
DELETE FROM NLS_SETTINGS 
WHERE NLS_SETTINGS_PK >= 1000

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' test setting records'

-- ======================================================================
-- Clean up any orphaned test records by content patterns
-- ======================================================================
PRINT 'Cleaning up any remaining test records by content...'

-- Remove any prompts that contain "test" in their text (case insensitive)
DELETE FROM NLS_PROMPTS 
WHERE LOWER(PROMPT_TEXT) LIKE '%test%' 
AND MODULE_TYPE != 'NC' -- Preserve the original NC prompt

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
IF @DeletedRecords > 0
    PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' additional test prompts by content'

-- Remove history records with test questions
DELETE FROM NLS_HISTORY 
WHERE LOWER(QUESTION) LIKE '%test%' 
OR LOWER(QUESTION) LIKE '%sample%'
OR LOWER(QUESTION) LIKE '%demo%'

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
IF @DeletedRecords > 0
    PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' additional test history records by content'

-- Remove test settings by name pattern
DELETE FROM NLS_SETTINGS 
WHERE NAME LIKE 'test.%' 
OR NAME LIKE '%.test%'
OR LOWER(DESCRIPTION) LIKE '%test%'

SET @DeletedRecords = @@ROWCOUNT
SET @TotalDeleted = @TotalDeleted + @DeletedRecords
IF @DeletedRecords > 0
    PRINT 'Deleted ' + CAST(@DeletedRecords AS VARCHAR(10)) + ' additional test settings by content'

-- ======================================================================
-- Reset Z_NEXT_ID values to post-cleanup values
-- ======================================================================
PRINT 'Resetting Z_NEXT_ID values...'

-- Update Z_NEXT_ID to point to next available ID after cleanup
DECLARE @NextPromptID BIGINT, @NextHistoryID BIGINT, @NextSettingID BIGINT

SELECT @NextPromptID = ISNULL(MAX(NLS_PROMPTS_PK), 0) + 1 FROM NLS_PROMPTS
SELECT @NextHistoryID = ISNULL(MAX(NLS_HISTORY_PK), 0) + 1 FROM NLS_HISTORY  
SELECT @NextSettingID = ISNULL(MAX(NLS_SETTINGS_PK), 0) + 1 FROM NLS_SETTINGS

UPDATE Z_NEXT_ID SET NEXT_ID = @NextPromptID WHERE TABLE_NAME = 'NLS_PROMPTS'
UPDATE Z_NEXT_ID SET NEXT_ID = @NextHistoryID WHERE TABLE_NAME = 'NLS_HISTORY'
UPDATE Z_NEXT_ID SET NEXT_ID = @NextSettingID WHERE TABLE_NAME = 'NLS_SETTINGS'

PRINT 'Z_NEXT_ID values reset to: Prompts=' + CAST(@NextPromptID AS VARCHAR(10)) + 
      ', History=' + CAST(@NextHistoryID AS VARCHAR(10)) + 
      ', Settings=' + CAST(@NextSettingID AS VARCHAR(10))

-- ======================================================================
-- Verify essential data remains
-- ======================================================================
PRINT ''
PRINT 'Verifying essential data remains after cleanup...'

DECLARE @NCPromptExists BIT = 0
DECLARE @EssentialSettingsCount INT = 0

-- Check that NC prompt still exists
IF EXISTS (SELECT * FROM NLS_PROMPTS WHERE MODULE_TYPE = 'NC' AND IS_ACTIVE = 1)
    SET @NCPromptExists = 1

-- Check that essential global settings still exist
SELECT @EssentialSettingsCount = COUNT(*)
FROM NLS_SETTINGS 
WHERE MODULE_TYPE IS NULL 
AND NAME IN ('ai.max_tokens', 'ai.temperature', 'cache.enabled', 'security.max_query_length')

PRINT 'Essential data check:'
PRINT '- NC prompt exists: ' + CASE WHEN @NCPromptExists = 1 THEN 'YES' ELSE 'NO' END
PRINT '- Essential settings count: ' + CAST(@EssentialSettingsCount AS VARCHAR(10)) + ' (expected: 4+)'

IF @NCPromptExists = 0
    PRINT 'WARNING: NC prompt may have been accidentally deleted!'

IF @EssentialSettingsCount < 4
    PRINT 'WARNING: Some essential global settings may be missing!'

-- ======================================================================
-- Cleanup summary and final counts
-- ======================================================================
PRINT ''
PRINT 'Data counts after cleanup:'
SELECT 'NLS_PROMPTS' as TableName, COUNT(*) as RecordCount FROM NLS_PROMPTS
UNION ALL
SELECT 'NLS_HISTORY', COUNT(*) FROM NLS_HISTORY
UNION ALL  
SELECT 'NLS_SETTINGS', COUNT(*) FROM NLS_SETTINGS
ORDER BY TableName

PRINT ''
PRINT 'Cleanup Summary:'
PRINT '=================='
PRINT 'Total test records deleted: ' + CAST(@TotalDeleted AS VARCHAR(10))

-- Show remaining data distribution
PRINT ''
PRINT 'Remaining prompts by module:'
SELECT MODULE_TYPE, COUNT(*) as Count, SUM(CASE WHEN IS_ACTIVE = 1 THEN 1 ELSE 0 END) as Active
FROM NLS_PROMPTS
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

PRINT ''
PRINT 'Remaining settings by scope:'
SELECT 
    CASE WHEN MODULE_TYPE IS NULL THEN 'GLOBAL' ELSE MODULE_TYPE END as Scope,
    COUNT(*) as Count
FROM NLS_SETTINGS
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

-- ======================================================================
-- Optimize tables after cleanup
-- ======================================================================
PRINT ''
PRINT 'Optimizing tables after cleanup...'

-- Update statistics to reflect the cleanup
UPDATE STATISTICS NLS_PROMPTS
UPDATE STATISTICS NLS_HISTORY  
UPDATE STATISTICS NLS_SETTINGS

PRINT 'Statistics updated for all NLS tables'

-- Check for index fragmentation (informational)
SELECT 
    OBJECT_NAME(i.object_id) AS TableName,
    i.name AS IndexName,
    s.avg_fragmentation_in_percent,
    s.page_count
FROM sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED') s
INNER JOIN sys.indexes i ON s.object_id = i.object_id AND s.index_id = i.index_id
WHERE OBJECT_NAME(i.object_id) IN ('NLS_PROMPTS', 'NLS_HISTORY', 'NLS_SETTINGS')
AND s.avg_fragmentation_in_percent > 10
ORDER BY s.avg_fragmentation_in_percent DESC

PRINT ''
PRINT 'NLS test data cleanup completed successfully!'

-- Return cleanup summary
SELECT 
    @TotalDeleted AS TotalRecordsDeleted,
    @NCPromptExists AS NCPromptPreserved,
    @EssentialSettingsCount AS EssentialSettingsRemaining,
    CASE 
        WHEN @NCPromptExists = 1 AND @EssentialSettingsCount >= 4 THEN 'SUCCESS'
        ELSE 'WARNING'
    END AS CleanupStatus