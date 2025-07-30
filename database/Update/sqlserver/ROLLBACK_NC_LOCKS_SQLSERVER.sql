/*
   NC_LOCKS System Rollback Script for SQL Server
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Complete rollback of NC record locking system
       
   IMPORTANT: This script will completely remove the NC_LOCKS system.
   Use with caution in production environments.
   
   Prerequisites:
   - Ensure no active locks are in use
   - Backup database before running
   - Schedule during maintenance window
*/

PRINT '=== NC_LOCKS SYSTEM ROLLBACK - SQL SERVER ==='
PRINT 'Starting rollback at: ' + CONVERT(VARCHAR(19), GETDATE(), 120)

-- Step 1: Drop SQL Server Agent Job (if exists)
-- Note: This requires sysadmin privileges
BEGIN TRY
    IF EXISTS (SELECT 1 FROM msdb.dbo.sysjobs WHERE name = 'NC_LOCKS_Cleanup_Job')
    BEGIN
        EXEC msdb.dbo.sp_delete_job @job_name = N'NC_LOCKS_Cleanup_Job'
        PRINT '✓ Dropped SQL Server Agent job: NC_LOCKS_Cleanup_Job'
    END
    ELSE
    BEGIN
        PRINT '⚠ SQL Server Agent job NC_LOCKS_Cleanup_Job not found'
    END
END TRY
BEGIN CATCH
    PRINT '⚠ Error dropping SQL Server Agent job: ' + ERROR_MESSAGE()
END CATCH
GO

-- Step 2: Drop Views
IF EXISTS (SELECT * FROM sys.views WHERE name = 'VW_ACTIVE_NC_LOCKS')
BEGIN
    DROP VIEW [VW_ACTIVE_NC_LOCKS]
    PRINT '✓ Dropped view: VW_ACTIVE_NC_LOCKS'
END
ELSE
BEGIN
    PRINT '⚠ View VW_ACTIVE_NC_LOCKS not found'
END
GO

-- Step 3: Drop Functions
IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_GET_NC_LOCK_INFO' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_GET_NC_LOCK_INFO]
    PRINT '✓ Dropped function: FN_GET_NC_LOCK_INFO'
END
ELSE
BEGIN
    PRINT '⚠ Function FN_GET_NC_LOCK_INFO not found'
END
GO

IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_IS_NC_LOCKED' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_IS_NC_LOCKED]
    PRINT '✓ Dropped function: FN_IS_NC_LOCKED'
END
ELSE
BEGIN
    PRINT '⚠ Function FN_IS_NC_LOCKED not found'
END
GO

IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_IS_LOCK_ACTIVE' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_IS_LOCK_ACTIVE]
    PRINT '✓ Dropped function: FN_IS_LOCK_ACTIVE'
END
ELSE
BEGIN
    PRINT '⚠ Function FN_IS_LOCK_ACTIVE not found'
END
GO

-- Step 4: Drop Stored Procedures
IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_UPDATE_LOCK_HEARTBEAT')
BEGIN
    DROP PROCEDURE [SP_UPDATE_LOCK_HEARTBEAT]
    PRINT '✓ Dropped procedure: SP_UPDATE_LOCK_HEARTBEAT'
END
ELSE
BEGIN
    PRINT '⚠ Procedure SP_UPDATE_LOCK_HEARTBEAT not found'
END
GO

IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_RELEASE_NC_LOCK')
BEGIN
    DROP PROCEDURE [SP_RELEASE_NC_LOCK]
    PRINT '✓ Dropped procedure: SP_RELEASE_NC_LOCK'
END
ELSE
BEGIN
    PRINT '⚠ Procedure SP_RELEASE_NC_LOCK not found'
END
GO

IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_ACQUIRE_NC_LOCK')
BEGIN
    DROP PROCEDURE [SP_ACQUIRE_NC_LOCK]
    PRINT '✓ Dropped procedure: SP_ACQUIRE_NC_LOCK'
