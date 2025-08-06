# RI Master Skip Lot Audit Trail - Production Troubleshooting Guide

**Document Version**: 1.0
**Last Updated**: 2025-08-06
**Scope**: Post-deployment troubleshooting for skip lot audit trail fixes

## Emergency Response Overview
This guide provides step-by-step troubleshooting procedures for issues that may arise after deploying the RI Master Skip Lot Audit Trail fixes. Issues are categorized by severity and component to enable rapid problem resolution.

## Issue Classification

### Severity Levels
- **🔴 CRITICAL**: System down, data corruption, complete functionality loss
- **🟠 HIGH**: Major functionality impaired, significant user impact  
- **🟡 MEDIUM**: Minor functionality issues, limited user impact
- **🟢 LOW**: Cosmetic issues, minimal impact

### Response Times
- **Critical**: 15 minutes
- **High**: 30 minutes  
- **Medium**: 2 hours
- **Low**: 24 hours

## Component-Specific Troubleshooting

### 1. Database/DAO Layer Issues (RiMasterDAO.java - Bug 3 Fix)

#### Issue 1.1: RI_SKIP_LOT_HIST Records Missing Audit Fields 🔴 CRITICAL
**Symptoms**:
- New RI Master records created but RI_SKIP_LOT_HIST has NULL DATE_MODIFIED or WHO_MODIFIED
- Customer audit trail shows incomplete information

**Diagnosis**:
```sql
-- Check for records with missing audit fields
SELECT 
    RI_MASTER_ID,
    REVISION,
    DATE_MODIFIED,
    WHO_MODIFIED,
    DATE_CREATED
FROM RI_SKIP_LOT_HIST 
WHERE (DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL)
  AND DATE_CREATED >= SYSDATE - 1
ORDER BY DATE_CREATED DESC;
```

**Root Cause Analysis**:
1. DAO deployment failed or incomplete
2. Code change not properly applied (lines 143-146)
3. Database connection using old compiled version

**Resolution Steps**:
```bash
# Step 1: Verify DAO deployment
cd /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/
grep -n "skipDateMod\|skipWhoMod" RiMasterDAO.java

# Expected output: Should show lines with setSkipDateMod and setSkipWhoMod calls

# Step 2: Check compiled version
javap -cp [classpath] com.tiptech.tipqadatamodel.dao.RiMasterDAO | grep -i skip

# Step 3: If deployment issue detected, redeploy DAO
cp /backup/path/RiMasterDAO.java.new RiMasterDAO.java
javac -cp [classpath] RiMasterDAO.java

# Step 4: Restart application server
systemctl restart tipqa-services
```

**Data Cleanup** (if needed):
```sql
-- Update existing NULL records (use with caution)
UPDATE RI_SKIP_LOT_HIST 
SET DATE_MODIFIED = DATE_CREATED,
    WHO_MODIFIED = 'SYSTEM_CLEANUP'
WHERE (DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL)
  AND DATE_CREATED >= [DEPLOYMENT_START_TIME];
COMMIT;
```

#### Issue 1.2: DAO Method Performance Degradation 🟠 HIGH
**Symptoms**:
- Slow response times when creating new RI Master records
- Database connection timeouts
- Application server memory issues

**Diagnosis**:
```sql
-- Check recent DAO operation performance
SELECT 
    operation_type,
    AVG(execution_time_ms) as avg_time,
    MAX(execution_time_ms) as max_time,
    COUNT(*) as operation_count
FROM PERFORMANCE_LOG 
WHERE component = 'RiMasterDAO'
  AND timestamp >= SYSDATE - 1/24
GROUP BY operation_type;
```

**Resolution Steps**:
1. Check database connection pool settings
2. Analyze database locks and blocking sessions
3. Review recent database maintenance activities
4. Consider connection pool restart

### 2. Service Layer Issues (ReceivingInspectionService.java - Bug 1 Fix)

#### Issue 2.1: Receipt Processing Not Creating Audit Trail 🔴 CRITICAL  
**Symptoms**:
- Receipts process successfully but no RI_SKIP_LOT_HIST records created
- Customer reports missing audit trail for processed receipts

