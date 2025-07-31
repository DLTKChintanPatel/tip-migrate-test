/*
   TIP Database Performance Optimization Script - SQL Server
   Agent 9: Database Performance Optimization Agent
   
   Focus: Optimized indexes for G_LOCK_FILE table high-frequency operations
   Date: 2025-07-31
   
   Description: Creates performance indexes for the G_LOCK_FILE table to optimize 
   concurrent user access patterns and reduce lock contention issues described in 
   ticket 2224393. These indexes support the common query patterns identified in 
   RecordLockingDAO operations.
*/

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

PRINT 'Executing G_LOCK_FILE performance index optimization for SQL Server'

-- ----------------------------------------------------------------------
-- PRIMARY PERFORMANCE INDEX: Lock lookup optimization
-- Supports: determineRecordLock queries filtering by MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED
-- Pattern: SELECT * FROM G_LOCK_FILE WHERE MODULE_CODE = ? AND BUSINESS_UNIT = ? AND RECORD_LOCKED = 'T'
-- ----------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_LOCK_FILE_PERF_001' AND object_id = OBJECT_ID('G_LOCK_FILE'))
BEGIN
    CREATE NONCLUSTERED INDEX G_LOCK_FILE_PERF_001 
    ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED, LOCK_DATE)
    WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, 
          DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON)
    PRINT 'Created index G_LOCK_FILE_PERF_001 for lock lookup optimization'
END
ELSE
BEGIN
    PRINT 'Index G_LOCK_FILE_PERF_001 already exists - skipping'
END

-- ----------------------------------------------------------------------
-- SESSION CLEANUP INDEX: Session-based lock cleanup optimization
-- Supports: Session timeout cleanup queries filtering by SESSION_ID and LOCK_DATE
-- Pattern: DELETE FROM G_LOCK_FILE WHERE SESSION_ID = ? AND LOCK_DATE < ?
-- ----------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_LOCK_FILE_PERF_002' AND object_id = OBJECT_ID('G_LOCK_FILE'))
BEGIN
    CREATE NONCLUSTERED INDEX G_LOCK_FILE_PERF_002 
    ON G_LOCK_FILE (SESSION_ID, LOCK_DATE, RECORD_LOCKED)
    WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, 
          DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON)
    PRINT 'Created index G_LOCK_FILE_PERF_002 for session cleanup optimization'
END
ELSE
BEGIN
    PRINT 'Index G_LOCK_FILE_PERF_002 already exists - skipping'
END

-- ----------------------------------------------------------------------
-- USER LOCK TRACKING INDEX: User-based lock tracking optimization
-- Supports: User lock queries filtering by LOCK_BY, BUSINESS_UNIT for lock ownership tracking
-- Pattern: SELECT * FROM G_LOCK_FILE WHERE LOCK_BY = ? AND BUSINESS_UNIT = ? AND RECORD_LOCKED = 'T'
-- ----------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_LOCK_FILE_PERF_003' AND object_id = OBJECT_ID('G_LOCK_FILE'))
BEGIN
    CREATE NONCLUSTERED INDEX G_LOCK_FILE_PERF_003 
    ON G_LOCK_FILE (LOCK_BY, BUSINESS_UNIT, RECORD_LOCKED, MODULE_CODE)
    WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, 
          DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON)
    PRINT 'Created index G_LOCK_FILE_PERF_003 for user lock tracking optimization'
END
ELSE
BEGIN
    PRINT 'Index G_LOCK_FILE_PERF_003 already exists - skipping'
END

-- ----------------------------------------------------------------------
-- LOCK VALUE INDEX: Granular lock value optimization
-- Supports: lockRecordWithValue queries filtering by MODULE_CODE, BUSINESS_UNIT, LOCK_VALUE
-- Pattern: SELECT * FROM G_LOCK_FILE WHERE MODULE_CODE = ? AND BUSINESS_UNIT = ? AND LOCK_VALUE = ?
-- ----------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_LOCK_FILE_PERF_004' AND object_id = OBJECT_ID('G_LOCK_FILE'))
BEGIN
    CREATE NONCLUSTERED INDEX G_LOCK_FILE_PERF_004 
    ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, LOCK_VALUE, RECORD_LOCKED)
    WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, 
          DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON)
    PRINT 'Created index G_LOCK_FILE_PERF_004 for lock value optimization'
END
ELSE
BEGIN
    PRINT 'Index G_LOCK_FILE_PERF_004 already exists - skipping'
END

-- ----------------------------------------------------------------------
-- OFFLINE LOCK INDEX: Offline lock operations optimization
-- Supports: Offline lock queries filtering by LOCKED_FOR_OFFLINE flag
-- Pattern: SELECT * FROM G_LOCK_FILE WHERE LOCKED_FOR_OFFLINE = 'T' AND BUSINESS_UNIT = ?
-- ----------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'G_LOCK_FILE_PERF_005' AND object_id = OBJECT_ID('G_LOCK_FILE'))
BEGIN
    CREATE NONCLUSTERED INDEX G_LOCK_FILE_PERF_005 
    ON G_LOCK_FILE (LOCKED_FOR_OFFLINE, BUSINESS_UNIT, LOCK_DATE)
    WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, 
          DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON)
    PRINT 'Created index G_LOCK_FILE_PERF_005 for offline lock optimization'
END
ELSE
BEGIN
    PRINT 'Index G_LOCK_FILE_PERF_005 already exists - skipping'
END

PRINT 'G_LOCK_FILE performance index optimization completed successfully'
GO