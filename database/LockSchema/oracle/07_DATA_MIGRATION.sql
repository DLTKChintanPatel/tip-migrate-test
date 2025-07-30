SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Running data migration for existing records');
end;
/

-- Script to migrate existing records to support the new locking system
-- This script safely adds version tracking to existing records without disrupting operations

-- Step 1: Initialize version numbers for existing NONCONFORM records
DECLARE
    v_record_count NUMBER := 0;
    v_batch_size NUMBER := 1000;
    v_total_records NUMBER := 0;
    v_processed NUMBER := 0;
BEGIN
    -- Get total count of records to process
    SELECT COUNT(*) INTO v_total_records 
    FROM NONCONFORM 
    WHERE RECORD_VERSION IS NULL OR RECORD_VERSION = 0;
    
    dbms_output.put_line('Found ' || v_total_records || ' NONCONFORM records to initialize');
    
    IF v_total_records > 0 THEN
        -- Process in batches to avoid locking issues
        LOOP
            UPDATE NONCONFORM 
            SET RECORD_VERSION = 1,
                VERSION_UPDATED_BY = NVL(WHO_MODIFIED, 'MIGRATION'),
                VERSION_UPDATED_DATE = NVL(DATE_MODIFIED, SYSDATE)
            WHERE (RECORD_VERSION IS NULL OR RECORD_VERSION = 0)
              AND ROWNUM <= v_batch_size;
            
            v_record_count := SQL%ROWCOUNT;
            v_processed := v_processed + v_record_count;
            
            EXIT WHEN v_record_count = 0;
            
            COMMIT;
            
            -- Log progress every 10 batches
            IF MOD(v_processed, v_batch_size * 10) = 0 THEN
                dbms_output.put_line('Processed ' || v_processed || ' of ' || v_total_records || ' NONCONFORM records');
            END IF;
        END LOOP;
        
        dbms_output.put_line('Initialized version tracking for ' || v_processed || ' NONCONFORM records');
    END IF;
END;
/

-- Step 2: Initialize version numbers for existing CALINE records (if table exists)
DECLARE
    v_table_exists NUMBER;
    v_record_count NUMBER := 0;
    v_batch_size NUMBER := 1000;
    v_total_records NUMBER := 0;
    v_processed NUMBER := 0;
BEGIN
    SELECT COUNT(*) INTO v_table_exists FROM user_tables WHERE table_name = 'CALINE';
    
    IF v_table_exists > 0 THEN
        EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM CALINE WHERE RECORD_VERSION IS NULL OR RECORD_VERSION = 0' INTO v_total_records;
        
        dbms_output.put_line('Found ' || v_total_records || ' CALINE records to initialize');
        
        IF v_total_records > 0 THEN
            LOOP
                EXECUTE IMMEDIATE '
                    UPDATE CALINE 
                    SET RECORD_VERSION = 1,
                        VERSION_UPDATED_BY = NVL(WHO_MODIFIED, ''MIGRATION''),
                        VERSION_UPDATED_DATE = NVL(DATE_MODIFIED, SYSDATE)
                    WHERE (RECORD_VERSION IS NULL OR RECORD_VERSION = 0)
                      AND ROWNUM <= :1' USING v_batch_size;
                
                v_record_count := SQL%ROWCOUNT;
                v_processed := v_processed + v_record_count;
                
                EXIT WHEN v_record_count = 0;
                
                COMMIT;
                
                IF MOD(v_processed, v_batch_size * 10) = 0 THEN
                    dbms_output.put_line('Processed ' || v_processed || ' of ' || v_total_records || ' CALINE records');
                END IF;
            END LOOP;
            
            dbms_output.put_line('Initialized version tracking for ' || v_processed || ' CALINE records');
        END IF;
    END IF;
END;
/

-- Step 3: Initialize version numbers for other tables
DECLARE
    TYPE table_info_rec IS RECORD (
        table_name VARCHAR2(30),
        key_column VARCHAR2(30)
    );
    TYPE table_info_array IS TABLE OF table_info_rec;
    
    v_tables table_info_array := table_info_array(
        table_info_rec('CH_COMPLAINT', 'CHSN'),
        table_info_rec('IP_RECORD', 'IPSN'),
        table_info_rec('RI_RECORD', 'RISN')
    );
    
    v_table_exists NUMBER;
    v_record_count NUMBER := 0;
    v_batch_size NUMBER := 1000;
    v_total_records NUMBER := 0;
    v_processed NUMBER := 0;
    v_sql VARCHAR2(4000);
    
