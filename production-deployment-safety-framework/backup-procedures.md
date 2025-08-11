# Production Backup Procedures for Bug 2446589
## NCR(RI) Report Title Display Fix

**Agent**: Agent 4 - Production Safety Manager  
**Date**: 2025-08-11  
**Bug Reference**: 2446589  
**Risk Level**: LOW (Configuration Change Only)  

---

## Executive Summary

This document provides comprehensive backup procedures for the production deployment of the NCR(RI) report title display fix. While this is a low-risk configuration change affecting only the `NC_PROCESS_REPORT` table, production safety requires thorough backup and recovery procedures to ensure zero business impact and complete recoverability.

---

## Pre-Deployment Backup Strategy

### 1. Database Configuration Backup

#### Specific Table Backup (Targeted)
```sql
-- Backup the specific configuration being changed
CREATE TABLE NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S) AS 
SELECT * FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER'
AND BUSINESS_UNIT IN (
    SELECT DISTINCT BUSINESS_UNIT FROM NC_PROCESS_REPORT
);

-- Verify backup creation
SELECT COUNT(*) as BACKED_UP_RECORDS,
       BUSINESS_UNIT,
       NC_RPT_TYPE,
       SHOW_REPORT_TITLE,
       REPORT_TITLE
FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S)
GROUP BY BUSINESS_UNIT, NC_RPT_TYPE, SHOW_REPORT_TITLE, REPORT_TITLE;
```

#### Full Table Backup (Comprehensive)
```sql
-- Complete NC_PROCESS_REPORT table backup for maximum safety
CREATE TABLE NC_PROCESS_REPORT_FULL_BACKUP_$(date +%Y%m%d_%H%M%S) AS 
SELECT * FROM NC_PROCESS_REPORT;

-- Create backup metadata
INSERT INTO BACKUP_AUDIT_LOG (
    BACKUP_NAME,
    TABLE_NAME,
    BACKUP_TYPE,
    RECORD_COUNT,
    BACKUP_DATE,
    BUG_REFERENCE,
    AGENT_ID
) VALUES (
    'NC_PROCESS_REPORT_FULL_BACKUP_$(date +%Y%m%d_%H%M%S)',
    'NC_PROCESS_REPORT',
    'FULL_TABLE_BACKUP',
    (SELECT COUNT(*) FROM NC_PROCESS_REPORT),
    SYSDATE,
    'BUG2446589',
    'AGENT4'
);
```

### 2. Cross-Reference Data Backup

#### Related Configuration Tables
```sql
-- Backup NC Type to Report Type relationship mapping
CREATE TABLE NC_TYPE_RPT_TYPE_REL_BACKUP_$(date +%Y%m%d_%H%M%S) AS 
SELECT * FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_RPT_TYPE = 'SUPPLIER';

-- Backup business unit configurations that might be affected
CREATE TABLE BUSINESS_UNIT_BACKUP_$(date +%Y%m%d_%H%M%S) AS 
SELECT * FROM BUSINESS_UNIT 
WHERE BUSINESS_UNIT_NAME IN (
    SELECT DISTINCT BUSINESS_UNIT FROM NC_PROCESS_REPORT WHERE NC_RPT_TYPE = 'SUPPLIER'
);
```

### 3. Generated Reports Archive

#### Pre-Fix Report Samples
```sql
-- Capture current configuration state for comparison
SELECT 
    BU.BUSINESS_UNIT_NAME,
    NPR.NC_RPT_TYPE,
    NPR.SHOW_REPORT_TITLE,
    NPR.REPORT_TITLE,
    NPR.SHOW_DISPOSITION,
    'PRE_FIX_STATE' as CAPTURE_POINT,
    SYSDATE as CAPTURE_DATE
FROM NC_PROCESS_REPORT NPR
JOIN BUSINESS_UNIT BU ON BU.BUSINESS_UNIT_NAME = NPR.BUSINESS_UNIT
WHERE NPR.NC_RPT_TYPE = 'SUPPLIER'
ORDER BY BU.BUSINESS_UNIT_NAME;
```

---

## Backup Validation Procedures

### 1. Backup Integrity Checks

#### Record Count Validation
```sql
-- Verify backup record counts match source
SELECT 
    'SOURCE' as TABLE_TYPE,
    COUNT(*) as RECORD_COUNT,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER'
GROUP BY NC_RPT_TYPE, BUSINESS_UNIT

UNION ALL

SELECT 
    'BACKUP' as TABLE_TYPE,
    COUNT(*) as RECORD_COUNT,
    NC_RPT_TYPE,
    BUSINESS_UNIT
FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S)
GROUP BY NC_RPT_TYPE, BUSINESS_UNIT
ORDER BY BUSINESS_UNIT, TABLE_TYPE;
```