END
ELSE
BEGIN
    PRINT '⚠ Procedure SP_ACQUIRE_NC_LOCK not found'
END
GO

IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_CLEANUP_EXPIRED_LOCKS')
BEGIN
    DROP PROCEDURE [SP_CLEANUP_EXPIRED_LOCKS]
    PRINT '✓ Dropped procedure: SP_CLEANUP_EXPIRED_LOCKS'
END
ELSE
BEGIN
    PRINT '⚠ Procedure SP_CLEANUP_EXPIRED_LOCKS not found'
END
GO

-- Step 5: Drop Triggers
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'TRG_NC_LOCKS_EXPIRES')
BEGIN
    DROP TRIGGER [TRG_NC_LOCKS_EXPIRES]
    PRINT '✓ Dropped trigger: TRG_NC_LOCKS_EXPIRES'
END
ELSE
BEGIN
    PRINT '⚠ Trigger TRG_NC_LOCKS_EXPIRES not found'
END
GO

-- Step 6: Drop Indexes (before dropping table)
DECLARE @sql NVARCHAR(MAX)
DECLARE @indexName NVARCHAR(128)

DECLARE index_cursor CURSOR FOR
SELECT i.name
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name = 'NC_LOCKS'
  AND i.type > 0  -- Exclude heap
  AND i.is_primary_key = 0  -- Exclude primary key
  AND i.is_unique_constraint = 0  -- Exclude unique constraints

OPEN index_cursor
FETCH NEXT FROM index_cursor INTO @indexName

WHILE @@FETCH_STATUS = 0
BEGIN
    BEGIN TRY
        SET @sql = 'DROP INDEX [' + @indexName + '] ON [NC_LOCKS]'
        EXEC sp_executesql @sql
        PRINT '✓ Dropped index: ' + @indexName
    END TRY
    BEGIN CATCH
        PRINT '⚠ Error dropping index ' + @indexName + ': ' + ERROR_MESSAGE()
    END CATCH
    
    FETCH NEXT FROM index_cursor INTO @indexName
END

CLOSE index_cursor
DEALLOCATE index_cursor
GO

-- Step 7: Drop Table (this will drop constraints and remaining indexes)
IF EXISTS (SELECT * FROM sys.tables WHERE name = 'NC_LOCKS')
BEGIN
    -- First drop foreign key constraints that reference this table
    DECLARE @constraintName NVARCHAR(128)
    DECLARE @tableName NVARCHAR(128)
    DECLARE @dropSQL NVARCHAR(MAX)
    
    DECLARE fk_cursor CURSOR FOR
    SELECT 
        fk.name AS constraint_name,
        t.name AS table_name
    FROM sys.foreign_keys fk
    INNER JOIN sys.tables t ON fk.parent_object_id = t.object_id
    WHERE fk.referenced_object_id = OBJECT_ID('NC_LOCKS')
    
    OPEN fk_cursor
    FETCH NEXT FROM fk_cursor INTO @constraintName, @tableName
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        BEGIN TRY
            SET @dropSQL = 'ALTER TABLE [' + @tableName + '] DROP CONSTRAINT [' + @constraintName + ']'
            EXEC sp_executesql @dropSQL
            PRINT '✓ Dropped foreign key constraint: ' + @constraintName + ' on table ' + @tableName
        END TRY
        BEGIN CATCH
            PRINT '⚠ Error dropping foreign key constraint ' + @constraintName + ': ' + ERROR_MESSAGE()
        END CATCH
        
        FETCH NEXT FROM fk_cursor INTO @constraintName, @tableName
    END
    
    CLOSE fk_cursor
    DEALLOCATE fk_cursor
    
    -- Now drop the table
    BEGIN TRY
        DROP TABLE [NC_LOCKS]
        PRINT '✓ Dropped table: NC_LOCKS'
    END TRY
    BEGIN CATCH
        PRINT '⚠ Error dropping table NC_LOCKS: ' + ERROR_MESSAGE()
    END CATCH
