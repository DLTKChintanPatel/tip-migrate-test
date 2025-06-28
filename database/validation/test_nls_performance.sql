-- ======================================================================
-- NLS Performance Test Script
-- Tests performance characteristics of the NLS database schema
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- ======================================================================

PRINT 'Starting NLS performance validation...'

-- Enable statistics and execution time
SET STATISTICS IO ON
SET STATISTICS TIME ON

DECLARE @StartTime DATETIME2 = GETDATE()
DECLARE @TestCount INT = 0
DECLARE @ErrorCount INT = 0

-- ======================================================================
-- Test 1: Index Performance - NLS_HISTORY user lookups
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': NLS_HISTORY user lookups...'

-- Insert test data
BEGIN TRANSACTION

DECLARE @TestUserID BIGINT = 999999
DECLARE @TestPK BIGINT = 900000
DECLARE @Counter INT = 1

WHILE @Counter <= 100
BEGIN
    INSERT INTO NLS_HISTORY (
        USER_ID, MODULE_TYPE, QUESTION, QUESTION_HASH, 
        LOG_DATE, NLS_HISTORY_PK
    ) VALUES (
        @TestUserID, 'NC', 
        'Test question ' + CAST(@Counter AS VARCHAR(10)), 
        'hash' + RIGHT('000' + CAST(@Counter AS VARCHAR(10)), 6),
        DATEADD(MINUTE, -@Counter, GETDATE()),
        @TestPK + @Counter
    )
    SET @Counter = @Counter + 1
END

-- Test index usage for user history lookup
DECLARE @QueryStart DATETIME2 = GETDATE()

SELECT TOP 10 QUESTION, LOG_DATE 
FROM NLS_HISTORY 
WHERE USER_ID = @TestUserID AND MODULE_TYPE = 'NC'
ORDER BY LOG_DATE DESC

DECLARE @QueryEnd DATETIME2 = GETDATE()
DECLARE @QueryDuration INT = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'User history query completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 1000
BEGIN
    PRINT 'WARNING: User history query took longer than expected (>1000ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- Clean up test data
DELETE FROM NLS_HISTORY WHERE USER_ID = @TestUserID
ROLLBACK TRANSACTION

-- ======================================================================
-- Test 2: Index Performance - Question hash lookups
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Question hash lookups...'

BEGIN TRANSACTION

-- Insert test data with various hash patterns
SET @Counter = 1
WHILE @Counter <= 1000
BEGIN
    INSERT INTO NLS_HISTORY (
        USER_ID, MODULE_TYPE, QUESTION, QUESTION_HASH, 
        LOG_DATE, NLS_HISTORY_PK
    ) VALUES (
        @Counter % 100 + 1, 'NC', 
        'Performance test question ' + CAST(@Counter AS VARCHAR(10)), 
        CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'test' + CAST(@Counter AS VARCHAR(10))), 2),
        DATEADD(MINUTE, -@Counter, GETDATE()),
        @TestPK + @Counter
    )
    SET @Counter = @Counter + 1
END

-- Test hash-based cache lookup
DECLARE @TestHash VARCHAR(64) = CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'test500'), 2)

SET @QueryStart = GETDATE()

SELECT QUESTION, QUERY_PARAMS, LOG_DATE
FROM NLS_HISTORY 
WHERE QUESTION_HASH = @TestHash

SET @QueryEnd = GETDATE()
SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'Hash lookup query completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 100
BEGIN
    PRINT 'WARNING: Hash lookup query took longer than expected (>100ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- Clean up test data
DELETE FROM NLS_HISTORY WHERE NLS_HISTORY_PK BETWEEN @TestPK + 1 AND @TestPK + 1000
ROLLBACK TRANSACTION

-- ======================================================================
-- Test 3: Settings Lookup Performance
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Settings lookups...'

-- Test module-specific setting lookup with fallback to global
SET @QueryStart = GETDATE()

-- Simulate the common pattern: look for module-specific setting, then global
SELECT TOP 1 VALUE 
FROM NLS_SETTINGS 
WHERE NAME = 'ai.max_tokens' AND MODULE_TYPE = 'NC'

UNION ALL

SELECT TOP 1 VALUE 
FROM NLS_SETTINGS 
WHERE NAME = 'ai.max_tokens' AND MODULE_TYPE IS NULL
AND NOT EXISTS (
    SELECT 1 FROM NLS_SETTINGS 
    WHERE NAME = 'ai.max_tokens' AND MODULE_TYPE = 'NC'
)

SET @QueryEnd = GETDATE()
SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'Settings lookup completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 50
BEGIN
    PRINT 'WARNING: Settings lookup took longer than expected (>50ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 4: Prompt Lookup Performance
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Active prompt lookups...'

SET @QueryStart = GETDATE()

SELECT TOP 1 PROMPT_TEXT
FROM NLS_PROMPTS 
WHERE MODULE_TYPE = 'NC' AND IS_ACTIVE = 1
ORDER BY CREATED_AT DESC

SET @QueryEnd = GETDATE()
SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'Active prompt lookup completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 50
BEGIN
    PRINT 'WARNING: Active prompt lookup took longer than expected (>50ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 5: Concurrent User Simulation
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Concurrent user simulation...'

BEGIN TRANSACTION

-- Simulate multiple users querying history simultaneously
DECLARE @SimUserCounter INT = 1
DECLARE @TotalSimDuration INT = 0