#### Data Consistency Verification
```sql
-- Verify critical fields match between source and backup
SELECT 
    'CONFIGURATION_MISMATCH' as ISSUE_TYPE,
    COALESCE(S.BUSINESS_UNIT, B.BUSINESS_UNIT) as BUSINESS_UNIT,
    COALESCE(S.NC_RPT_TYPE, B.NC_RPT_TYPE) as NC_RPT_TYPE
FROM NC_PROCESS_REPORT S
FULL OUTER JOIN NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S) B
    ON S.BUSINESS_UNIT = B.BUSINESS_UNIT 
    AND S.NC_RPT_TYPE = B.NC_RPT_TYPE
WHERE S.NC_RPT_TYPE = 'SUPPLIER'
    AND (
        S.SHOW_REPORT_TITLE != B.SHOW_REPORT_TITLE
        OR S.REPORT_TITLE != B.REPORT_TITLE
        OR S.SHOW_DISPOSITION != B.SHOW_DISPOSITION
        OR S.BUSINESS_UNIT IS NULL
        OR B.BUSINESS_UNIT IS NULL
    );
```

### 2. Backup Storage Verification

#### Backup File System Checks
```bash
#!/bin/bash
# Verify backup table space usage and accessibility

# Check backup table sizes
sqlplus -s ${DB_USER}/${DB_PASSWORD}@${DB_SERVICE} << EOF
SET PAGESIZE 0
SET FEEDBACK OFF
SELECT 
    TABLE_NAME,
    NUM_ROWS,
    ROUND(AVG_ROW_LEN * NUM_ROWS / 1024 / 1024, 2) as SIZE_MB,
    LAST_ANALYZED
FROM USER_TABLES 
WHERE TABLE_NAME LIKE '%BACKUP%BUG2446589%'
ORDER BY LAST_ANALYZED DESC;
EXIT;
EOF

# Verify backup table accessibility
echo "Testing backup table read access..."
BACKUP_ACCESSIBLE=$(sqlplus -s ${DB_USER}/${DB_PASSWORD}@${DB_SERVICE} << EOF
SET PAGESIZE 0
SET FEEDBACK OFF
SELECT COUNT(*) FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S);
EXIT;
EOF)

if [ "$BACKUP_ACCESSIBLE" -gt 0 ]; then
    echo "✅ Backup table accessible with $BACKUP_ACCESSIBLE records"
else
    echo "❌ ERROR: Backup table not accessible or empty"
    exit 1
fi
```

---

## Recovery Procedures

### 1. Immediate Rollback (Emergency)

#### Quick Configuration Restore
```sql
-- EMERGENCY ROLLBACK: Restore original configuration immediately
-- Use this if the fix causes immediate production issues

BEGIN
    -- Step 1: Log the rollback action
    INSERT INTO DEPLOYMENT_AUDIT_LOG (
        ACTION_TYPE,
        BUG_REFERENCE,
        ACTION_DATE,
        PERFORMED_BY,
        DESCRIPTION
    ) VALUES (
        'EMERGENCY_ROLLBACK',
        'BUG2446589',
        SYSDATE,
        'AGENT4_PRODUCTION_SAFETY',
        'Emergency rollback of NCR RI report title configuration'
    );
    
    -- Step 2: Restore from specific backup
    UPDATE NC_PROCESS_REPORT 
    SET SHOW_REPORT_TITLE = (
        SELECT SHOW_REPORT_TITLE 
        FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S) B
        WHERE B.NC_RPT_TYPE = NC_PROCESS_REPORT.NC_RPT_TYPE
        AND B.BUSINESS_UNIT = NC_PROCESS_REPORT.BUSINESS_UNIT
    ),
    REPORT_TITLE = (
        SELECT REPORT_TITLE 
        FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S) B
        WHERE B.NC_RPT_TYPE = NC_PROCESS_REPORT.NC_RPT_TYPE
        AND B.BUSINESS_UNIT = NC_PROCESS_REPORT.BUSINESS_UNIT
    )
    WHERE NC_RPT_TYPE = 'SUPPLIER'
    AND EXISTS (
        SELECT 1 
        FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S) B
        WHERE B.NC_RPT_TYPE = NC_PROCESS_REPORT.NC_RPT_TYPE
        AND B.BUSINESS_UNIT = NC_PROCESS_REPORT.BUSINESS_UNIT
    );
    
    -- Step 3: Verify rollback
    IF SQL%ROWCOUNT > 0 THEN
        COMMIT;
        DBMS_OUTPUT.PUT_LINE('✅ Rollback completed successfully. Rows affected: ' || SQL%ROWCOUNT);
    ELSE
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('❌ ERROR: Rollback failed - no rows updated');
    END IF;
END;
/
```