BEGIN
    FOR i IN 1..v_tables.COUNT LOOP
        -- Check if table exists
        SELECT COUNT(*) INTO v_table_exists 
        FROM user_tables 
        WHERE table_name = v_tables(i).table_name;
        
        IF v_table_exists > 0 THEN
            -- Check if table has version columns
            SELECT COUNT(*) INTO v_table_exists
            FROM user_tab_columns
            WHERE table_name = v_tables(i).table_name 
              AND column_name = 'RECORD_VERSION';
            
            IF v_table_exists > 0 THEN
                -- Get count of records to process
                v_sql := 'SELECT COUNT(*) FROM ' || v_tables(i).table_name || 
                        ' WHERE RECORD_VERSION IS NULL OR RECORD_VERSION = 0';
                EXECUTE IMMEDIATE v_sql INTO v_total_records;
                
                dbms_output.put_line('Found ' || v_total_records || ' ' || v_tables(i).table_name || ' records to initialize');
                
                IF v_total_records > 0 THEN
                    v_processed := 0;
                    LOOP
                        v_sql := 'UPDATE ' || v_tables(i).table_name || ' 
                                SET RECORD_VERSION = 1,
                                    VERSION_UPDATED_BY = NVL(WHO_MODIFIED, ''MIGRATION''),
                                    VERSION_UPDATED_DATE = NVL(DATE_MODIFIED, SYSDATE)
                                WHERE (RECORD_VERSION IS NULL OR RECORD_VERSION = 0)
                                  AND ROWNUM <= :1';
                        EXECUTE IMMEDIATE v_sql USING v_batch_size;
                        
                        v_record_count := SQL%ROWCOUNT;
                        v_processed := v_processed + v_record_count;
                        
                        EXIT WHEN v_record_count = 0;
                        
                        COMMIT;
                    END LOOP;
                    
                    dbms_output.put_line('Initialized version tracking for ' || v_processed || ' ' || v_tables(i).table_name || ' records');
                END IF;
            END IF;
        END IF;
    END LOOP;
END;
/

-- Step 4: Create initial audit records for migration
INSERT INTO NC_VERSION_AUDIT_TRAIL (
    VERSION_AUDIT_ID,
    RECORD_TYPE,
    RECORD_KEY,
    OLD_VERSION,
    NEW_VERSION,
    CHANGE_TYPE,
    USER_ID,
    CHANGED_FIELDS,
    FIELD_CHANGES,
    CREATED_DATE,
    CREATED_BY
)
SELECT 
    SEQ_NC_VERSION_AUDIT_ID.NEXTVAL,
    'NC',
    TO_CHAR(NCSN),
    NULL,
    1,
    'INSERT',
    'MIGRATION',
    '["migration_initialization"]',
    '{"migration": "initialized_version_tracking", "date": "' || TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') || '"}',
    SYSDATE,
    'MIGRATION'
FROM NONCONFORM
WHERE RECORD_VERSION = 1
  AND VERSION_UPDATED_BY = 'MIGRATION'
  AND ROWNUM <= 1000; -- Limit to avoid overwhelming the audit table

dbms_output.put_line('Created initial audit records for migrated data');

-- Step 5: Validate migration
DECLARE
    v_nonconform_count NUMBER;
    v_null_version_count NUMBER;
    v_audit_count NUMBER;
BEGIN
    -- Count total NONCONFORM records
    SELECT COUNT(*) INTO v_nonconform_count FROM NONCONFORM;
    
    -- Count records with null or zero versions
    SELECT COUNT(*) INTO v_null_version_count 
    FROM NONCONFORM 
    WHERE RECORD_VERSION IS NULL OR RECORD_VERSION = 0;
    
    -- Count audit records
    SELECT COUNT(*) INTO v_audit_count 
    FROM NC_VERSION_AUDIT_TRAIL 
    WHERE CHANGE_TYPE = 'INSERT' AND USER_ID = 'MIGRATION';
    
    dbms_output.put_line('Migration Validation Results:');
    dbms_output.put_line('- Total NONCONFORM records: ' || v_nonconform_count);
    dbms_output.put_line('- Records with null/zero version: ' || v_null_version_count);
    dbms_output.put_line('- Migration audit records created: ' || v_audit_count);
    
    IF v_null_version_count = 0 THEN
        dbms_output.put_line('✓ Migration completed successfully - all records have version numbers');
    ELSE
        dbms_output.put_line('⚠ Warning: ' || v_null_version_count || ' records still need version initialization');
    END IF;
END;
/

-- Step 6: Create migration summary report
CREATE OR REPLACE VIEW V_MIGRATION_SUMMARY AS
SELECT 
    'NONCONFORM' AS TABLE_NAME,
    COUNT(*) AS TOTAL_RECORDS,
    COUNT(CASE WHEN RECORD_VERSION > 0 THEN 1 END) AS VERSIONED_RECORDS,
    COUNT(CASE WHEN RECORD_VERSION IS NULL OR RECORD_VERSION = 0 THEN 1 END) AS UNVERSIONED_RECORDS,
    ROUND(COUNT(CASE WHEN RECORD_VERSION > 0 THEN 1 END) * 100.0 / COUNT(*), 2) AS COMPLETION_PERCENTAGE