**Diagnosis**:
```sql
-- Check audit trail creation during receipt processing
SELECT 
    COUNT(*) as total_receipts_processed,
    COUNT(DISTINCT rslh.RI_MASTER_ID) as masters_with_audit_trail,
    (COUNT(*) - COUNT(DISTINCT rslh.RI_MASTER_ID)) as missing_audit_trails
FROM RECEIPT_PROCESSING_LOG rpl
LEFT JOIN RI_SKIP_LOT_HIST rslh ON rpl.RI_MASTER_ID = rslh.RI_MASTER_ID 
    AND rslh.DATE_MODIFIED >= rpl.PROCESSED_DATE - 1/1440  -- Within 1 minute
WHERE rpl.PROCESSED_DATE >= SYSDATE - 1/24;
```

**Root Cause Analysis**:
1. Service deployment failed - still using session.save() instead of DAO method
2. UserInfo context not properly passed
3. DAO method call failing silently

**Resolution Steps**:
```bash
# Step 1: Verify service code deployment
cd /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/
grep -n "riMasterDAO.saveRiMaster" ReceivingInspectionService.java

# Should show lines 6759 and 6772 with DAO method calls

# Step 2: Check application logs for DAO method calls
tail -f /var/log/tipqa/application.log | grep "riMasterDAO.saveRiMaster"

# Step 3: Verify userInfo availability
grep -A5 -B5 "riMasterDAO.saveRiMaster" ReceivingInspectionService.java
# Should show userInfo.getLoginId() being passed
```

**Emergency Workaround**:
```sql
-- Manually create missing audit trail records
INSERT INTO RI_SKIP_LOT_HIST (
    RI_MASTER_ID, REVISION, DATE_MODIFIED, WHO_MODIFIED, 
    LOTS_SKIPPED, QUAL_LOTS_COMPL, LAST_INSPECTION
)
SELECT DISTINCT
    rm.RI_MASTER_ID,
    rm.SKIP_REV,
    rpl.PROCESSED_DATE,
    rpl.PROCESSED_BY,
    rm.LOTS_SKIPPED,
    rm.QUAL_LOTS_COMPL, 
    rm.LAST_INSPECTION
FROM RI_MASTER rm
JOIN RECEIPT_PROCESSING_LOG rpl ON rm.RI_MASTER_ID = rpl.RI_MASTER_ID
LEFT JOIN RI_SKIP_LOT_HIST rslh ON rm.RI_MASTER_ID = rslh.RI_MASTER_ID 
    AND rslh.DATE_MODIFIED >= rpl.PROCESSED_DATE - 1/1440
WHERE rpl.PROCESSED_DATE >= [DEPLOYMENT_START_TIME]
  AND rm.USE_AS_SKIP_LOT = 'T'
  AND rslh.RI_MASTER_ID IS NULL;
COMMIT;
```

#### Issue 2.2: Service Layer Exception During Receipt Processing 🟠 HIGH
**Symptoms**:
- Receipt processing fails with exceptions
- Application logs show DAO-related errors
- User reports receipt processing errors

**Common Exception Patterns**:
```
java.lang.NoSuchMethodException: riMasterDAO.saveRiMaster
javax.persistence.PersistenceException: Could not commit JPA transaction
java.sql.SQLException: ORA-00001: unique constraint violated
```

**Resolution by Exception Type**:

**NoSuchMethodException**:
```bash
# DAO interface mismatch - check method signature
grep -A3 "saveRiMaster.*Session.*RiMaster.*String" RiMasterDAO.java
# If not found, rollback service changes
```

**PersistenceException**:
```bash
# Database transaction issues
# Check database locks
sqlplus user/pass@db <<< "
SELECT blocking_session, sid, serial#, wait_class, event
FROM v\$session WHERE blocking_session IS NOT NULL;
"
```

### 3. UI Layer Issues (riMasterRelationSkipLot.html - Bug 2 Fix)

#### Issue 3.1: Skip Lot Tab Shows JavaScript Errors 🟠 HIGH
**Symptoms**:
- Skip Lot tab fails to load
- Browser console shows JavaScript errors
- Users cannot access skip lot functionality