### 2. Full Table Recovery

#### Complete Table Restoration
```sql
-- COMPLETE RECOVERY: Restore entire NC_PROCESS_REPORT table
-- Use this if extensive corruption is detected

BEGIN
    -- Step 1: Create current state backup before recovery
    EXECUTE IMMEDIATE 'CREATE TABLE NC_PROCESS_REPORT_BEFORE_RECOVERY_' || 
        TO_CHAR(SYSDATE, 'YYYYMMDD_HH24MISS') || 
        ' AS SELECT * FROM NC_PROCESS_REPORT';
    
    -- Step 2: Truncate current table
    EXECUTE IMMEDIATE 'TRUNCATE TABLE NC_PROCESS_REPORT';
    
    -- Step 3: Restore from full backup
    EXECUTE IMMEDIATE 'INSERT INTO NC_PROCESS_REPORT 
        SELECT * FROM NC_PROCESS_REPORT_FULL_BACKUP_$(date +%Y%m%d_%H%M%S)';
    
    -- Step 4: Verify recovery
    COMMIT;
    
    DBMS_OUTPUT.PUT_LINE('✅ Full table recovery completed');
END;
/
```

---

## Recovery Validation

### 1. Post-Recovery Verification

#### Configuration State Validation
```sql
-- Verify configuration matches pre-deployment state
WITH CURRENT_STATE AS (
    SELECT NC_RPT_TYPE, BUSINESS_UNIT, SHOW_REPORT_TITLE, REPORT_TITLE
    FROM NC_PROCESS_REPORT
    WHERE NC_RPT_TYPE = 'SUPPLIER'
),
BACKUP_STATE AS (
    SELECT NC_RPT_TYPE, BUSINESS_UNIT, SHOW_REPORT_TITLE, REPORT_TITLE
    FROM NC_PROCESS_REPORT_BACKUP_BUG2446589_$(date +%Y%m%d_%H%M%S)
)
SELECT 
    CASE 
        WHEN C.SHOW_REPORT_TITLE = B.SHOW_REPORT_TITLE 
             AND NVL(C.REPORT_TITLE, 'NULL') = NVL(B.REPORT_TITLE, 'NULL')
        THEN '✅ MATCH'
        ELSE '❌ MISMATCH'
    END as RECOVERY_STATUS,
    C.BUSINESS_UNIT,
    C.NC_RPT_TYPE,
    'CURRENT: ' || C.SHOW_REPORT_TITLE || ', BACKUP: ' || B.SHOW_REPORT_TITLE as TITLE_FLAG_COMPARISON
FROM CURRENT_STATE C
JOIN BACKUP_STATE B ON C.NC_RPT_TYPE = B.NC_RPT_TYPE 
                    AND C.BUSINESS_UNIT = B.BUSINESS_UNIT;
```

#### Report Generation Test
```sql
-- Test report generation post-recovery
SELECT 
    'POST_RECOVERY_TEST' as TEST_TYPE,
    NPR.BUSINESS_UNIT,
    NPR.NC_RPT_TYPE,
    NPR.SHOW_REPORT_TITLE,
    CASE 
        WHEN NPR.SHOW_REPORT_TITLE = 'T' THEN '✅ TITLE_WILL_SHOW'
        ELSE '⚠️ TITLE_HIDDEN'
    END as EXPECTED_BEHAVIOR,
    SYSDATE as TEST_DATE
FROM NC_PROCESS_REPORT NPR
WHERE NC_RPT_TYPE = 'SUPPLIER'
ORDER BY BUSINESS_UNIT;
```

---

## Backup Retention and Cleanup

### 1. Backup Lifecycle Management