FROM NONCONFORM
UNION ALL
SELECT 
    'CALINE' AS TABLE_NAME,
    CASE WHEN EXISTS (SELECT 1 FROM user_tables WHERE table_name = 'CALINE') THEN
        (SELECT COUNT(*) FROM CALINE)
    ELSE 0 END,
    CASE WHEN EXISTS (SELECT 1 FROM user_tables WHERE table_name = 'CALINE') THEN
        (SELECT COUNT(CASE WHEN RECORD_VERSION > 0 THEN 1 END) FROM CALINE)
    ELSE 0 END,
    CASE WHEN EXISTS (SELECT 1 FROM user_tables WHERE table_name = 'CALINE') THEN
        (SELECT COUNT(CASE WHEN RECORD_VERSION IS NULL OR RECORD_VERSION = 0 THEN 1 END) FROM CALINE)
    ELSE 0 END,
    CASE WHEN EXISTS (SELECT 1 FROM user_tables WHERE table_name = 'CALINE') THEN
        ROUND((SELECT COUNT(CASE WHEN RECORD_VERSION > 0 THEN 1 END) FROM CALINE) * 100.0 / 
              (SELECT COUNT(*) FROM CALINE), 2)
    ELSE 100 END
FROM DUAL;

-- Display migration summary
SELECT * FROM V_MIGRATION_SUMMARY;

-- Step 7: Create post-migration verification procedures
CREATE OR REPLACE PROCEDURE VERIFY_LOCK_SYSTEM_INTEGRITY
IS
    v_error_count NUMBER := 0;
    v_warning_count NUMBER := 0;
    v_check_result VARCHAR2(4000);
BEGIN
    dbms_output.put_line('=== Lock System Integrity Check ===');
    
    -- Check 1: Verify all main tables have version columns
    FOR rec IN (SELECT table_name FROM user_tables WHERE table_name IN ('NONCONFORM', 'CALINE', 'CH_COMPLAINT', 'IP_RECORD', 'RI_RECORD')) LOOP
        SELECT COUNT(*) INTO v_check_result
        FROM user_tab_columns
        WHERE table_name = rec.table_name 
          AND column_name = 'RECORD_VERSION';
        
        IF v_check_result = 0 THEN
            dbms_output.put_line('❌ ERROR: Table ' || rec.table_name || ' missing RECORD_VERSION column');
            v_error_count := v_error_count + 1;
        ELSE
            dbms_output.put_line('✓ Table ' || rec.table_name || ' has version tracking');
        END IF;
    END LOOP;
    
    -- Check 2: Verify no records have null versions
    SELECT COUNT(*) INTO v_check_result
    FROM NONCONFORM 
    WHERE RECORD_VERSION IS NULL OR RECORD_VERSION = 0;
    
    IF v_check_result > 0 THEN
        dbms_output.put_line('⚠ WARNING: ' || v_check_result || ' NONCONFORM records have null/zero versions');
        v_warning_count := v_warning_count + 1;
    ELSE
        dbms_output.put_line('✓ All NONCONFORM records have valid version numbers');
    END IF;
    
    -- Check 3: Verify lock tables exist and are accessible
    BEGIN
        SELECT LOCK_ID INTO v_check_result FROM NC_RECORD_LOCKS WHERE ROWNUM = 1;
        dbms_output.put_line('✓ NC_RECORD_LOCKS table is accessible');
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            dbms_output.put_line('✓ NC_RECORD_LOCKS table is accessible (empty)');
        WHEN OTHERS THEN
            dbms_output.put_line('❌ ERROR: NC_RECORD_LOCKS table not accessible: ' || SQLERRM);
            v_error_count := v_error_count + 1;
    END;
    
    -- Check 4: Verify stored procedures exist
    FOR proc_name IN (SELECT 'ACQUIRE_RECORD_LOCK' AS name FROM DUAL UNION ALL
                     SELECT 'RELEASE_RECORD_LOCK' FROM DUAL UNION ALL
                     SELECT 'EXTEND_RECORD_LOCK' FROM DUAL UNION ALL
                     SELECT 'CLEANUP_EXPIRED_LOCKS' FROM DUAL) LOOP
        SELECT COUNT(*) INTO v_check_result
        FROM user_procedures
        WHERE object_name = proc_name.name;
        
        IF v_check_result = 0 THEN
            dbms_output.put_line('❌ ERROR: Procedure ' || proc_name.name || ' not found');
            v_error_count := v_error_count + 1;
        ELSE
            dbms_output.put_line('✓ Procedure ' || proc_name.name || ' exists');
        END IF;
    END LOOP;
    
    -- Summary
    dbms_output.put_line('=== Integrity Check Summary ===');
    dbms_output.put_line('Errors: ' || v_error_count);
    dbms_output.put_line('Warnings: ' || v_warning_count);
    
    IF v_error_count = 0 AND v_warning_count = 0 THEN
        dbms_output.put_line('🎉 Lock system integrity check PASSED');
    ELSIF v_error_count = 0 THEN
        dbms_output.put_line('⚠ Lock system integrity check PASSED with warnings');
    ELSE
        dbms_output.put_line('❌ Lock system integrity check FAILED');
    END IF;
END VERIFY_LOCK_SYSTEM_INTEGRITY;
/

-- Run the integrity check
EXEC VERIFY_LOCK_SYSTEM_INTEGRITY;

COMMIT;

dbms_output.put_line('Data migration completed successfully');

/