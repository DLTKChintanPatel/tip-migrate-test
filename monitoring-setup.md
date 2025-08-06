# RI Master Skip Lot Audit Trail - Production Monitoring Setup

**Document Version**: 1.0
**Last Updated**: 2025-08-06
**Monitoring Scope**: Audit trail record creation and UI revision display

## Monitoring Overview
This document provides comprehensive monitoring procedures to ensure the skip lot audit trail fixes are functioning correctly in production. Monitoring covers database operations, service performance, and UI behavior.

## Monitoring Components

### 1. Database Monitoring - RI_SKIP_LOT_HIST Records

#### 1.1 Real-time Record Creation Monitoring
```sql
-- Monitor new RI_SKIP_LOT_HIST records created in last hour
SELECT 
    COUNT(*) as records_created,
    MIN(DATE_MODIFIED) as first_record,
    MAX(DATE_MODIFIED) as last_record
FROM RI_SKIP_LOT_HIST 
WHERE DATE_MODIFIED >= SYSDATE - 1/24;

-- Expected Result: Records should be created during receipt processing
-- Alert if: No records created when receipts are being processed
```

#### 1.2 Audit Field Completeness Check
```sql
-- Verify all new records have populated audit fields (Bug 3 fix)
SELECT 
    COUNT(*) as total_records,
    COUNT(CASE WHEN DATE_MODIFIED IS NULL THEN 1 END) as null_date_modified,
    COUNT(CASE WHEN WHO_MODIFIED IS NULL THEN 1 END) as null_who_modified
FROM RI_SKIP_LOT_HIST 
WHERE DATE_MODIFIED >= SYSDATE - 1/24;

-- Expected Result: null_date_modified = 0, null_who_modified = 0  
-- Critical Alert if: Any NULL audit fields in new records
```

#### 1.3 Receipt Processing Correlation
```sql
-- Correlate RI_SKIP_LOT_HIST creation with receipt processing
SELECT 
    h.RI_MASTER_ID,
    h.REVISION,
    h.DATE_MODIFIED,
    h.WHO_MODIFIED,
    m.LOTS_SKIPPED,
    m.QUAL_LOTS_COMPL,
    m.LAST_INSPECTION
FROM RI_SKIP_LOT_HIST h
JOIN RI_MASTER m ON h.RI_MASTER_ID = m.RI_MASTER_ID
WHERE h.DATE_MODIFIED >= SYSDATE - 1/24
ORDER BY h.DATE_MODIFIED DESC;

-- Expected Result: History records match current RI_MASTER state changes
-- Alert if: Mismatched data between history and master records
```

### 2. Service Layer Monitoring - Receipt Processing

#### 2.1 DAO Method Usage Verification  
```sql
-- Application log monitoring for DAO method calls
-- Monitor application logs for patterns indicating proper DAO usage
-- Look for: riMasterDAO.saveRiMaster() calls instead of session.save()

-- Log Pattern to Monitor:
-- "RiMasterDAO.saveRiMaster called for RI_MASTER_ID: [ID]"
-- Alert if: session.save() patterns detected in receipt processing
```

#### 2.2 Receipt Processing Performance
```sql
-- Monitor receipt processing performance with audit trail creation
SELECT 
    COUNT(*) as receipts_processed,
    AVG(processing_time_ms) as avg_processing_time,
    MAX(processing_time_ms) as max_processing_time
FROM PROCESSING_LOG 
WHERE activity_type = 'RECEIPT_PROCESSING'
  AND timestamp >= SYSDATE - 1/24;

-- Expected Result: Processing time within 10% of baseline
-- Performance Alert if: Processing time > 120% of baseline
```

### 3. UI Monitoring - Revision Display

