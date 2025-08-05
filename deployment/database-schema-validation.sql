-- Database Schema Validation for Inspector Remarks Implementation
-- Execute these queries to validate database schema before deployment

-- ============================================================================
-- 1. VERIFY GT_MEMO_TEXT TABLE EXISTS AND STRUCTURE
-- ============================================================================

-- Oracle Version
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE,
    DATA_LENGTH,
    NULLABLE,
    COLUMN_ID
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_MEMO_TEXT' 
ORDER BY COLUMN_ID;

-- Expected Results:
-- MTSN          NUMBER(10,0)    NOT NULL    1
-- R_STATUS      VARCHAR2(1)     NOT NULL    2  
-- BUSINESS_UNIT VARCHAR2(20)    NOT NULL    3
-- MEMO_TEXT     CLOB            NULL        4
-- GT_MEMO_TEXT_PK NUMBER(10,0)  NOT NULL    5

-- SQL Server Version (uncomment if using SQL Server)
/*
SELECT 
    TABLE_NAME = t.name,
    COLUMN_NAME = c.name,
    DATA_TYPE = ty.name,
    DATA_LENGTH = c.max_length,
    NULLABLE = CASE WHEN c.is_nullable = 1 THEN 'YES' ELSE 'NO' END,
    COLUMN_ID = c.column_id
FROM sys.tables t
JOIN sys.columns c ON t.object_id = c.object_id
JOIN sys.types ty ON c.user_type_id = ty.user_type_id
WHERE t.name = 'GT_MEMO_TEXT'
ORDER BY c.column_id;
*/

-- ============================================================================
-- 2. VERIFY GT_CAL_RECORD TABLE STRUCTURE (for join relationship)
-- ============================================================================

-- Oracle Version
SELECT 
    COLUMN_NAME,
    DATA_TYPE,
    NULLABLE
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_CAL_RECORD' 
AND COLUMN_NAME = 'CAL_RECORD_MTSN';

-- Expected Result: CAL_RECORD_MTSN NUMBER(10,0) NOT NULL

-- ============================================================================
-- 3. VERIFY FOREIGN KEY RELATIONSHIP (if exists)
-- ============================================================================

-- Oracle Version - Check for foreign key constraints
SELECT 
    constraint_name,
    constraint_type,
    table_name,
    r_constraint_name
FROM USER_CONSTRAINTS 
WHERE table_name = 'GT_MEMO_TEXT' 
AND constraint_type = 'R'
UNION ALL
SELECT 
    constraint_name,
    constraint_type,
    table_name,
    r_constraint_name
FROM USER_CONSTRAINTS 
WHERE table_name = 'GT_CAL_RECORD' 
AND constraint_type = 'R'
AND constraint_name LIKE '%MEMO%';

-- ============================================================================
-- 4. TEST DATA EXISTENCE AND JOIN RELATIONSHIP
-- ============================================================================

-- Test 1: Count records in GT_MEMO_TEXT
SELECT COUNT(*) as memo_text_count FROM GT_MEMO_TEXT;

-- Test 2: Count records in GT_CAL_RECORD
SELECT COUNT(*) as cal_record_count FROM GT_CAL_RECORD;

-- Test 3: Test the JOIN relationship (should not error)
SELECT 
    COUNT(*) as join_result_count
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN;

-- Test 4: Find records with inspector remarks (test data)
SELECT 
    cr.CAL_RECORD_MTSN,
    cr.CERTIFICATE_NUM,
    mt.MEMO_TEXT,
    LENGTH(mt.MEMO_TEXT) as memo_length
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
WHERE mt.MEMO_TEXT IS NOT NULL
AND ROWNUM <= 5;

-- Test 5: Verify specific test case (MTSN = 52 from the prompt)
SELECT 
    cr.CAL_RECORD_MTSN,
    cr.CERTIFICATE_NUM,
    cr.GTSN,
    mt.MEMO_TEXT
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
WHERE cr.CAL_RECORD_MTSN = 52;

-- ============================================================================
-- 5. PERFORMANCE TESTING - INDEX VALIDATION
-- ============================================================================

-- Oracle Version - Check for indexes on join columns
SELECT 
    index_name,
    table_name,
    column_name,
    column_position
FROM USER_IND_COLUMNS 
WHERE table_name IN ('GT_MEMO_TEXT', 'GT_CAL_RECORD')
AND column_name IN ('MTSN', 'CAL_RECORD_MTSN')
ORDER BY table_name, index_name, column_position;