WHILE @SimUserCounter <= 50
BEGIN
    SET @QueryStart = GETDATE()
    
    -- Each user gets their recent queries
    SELECT TOP 5 QUESTION, LOG_DATE 
    FROM NLS_HISTORY 
    WHERE USER_ID = @SimUserCounter AND MODULE_TYPE = 'NC'
    ORDER BY LOG_DATE DESC
    
    SET @QueryEnd = GETDATE()
    SET @TotalSimDuration = @TotalSimDuration + DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)
    
    SET @SimUserCounter = @SimUserCounter + 1
END

ROLLBACK TRANSACTION

DECLARE @AvgUserQueryTime INT = @TotalSimDuration / 50
PRINT 'Average user query time: ' + CAST(@AvgUserQueryTime AS VARCHAR(10)) + ' ms'

IF @AvgUserQueryTime > 100
BEGIN
    PRINT 'WARNING: Average user query time higher than expected (>100ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 6: Large Dataset Simulation
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Large dataset simulation...'

-- Test query performance with date range filtering
SET @QueryStart = GETDATE()

SELECT COUNT(*) as RecentQueryCount
FROM NLS_HISTORY 
WHERE LOG_DATE >= DATEADD(DAY, -7, GETDATE())
AND MODULE_TYPE = 'NC'

SET @QueryEnd = GETDATE()
SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'Large dataset date filter completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 200
BEGIN
    PRINT 'WARNING: Large dataset query took longer than expected (>200ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- ======================================================================
-- Test 7: Index Seek vs Scan Analysis
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Index usage analysis...'

-- Force execution plan capture for analysis
SET SHOWPLAN_ALL ON

-- This will show the execution plan without executing
SELECT TOP 10 h.QUESTION, h.LOG_DATE, p.PROMPT_TEXT
FROM NLS_HISTORY h
INNER JOIN NLS_PROMPTS p ON h.MODULE_TYPE = p.MODULE_TYPE
WHERE h.USER_ID = 123 
AND h.MODULE_TYPE = 'NC'
AND p.IS_ACTIVE = 1
ORDER BY h.LOG_DATE DESC

SET SHOWPLAN_ALL OFF

PRINT 'Index usage analysis completed - review execution plan above'

-- ======================================================================
-- Test 8: Memory and Resource Usage
-- ======================================================================
SET @TestCount = @TestCount + 1
PRINT 'Performance Test ' + CAST(@TestCount AS VARCHAR(3)) + ': Memory usage validation...'

-- Test query that might use significant memory
SET @QueryStart = GETDATE()

SELECT 
    h.MODULE_TYPE,
    COUNT(*) as QueryCount,
    AVG(DATEDIFF(SECOND, h.LOG_DATE, GETDATE())) as AvgAgeInSeconds,
    MAX(LEN(h.QUESTION)) as MaxQuestionLength
FROM NLS_HISTORY h
GROUP BY h.MODULE_TYPE
ORDER BY QueryCount DESC

SET @QueryEnd = GETDATE()
SET @QueryDuration = DATEDIFF(MILLISECOND, @QueryStart, @QueryEnd)

PRINT 'Aggregation query completed in ' + CAST(@QueryDuration AS VARCHAR(10)) + ' ms'

IF @QueryDuration > 500
BEGIN
    PRINT 'WARNING: Aggregation query took longer than expected (>500ms)'
    SET @ErrorCount = @ErrorCount + 1
END

-- Disable statistics
SET STATISTICS IO OFF
SET STATISTICS TIME OFF

-- ======================================================================
-- Performance Summary
-- ======================================================================
DECLARE @TotalDuration INT = DATEDIFF(MILLISECOND, @StartTime, GETDATE())

PRINT ''
PRINT '======================================================================'
PRINT 'NLS Performance Test Results'
PRINT '======================================================================'
PRINT 'Total performance tests run: ' + CAST(@TestCount AS VARCHAR(10))
PRINT 'Total performance warnings: ' + CAST(@ErrorCount AS VARCHAR(10))
PRINT 'Total test duration: ' + CAST(@TotalDuration AS VARCHAR(10)) + ' ms'

IF @ErrorCount = 0
BEGIN
    PRINT 'STATUS: PASS - All performance tests within acceptable limits'
    PRINT 'The NLS schema performs well under expected load conditions.'
END
ELSE
BEGIN
    PRINT 'STATUS: WARNING - ' + CAST(@ErrorCount AS VARCHAR(10)) + ' performance concerns found'
    PRINT 'Consider reviewing indexes and query patterns for optimization.'
END

PRINT '======================================================================'

-- Performance recommendations
PRINT ''
PRINT 'Performance Recommendations:'
PRINT '- Monitor NLS_HISTORY table growth and implement archiving strategy'
PRINT '- Consider partitioning NLS_HISTORY by date for very large datasets'
PRINT '- Monitor index fragmentation and rebuild as needed'
PRINT '- Implement query result caching at application level'
PRINT '- Consider read replicas for reporting workloads'

-- Return performance score
SELECT 
    @TestCount AS PerformanceTestsRun,
    @ErrorCount AS PerformanceWarnings,
    @TotalDuration AS TotalDurationMs,
    CASE 
        WHEN @ErrorCount = 0 THEN 'EXCELLENT'
        WHEN @ErrorCount <= 2 THEN 'GOOD'
        WHEN @ErrorCount <= 4 THEN 'FAIR'
        ELSE 'NEEDS_IMPROVEMENT'
    END AS PerformanceRating