END
ELSE
BEGIN
    PRINT '⚠ Table NC_LOCKS not found'
END
GO

-- Step 8: Verify Complete Removal
DECLARE @objectCount INT
DECLARE @objectDetails TABLE (object_type NVARCHAR(50), object_name NVARCHAR(128))

-- Check for any remaining NC_LOCKS objects
INSERT INTO @objectDetails
SELECT 
    CASE o.type
        WHEN 'U' THEN 'Table'
        WHEN 'P' THEN 'Procedure'
        WHEN 'FN' THEN 'Function'
        WHEN 'TR' THEN 'Trigger'
        WHEN 'V' THEN 'View'
        ELSE 'Other'
    END,
    o.name
FROM sys.objects o
WHERE o.name LIKE '%NC_LOCKS%' OR o.name LIKE '%NC_LOCK%'

SELECT @objectCount = COUNT(*) FROM @objectDetails

IF @objectCount = 0
BEGIN
    PRINT '✅ ROLLBACK COMPLETE: All NC_LOCKS objects removed successfully'
END
ELSE
BEGIN
    PRINT '⚠ WARNING: ' + CAST(@objectCount AS VARCHAR(10)) + ' NC_LOCKS related objects still exist'
    
    -- List remaining objects
    DECLARE @objectType NVARCHAR(50), @objectName NVARCHAR(128)
    DECLARE remaining_cursor CURSOR FOR
    SELECT object_type, object_name FROM @objectDetails
    
    OPEN remaining_cursor
    FETCH NEXT FROM remaining_cursor INTO @objectType, @objectName
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        PRINT '   Remaining: ' + @objectType + ' - ' + @objectName
        FETCH NEXT FROM remaining_cursor INTO @objectType, @objectName
    END
    
    CLOSE remaining_cursor
    DEALLOCATE remaining_cursor
END
GO

-- Step 9: Final Summary
PRINT ''
PRINT '=== NC_LOCKS SYSTEM ROLLBACK SUMMARY ==='
PRINT 'Rollback completed at: ' + CONVERT(VARCHAR(19), GETDATE(), 120)
PRINT ''
PRINT 'Objects removed:'
PRINT '- Table: NC_LOCKS'
PRINT '- Triggers: TRG_NC_LOCKS_EXPIRES'
PRINT '- Procedures: SP_ACQUIRE_NC_LOCK, SP_RELEASE_NC_LOCK, SP_UPDATE_LOCK_HEARTBEAT, SP_CLEANUP_EXPIRED_LOCKS'
PRINT '- Functions: FN_IS_NC_LOCKED, FN_GET_NC_LOCK_INFO, FN_IS_LOCK_ACTIVE'
PRINT '- Views: VW_ACTIVE_NC_LOCKS'
PRINT '- Job: NC_LOCKS_Cleanup_Job (if existed)'
PRINT '- All indexes and constraints'
PRINT ''
PRINT '⚠ IMPORTANT: Review application code to remove NC locking references'
PRINT '⚠ IMPORTANT: Update WebSocket servers to remove locking logic'
PRINT '⚠ IMPORTANT: Test application thoroughly after rollback'
PRINT ''

-- Optional: Log rollback to application log table if it exists
BEGIN TRY
    IF EXISTS (SELECT * FROM sys.tables WHERE name = 'APPLICATION_LOG')
    BEGIN
        INSERT INTO APPLICATION_LOG (log_date, log_level, message, source)
        VALUES (GETDATE(), 'INFO', 'NC_LOCKS system rolled back completely', 'ROLLBACK_NC_LOCKS_SQLSERVER.sql')
        PRINT '✓ Logged rollback to APPLICATION_LOG table'
    END
END TRY
BEGIN CATCH
    PRINT '⚠ Could not log to APPLICATION_LOG table: ' + ERROR_MESSAGE()
END CATCH