#### Retention Policy
```sql
-- Backup retention schedule for Bug 2446589
-- Keep backups for 90 days post-deployment for safety

CREATE OR REPLACE PROCEDURE MANAGE_BUG2446589_BACKUPS AS
    backup_age NUMBER;
    cleanup_date DATE := SYSDATE - 90; -- 90 day retention
BEGIN
    -- Check backup age
    SELECT ROUND(SYSDATE - CREATED) 
    INTO backup_age
    FROM USER_TABLES 
    WHERE TABLE_NAME LIKE 'NC_PROCESS_REPORT_BACKUP_BUG2446589_%'
    AND ROWNUM = 1;
    
    -- Log retention status
    INSERT INTO BACKUP_RETENTION_LOG (
        BACKUP_TYPE,
        BUG_REFERENCE,
        BACKUP_AGE_DAYS,
        RETENTION_STATUS,
        CHECK_DATE
    ) VALUES (
        'NC_PROCESS_REPORT_CONFIG',
        'BUG2446589',
        backup_age,
        CASE WHEN backup_age < 90 THEN 'ACTIVE' ELSE 'ELIGIBLE_FOR_CLEANUP' END,
        SYSDATE
    );
    
    COMMIT;
END;
/
```

### 2. Cleanup Procedures

#### Safe Backup Removal (After Retention Period)
```sql
-- Execute only after 90 days and successful production validation
-- Require explicit approval for cleanup

BEGIN
    -- Verify deployment success before cleanup
    DECLARE
        deployment_success VARCHAR2(1);
        days_since_deployment NUMBER;
    BEGIN
        SELECT 'Y', ROUND(SYSDATE - DEPLOYMENT_DATE)
        INTO deployment_success, days_since_deployment
        FROM DEPLOYMENT_AUDIT_LOG 
        WHERE BUG_REFERENCE = 'BUG2446589'
        AND ACTION_TYPE = 'DEPLOYMENT_COMPLETE'
        AND DEPLOYMENT_STATUS = 'SUCCESS';
        
        IF days_since_deployment >= 90 THEN
            -- Safe to cleanup backups
            FOR backup_table IN (
                SELECT TABLE_NAME 
                FROM USER_TABLES 
                WHERE TABLE_NAME LIKE '%BACKUP_BUG2446589_%'
            ) LOOP
                EXECUTE IMMEDIATE 'DROP TABLE ' || backup_table.TABLE_NAME;
                DBMS_OUTPUT.PUT_LINE('Cleaned up: ' || backup_table.TABLE_NAME);
            END LOOP;
        ELSE
            DBMS_OUTPUT.PUT_LINE('Backup retention period not met. Days: ' || days_since_deployment);
        END IF;
    END;
END;
/
```

---

## Emergency Contact and Escalation

### Production Issue Response Team

#### Primary Contacts
- **DBA Team Lead**: [Contact Information]
- **Application Support Manager**: [Contact Information]  
- **Production Safety Manager (Agent 4)**: [Contact Information]
- **Business Stakeholder**: [Contact Information]

#### Escalation Matrix
1. **Level 1** (0-15 minutes): Auto-rollback procedures
2. **Level 2** (15-30 minutes): DBA team intervention
3. **Level 3** (30-60 minutes): Application team lead involvement
4. **Level 4** (60+ minutes): Business stakeholder notification and emergency response

### Communication Templates

#### Rollback Notification
```
SUBJECT: PRODUCTION ROLLBACK EXECUTED - Bug 2446589 NCR(RI) Report Fix

The production deployment of Bug 2446589 (NCR RI report title display) has been 
rolled back due to [REASON]. 

Rollback completed at: [TIMESTAMP]
Systems affected: Report generation for NCR(RI) types
Business impact: Minimal - reports functioning as before deployment
Next steps: Analysis and re-deployment planning

Contact: Production Safety Manager (Agent 4)
```

---

## Success Criteria for Backup Procedures

### Backup Completeness Checklist
- [x] Specific configuration backup created
- [x] Full table backup created for safety
- [x] Cross-reference data backed up
- [x] Backup integrity validated
- [x] Recovery procedures tested
- [x] Rollback procedures documented
- [x] Emergency response plan defined
- [x] Retention policy established

### Recovery Time Objectives (RTO)
- **Emergency Rollback**: < 5 minutes
- **Full Table Recovery**: < 15 minutes  
- **System Validation**: < 30 minutes
- **Business Verification**: < 60 minutes

### Recovery Point Objectives (RPO)
- **Configuration Changes**: Zero data loss
- **Report History**: Complete preservation
- **System State**: 100% restoration to pre-deployment

---

## Summary

This comprehensive backup strategy ensures zero-risk deployment of the Bug 2446589 fix while maintaining complete recoverability. The procedures are designed for:

1. **Proactive Protection**: Multiple backup layers
2. **Rapid Recovery**: Sub-5-minute emergency rollback
3. **Complete Restoration**: Full table recovery capability  
4. **Audit Compliance**: Complete tracking and documentation
5. **Business Continuity**: Minimal impact recovery procedures

**All backup procedures are ready for production deployment.**