#### 3.1 UI Revision Value Verification
```javascript
// Browser-based monitoring script for UI revision display
// Deploy as part of application monitoring

function monitorSkipLotRevision() {
    // Check if on Skip Lot tab
    if (window.location.href.includes('riMasterRelation') && 
        document.querySelector('[ng-model*="skipLotHistRevision"]')) {
        
        const revisionField = document.querySelector('[ng-model*="skipLotHistRevision"]');
        const displayedRevision = revisionField ? revisionField.value : null;
        
        // Log revision value for monitoring
        console.log('Skip Lot Revision Displayed:', displayedRevision);
        
        // Send to monitoring system
        sendMonitoringData('ui.skip_lot_revision', {
            value: displayedRevision,
            timestamp: new Date().toISOString(),
            url: window.location.href
        });
    }
}

// Expected Result: UI shows revision from RI_SKIP_LOT_HIST, not RI_MASTER.SKIP_REV
// Alert if: Revision values change unexpectedly during receipt processing
```

#### 3.2 Backend Data Source Monitoring
```sql
-- Verify UI gets revision from correct source (RI_SKIP_LOT_HIST)
SELECT 
    rm.RI_MASTER_ID,
    rm.SKIP_REV as master_revision,
    COALESCE(MAX(rslh.REVISION), 1) as hist_revision,
    CASE 
        WHEN rm.SKIP_REV = COALESCE(MAX(rslh.REVISION), 1) THEN 'MATCH'
        ELSE 'MISMATCH'
    END as revision_status
FROM RI_MASTER rm
LEFT JOIN RI_SKIP_LOT_HIST rslh ON rm.RI_MASTER_ID = rslh.RI_MASTER_ID
WHERE rm.USE_AS_SKIP_LOT = 'T'
GROUP BY rm.RI_MASTER_ID, rm.SKIP_REV
HAVING CASE 
    WHEN rm.SKIP_REV = COALESCE(MAX(rslh.REVISION), 1) THEN 'MATCH'
    ELSE 'MISMATCH'
END = 'MISMATCH';

-- Expected Result: Empty result set (all revisions should match initially)
-- Alert if: Mismatches detected indicating UI showing wrong source
```

### 4. System Health Monitoring

#### 4.1 Error Rate Monitoring
```sql
-- Monitor application errors related to skip lot functionality
SELECT 
    error_type,
    COUNT(*) as error_count,
    MAX(timestamp) as last_occurrence
FROM APPLICATION_ERROR_LOG
WHERE component IN ('RiMasterDAO', 'ReceivingInspectionService')
  AND timestamp >= SYSDATE - 1/24
  AND message LIKE '%skip%lot%'
GROUP BY error_type
ORDER BY error_count DESC;

-- Expected Result: No new error types introduced
-- Critical Alert if: New error patterns detected
```

#### 4.2 Database Connection Monitoring
```sql
-- Monitor database connection health during increased audit trail activity
SELECT 
    session_count,
    active_sessions,
    waiting_sessions,
    timestamp
FROM DATABASE_SESSION_STATS
WHERE timestamp >= SYSDATE - 1/24
ORDER BY timestamp DESC;

-- Expected Result: Session counts within normal parameters
-- Alert if: Unusual session spikes or connection issues
```

## Monitoring Automation Scripts

### 1. Database Monitoring Script
```bash
#!/bin/bash
# monitoring_database.sh
# Automated database monitoring for skip lot audit trail

LOG_FILE="/var/log/skip_lot_monitoring.log"
ALERT_THRESHOLD=5
timestamp=$(date '+%Y-%m-%d %H:%M:%S')

echo "[$timestamp] Starting skip lot audit trail monitoring..." >> $LOG_FILE

# Check for NULL audit fields
null_count=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
SELECT COUNT(*) FROM RI_SKIP_LOT_HIST 
WHERE (DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL)
  AND DATE_MODIFIED >= SYSDATE - 1/24;
EOF)

if [ $null_count -gt 0 ]; then
    echo "[$timestamp] CRITICAL: $null_count records with NULL audit fields" >> $LOG_FILE
    # Send alert to monitoring system
    curl -X POST "http://monitoring-system/alert" \
         -H "Content-Type: application/json" \
         -d "{\"severity\":\"critical\",\"message\":\"NULL audit fields detected\",\"count\":$null_count}"
fi

echo "[$timestamp] Monitoring check completed" >> $LOG_FILE
```