**Common Error Patterns**:
```javascript
TypeError: Cannot read property 'skipLotHistRevision' of undefined
ReferenceError: domain.record.skipLotHistRevision is not defined  
Error: ngModel directive requires 'skipLotHistRevision' property
```

**Diagnosis Steps**:
```javascript
// Browser console commands for diagnosis
console.log('Domain object:', angular.element(document.body).scope().domain);
console.log('Record data:', angular.element(document.body).scope().domain.record);
console.log('Available properties:', Object.keys(angular.element(document.body).scope().domain.record));
```

**Resolution Steps**:
1. **Verify backend data source**:
   ```bash
   # Check API endpoint response
   curl -H "Authorization: Bearer [token]" \
        "http://your-app/api/rimaster/[id]/details" | jq '.skipLotHistRevision'
   ```

2. **Check UI template deployment**:
   ```bash
   grep "skipLotHistRevision" /code/client/src/sm_client/app/components/.../riMasterRelationSkipLot.html
   ```

3. **Emergency UI rollback**:
   ```bash
   # Revert to original binding temporarily
   sed -i 's/skipLotHistRevision/skipRev/g' riMasterRelationSkipLot.html
   # Clear browser caches and restart application
   ```

#### Issue 3.2: UI Shows Wrong Revision Values 🟡 MEDIUM
**Symptoms**:
- Skip Lot tab loads but shows incorrect revision numbers
- Revision changes unexpectedly during receipt processing
- Users report revision inconsistencies

**Diagnosis**:
```sql
-- Compare UI data source with database
SELECT 
    rm.RI_MASTER_ID,
    rm.SKIP_REV as ui_source_original,
    COALESCE(MAX(rslh.REVISION), 1) as ui_source_expected,
    CASE 
        WHEN rm.SKIP_REV = COALESCE(MAX(rslh.REVISION), 1) THEN 'CORRECT'
        ELSE 'INCORRECT'
    END as status
FROM RI_MASTER rm
LEFT JOIN RI_SKIP_LOT_HIST rslh ON rm.RI_MASTER_ID = rslh.RI_MASTER_ID
WHERE rm.USE_AS_SKIP_LOT = 'T'
  AND rm.RI_MASTER_ID = [PROBLEMATIC_ID]
GROUP BY rm.RI_MASTER_ID, rm.SKIP_REV;
```

**Resolution**:
1. Verify backend integration properly populates skipLotHistRevision
2. Check DTO mapping between database and UI
3. Validate query logic in getRiMasterQueryResultList()

### 4. Integration Issues (Cross-Component)

#### Issue 4.1: End-to-End Workflow Broken 🔴 CRITICAL
**Symptoms**:
- Complete skip lot functionality non-operational
- Multiple component failures
- System-wide errors

**Systematic Diagnosis**:
```bash
#!/bin/bash
# Comprehensive system check
echo "=== SYSTEM DIAGNOSTIC ==="

# 1. Database layer check
echo "1. Database connectivity:"
sqlplus -s user/pass@db <<< "SELECT 'DB_OK' FROM DUAL;" 2>/dev/null || echo "DB_FAILED"

# 2. DAO layer check  
echo "2. DAO deployment check:"
grep -c "setSkipDateMod\|setSkipWhoMod" RiMasterDAO.java || echo "DAO_FAILED"

# 3. Service layer check
echo "3. Service deployment check:"
grep -c "riMasterDAO.saveRiMaster" ReceivingInspectionService.java || echo "SERVICE_FAILED"

# 4. UI layer check
echo "4. UI deployment check:"
grep -c "skipLotHistRevision" riMasterRelationSkipLot.html || echo "UI_FAILED"

# 5. Application status
echo "5. Application status:"
systemctl is-active tipqa-services || echo "APP_DOWN"
```

**Coordinated Recovery Plan**:
1. **Immediate**: Stop all skip lot related processing
2. **Assess**: Determine which components are functional
3. **Rollback**: Execute rollback for failed components in reverse order
4. **Validate**: Verify system returns to pre-deployment state
5. **Communicate**: Notify stakeholders of issue and resolution