-- Performance test - explain plan for the join query
EXPLAIN PLAN FOR
SELECT 
    cr.CAL_RECORD_MTSN,
    cr.CERTIFICATE_NUM,
    mt.MEMO_TEXT
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
WHERE cr.GTSN IS NOT NULL;

-- Display the execution plan
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);

-- ============================================================================
-- 6. DATA TYPE COMPATIBILITY TEST
-- ============================================================================

-- Verify that MTSN and CAL_RECORD_MTSN have compatible data types
SELECT 
    'GT_MEMO_TEXT' as table_name,
    'MTSN' as column_name,
    DATA_TYPE,
    DATA_PRECISION,
    DATA_SCALE
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_MEMO_TEXT' AND COLUMN_NAME = 'MTSN'
UNION ALL
SELECT 
    'GT_CAL_RECORD' as table_name,
    'CAL_RECORD_MTSN' as column_name,
    DATA_TYPE,
    DATA_PRECISION,
    DATA_SCALE
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_CAL_RECORD' AND COLUMN_NAME = 'CAL_RECORD_MTSN';

-- Both should be NUMBER(10,0) or compatible numeric types

-- ============================================================================
-- 7. VALIDATION SUMMARY REPORT
-- ============================================================================

-- Create a summary validation report
SELECT 
    'GT_MEMO_TEXT table exists' as validation_check,
    CASE WHEN COUNT(*) > 0 THEN 'PASS' ELSE 'FAIL' END as status
FROM USER_TABLES WHERE TABLE_NAME = 'GT_MEMO_TEXT'
UNION ALL
SELECT 
    'GT_CAL_RECORD table exists' as validation_check,
    CASE WHEN COUNT(*) > 0 THEN 'PASS' ELSE 'FAIL' END as status
FROM USER_TABLES WHERE TABLE_NAME = 'GT_CAL_RECORD'
UNION ALL
SELECT 
    'MTSN column exists in GT_MEMO_TEXT' as validation_check,
    CASE WHEN COUNT(*) > 0 THEN 'PASS' ELSE 'FAIL' END as status
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_MEMO_TEXT' AND COLUMN_NAME = 'MTSN'
UNION ALL
SELECT 
    'CAL_RECORD_MTSN column exists in GT_CAL_RECORD' as validation_check,
    CASE WHEN COUNT(*) > 0 THEN 'PASS' ELSE 'FAIL' END as status
FROM USER_TAB_COLUMNS 
WHERE TABLE_NAME = 'GT_CAL_RECORD' AND COLUMN_NAME = 'CAL_RECORD_MTSN'
UNION ALL
SELECT 
    'Join relationship functional' as validation_check,
    'PASS' as status
FROM GT_CAL_RECORD cr
LEFT JOIN GT_MEMO_TEXT mt ON cr.CAL_RECORD_MTSN = mt.MTSN
WHERE ROWNUM = 1;

-- ============================================================================
-- 8. DEPLOYMENT READINESS CHECK
-- ============================================================================

-- This query should complete without errors if database is ready
SELECT 
    'Database schema validation complete' as message,
    SYSDATE as validation_timestamp,
    USER as validated_by
FROM DUAL;

-- Final validation: The exact query that will be used in the application
SELECT 
    GT_CAL_RECORD.CAL_RECORD_MTSN,
    GT_CAL_RECORD.CERTIFICATE_NUM,
    GT_MASTER.MANUFACTURER,
    GT_MEMO_TEXT.MEMO_TEXT,
    GT_TYPE.CERT_REPORT_MTSN,
    GT_MASTER.GTYPE
FROM GT_CAL_RECORD 
JOIN GT_MASTER ON GT_CAL_RECORD.GTSN = GT_MASTER.GTSN 
JOIN GT_TYPE ON GT_MASTER.GTYPE = GT_TYPE.GTYPE 
LEFT JOIN GT_MEMO_TEXT ON GT_CAL_RECORD.CAL_RECORD_MTSN = GT_MEMO_TEXT.MTSN
WHERE GT_CAL_RECORD.GTSN IS NOT NULL
AND ROWNUM <= 3;

-- ============================================================================
-- EXPECTED OUTCOMES:
-- ============================================================================
-- 1. All table structure queries should return expected columns
-- 2. Join queries should execute without errors
-- 3. Performance explain plan should show efficient index usage
-- 4. Validation summary should show all PASS results
-- 5. Final application query should return sample data successfully
-- ============================================================================