### 2. Performance Monitoring Script
```bash
#!/bin/bash
# monitoring_performance.sh
# Monitor receipt processing performance

LOG_FILE="/var/log/performance_monitoring.log"
timestamp=$(date '+%Y-%m-%d %H:%M:%S')

echo "[$timestamp] Checking receipt processing performance..." >> $LOG_FILE

# Get average processing time
avg_time=$(sqlplus -s user/pass@db <<EOF
SET PAGESIZE 0 FEEDBACK OFF VERIFY OFF HEADING OFF ECHO OFF
SELECT ROUND(AVG(processing_time_ms), 2) 
FROM PROCESSING_LOG 
WHERE activity_type = 'RECEIPT_PROCESSING'
  AND timestamp >= SYSDATE - 1/24;
EOF)

baseline_time=1500  # milliseconds baseline

if (( $(echo "$avg_time > $baseline_time * 1.2" | bc -l) )); then
    echo "[$timestamp] WARNING: Processing time $avg_time ms exceeds baseline" >> $LOG_FILE
    # Send performance alert
fi

echo "[$timestamp] Average processing time: $avg_time ms" >> $LOG_FILE
```

### 3. UI Monitoring Integration
```javascript
// ui_monitoring.js
// Client-side monitoring integration

class SkipLotUIMonitor {
    constructor() {
        this.monitoringEndpoint = '/api/monitoring/ui';
        this.checkInterval = 30000; // 30 seconds
        this.startMonitoring();
    }
    
    startMonitoring() {
        setInterval(() => {
            this.checkRevisionDisplay();
        }, this.checkInterval);
    }
    
    checkRevisionDisplay() {
        const revisionElements = document.querySelectorAll('[ng-model*="skipLotHistRevision"]');
        
        revisionElements.forEach(element => {
            const value = element.value || element.textContent;
            
            fetch(this.monitoringEndpoint, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    type: 'ui_revision_check',
                    value: value,
                    timestamp: new Date().toISOString(),
                    element: element.getAttribute('ng-model')
                })
            });
        });
    }
}

// Initialize monitoring when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SkipLotUIMonitor();
});
```

## Alert Configuration

### Critical Alerts (Immediate Response Required)
- **NULL Audit Fields**: Any RI_SKIP_LOT_HIST records with NULL DATE_MODIFIED or WHO_MODIFIED
- **Missing History Records**: Receipt processing not creating audit trail records
- **UI Display Errors**: JavaScript errors on Skip Lot tab
- **Database Connection Issues**: Connection pool exhaustion or timeouts

### Warning Alerts (Monitor Closely) 
- **Performance Degradation**: Processing time > 120% of baseline
- **Unusual Revision Patterns**: Unexpected revision value changes
- **Increased Error Rates**: New error types or higher error frequency

### Information Alerts (Trend Monitoring)
- **Daily Statistics**: Summary of audit trail record creation
- **Performance Trends**: Processing time trends over 24 hours
- **Usage Patterns**: Skip lot feature usage statistics

## Monitoring Dashboard Configuration

### Key Metrics Dashboard
1. **Audit Trail Creation Rate**: Records per hour
2. **Processing Performance**: Average/Max processing time
3. **Error Rate**: Errors per hour by component  
4. **UI Revision Accuracy**: Correct vs incorrect revision displays
5. **Database Health**: Connection count, query performance

### Alert Dashboard
1. **Active Alerts**: Current critical/warning alerts
2. **Alert History**: Recent alert timeline
3. **Resolution Status**: Alert acknowledgment and resolution
4. **Escalation Status**: Unresolved alert escalation

---
**Prepared by**: Agent 6 - Production Deployment Safety Agent
**Implementation Required**: Database scripts, application monitoring, UI monitoring
**Review Schedule**: Daily for first week, then weekly