## Monitoring and Early Detection

### Automated Monitoring Alerts
```bash
#!/bin/bash
# monitoring_alerts.sh - Run every 5 minutes

# Check for NULL audit fields
null_count=$(sqlplus -s user/pass@db <<< "SELECT COUNT(*) FROM RI_SKIP_LOT_HIST WHERE DATE_MODIFIED IS NULL AND DATE_CREATED >= SYSDATE - 1/24;")
if [ "$null_count" -gt 0 ]; then
    echo "ALERT: $null_count records with NULL audit fields"
    # Send to monitoring system
fi

# Check service errors
error_count=$(tail -100 /var/log/tipqa/application.log | grep -c "ERROR.*skip.*lot")
if [ "$error_count" -gt 5 ]; then
    echo "ALERT: $error_count skip lot errors in recent logs"
fi
```

### Performance Monitoring
```sql
-- Run every 15 minutes
SELECT 
    'PERFORMANCE_CHECK' as check_type,
    component,
    operation_type,
    AVG(execution_time_ms) as avg_time,
    CASE 
        WHEN AVG(execution_time_ms) > baseline_time * 1.5 THEN 'ALERT'
        WHEN AVG(execution_time_ms) > baseline_time * 1.2 THEN 'WARNING'  
        ELSE 'OK'
    END as status
FROM PERFORMANCE_LOG pl
JOIN PERFORMANCE_BASELINE pb ON pl.component = pb.component 
    AND pl.operation_type = pb.operation_type
WHERE pl.timestamp >= SYSDATE - 1/96  -- Last 15 minutes
GROUP BY component, operation_type, baseline_time;
```

## Escalation Procedures

### Level 1: Application Team (0-30 minutes)
- Initial diagnosis and basic troubleshooting
- Attempt component-specific fixes
- Gather diagnostic information

### Level 2: Technical Leads (30-60 minutes)  
- Complex diagnosis across multiple components
- Rollback decision authority
- Coordinate with database team

### Level 3: Management/Business (60+ minutes)
- Business impact assessment
- Customer communication
- Go/no-go decisions for rollback

## Knowledge Base - Common Solutions

### Quick Fixes
1. **Clear application cache**: `systemctl restart tipqa-services`
2. **Refresh database connections**: Restart connection pool
3. **Clear browser cache**: Hard refresh (Ctrl+Shift+R)
4. **Reset user sessions**: Clear active user sessions

### Emergency Commands
```bash
# Emergency service restart
systemctl stop tipqa-services && sleep 30 && systemctl start tipqa-services

# Emergency database session kill
sqlplus / as sysdba <<< "
SELECT 'ALTER SYSTEM KILL SESSION ''' || sid || ',' || serial# || ''';'
FROM v\$session WHERE program LIKE '%tipqa%' AND status = 'ACTIVE';
"

# Emergency UI cache clear
find /tmp -name "*tipqa*" -delete
systemctl restart nginx
```

## Documentation and Reporting

### Incident Report Template
```
INCIDENT REPORT - RI Master Skip Lot Audit Trail
Incident ID: [GENERATED]
Date/Time: [TIMESTAMP]
Severity: [CRITICAL/HIGH/MEDIUM/LOW]
Components Affected: [LIST]
Symptoms: [DESCRIPTION]
Root Cause: [ANALYSIS]
Resolution: [STEPS TAKEN]
Prevention: [RECOMMENDATIONS]
Duration: [MINUTES]
Business Impact: [DESCRIPTION]
```

### Post-Incident Actions
1. **Document lessons learned**
2. **Update troubleshooting procedures**
3. **Enhance monitoring coverage**
4. **Review deployment processes**
5. **Schedule follow-up testing**

---
**Document Owner**: Agent 6 - Production Deployment Safety Agent
**Emergency Contact**: [TO BE FILLED]
**Last Tested**: [TO BE UPDATED AFTER DEPLOYMENT]
**Next Review**: 30 days post-deployment