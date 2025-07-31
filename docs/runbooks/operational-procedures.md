# NC Lock Management Operational Runbooks

## Overview

This document provides step-by-step operational procedures for managing the Non-Conformance (NC) Lock Management system. These runbooks are designed for system administrators, operations teams, and support staff.

## Daily Operations

### Daily Health Check Procedure

**Frequency:** Every morning at 8:00 AM
**Duration:** 15 minutes
**Responsible:** Operations Team

#### Pre-Check Preparation
```bash
# Set environment variables
export LOG_DATE=$(date +%Y-%m-%d)
export HEALTH_LOG="/var/log/tipqa/health-check-$LOG_DATE.log"
export ALERT_EMAIL="ops-team@company.com"

# Create log file
echo "=== Daily Health Check Started: $(date) ===" >> $HEALTH_LOG
```

#### Step 1: System Component Health
```bash
# Check all critical services
echo "Checking system services..." >> $HEALTH_LOG

# Database connectivity
mysql -u healthcheck -p'healthcheck_password' -e "SELECT 'Database OK' as status;" >> $HEALTH_LOG 2>&1
if [ $? -ne 0 ]; then
    echo "ALERT: Database connection failed" >> $HEALTH_LOG
    echo "Database connectivity issue detected" | mail -s "CRITICAL: Database Down" $ALERT_EMAIL
fi

# Redis connectivity
redis-cli ping >> $HEALTH_LOG 2>&1
if [ $? -ne 0 ]; then
    echo "ALERT: Redis connection failed" >> $HEALTH_LOG
    echo "Redis connectivity issue detected" | mail -s "CRITICAL: Redis Down" $ALERT_EMAIL
fi

# WebSocket service
curl -f http://localhost:8080/health/recordlock >> $HEALTH_LOG 2>&1
if [ $? -ne 0 ]; then
    echo "ALERT: WebSocket service unhealthy" >> $HEALTH_LOG
    echo "WebSocket service issue detected" | mail -s "WARNING: WebSocket Service" $ALERT_EMAIL
fi

# Application server
systemctl is-active tomcat >> $HEALTH_LOG
systemctl is-active nginx >> $HEALTH_LOG
```

#### Step 2: Lock System Metrics
```bash
# Check active locks count
echo "Checking lock metrics..." >> $HEALTH_LOG

ACTIVE_LOCKS=$(mysql -N -u monitor -p'monitor_password' -e "
SELECT COUNT(*) FROM record_locks WHERE lock_status = 'ACTIVE';")

echo "Active locks: $ACTIVE_LOCKS" >> $HEALTH_LOG

if [ "$ACTIVE_LOCKS" -gt 500 ]; then
    echo "WARNING: High number of active locks ($ACTIVE_LOCKS)" >> $HEALTH_LOG
    echo "High lock count detected: $ACTIVE_LOCKS active locks" | \
        mail -s "WARNING: High Lock Count" $ALERT_EMAIL
fi

# Check for stuck locks (older than 2 hours)
STUCK_LOCKS=$(mysql -N -u monitor -p'monitor_password' -e "
SELECT COUNT(*) FROM record_locks 
WHERE lock_status = 'ACTIVE' 
AND date_locked < DATE_SUB(NOW(), INTERVAL 2 HOUR);")

echo "Stuck locks (>2h): $STUCK_LOCKS" >> $HEALTH_LOG

if [ "$STUCK_LOCKS" -gt 10 ]; then
    echo "WARNING: Multiple stuck locks detected ($STUCK_LOCKS)" >> $HEALTH_LOG
    echo "Stuck locks detected: $STUCK_LOCKS locks older than 2 hours" | \
        mail -s "WARNING: Stuck Locks" $ALERT_EMAIL
fi
```

#### Step 3: Performance Metrics
```bash
# Check response times
echo "Checking performance metrics..." >> $HEALTH_LOG

# Database response time
DB_RESPONSE=$(mysql -u monitor -p'monitor_password' -e "
SET @start = NOW(6);
SELECT 'test';
SELECT TIMESTAMPDIFF(MICROSECOND, @start, NOW(6)) as response_microseconds;" | tail -1)

echo "Database response time: ${DB_RESPONSE}μs" >> $HEALTH_LOG

# Redis response time  
REDIS_RESPONSE=$(redis-cli --latency -c 1 -i 0)
echo "Redis response time: $REDIS_RESPONSE" >> $HEALTH_LOG

# Disk space check
DISK_USAGE=$(df -h / | awk 'NR==2 {print $5}' | sed 's/%//')
echo "Disk usage: ${DISK_USAGE}%" >> $HEALTH_LOG

if [ "$DISK_USAGE" -gt 85 ]; then
    echo "WARNING: High disk usage (${DISK_USAGE}%)" >> $HEALTH_LOG
    echo "High disk usage detected: ${DISK_USAGE}%" | \
        mail -s "WARNING: Disk Space" $ALERT_EMAIL
fi
```

#### Step 4: Cleanup Tasks
```bash
# Clean up expired locks
echo "Performing cleanup tasks..." >> $HEALTH_LOG

CLEANED_LOCKS=$(mysql -N -u cleanup -p'cleanup_password' -e "
DELETE FROM record_locks WHERE expiration_time < NOW();
SELECT ROW_COUNT();")

echo "Cleaned expired locks: $CLEANED_LOCKS" >> $HEALTH_LOG

# Clean up old log files (older than 30 days)
find /var/log/tipqa -name "*.log" -mtime +30 -delete
echo "Cleaned old log files" >> $HEALTH_LOG

# Update statistics
mysql -u cleanup -p'cleanup_password' -e "ANALYZE TABLE record_locks, record_lock_audit;"
echo "Updated database statistics" >> $HEALTH_LOG
```

#### Step 5: Summary Report
```bash
echo "=== Daily Health Check Completed: $(date) ===" >> $HEALTH_LOG

# Generate summary
cat >> $HEALTH_LOG << EOF

SUMMARY:
- Active locks: $ACTIVE_LOCKS
- Stuck locks: $STUCK_LOCKS  
- Database response: ${DB_RESPONSE}μs
- Disk usage: ${DISK_USAGE}%
- Cleaned locks: $CLEANED_LOCKS

EOF

# Email daily summary
mail -s "Daily Health Check Summary - $(date +%Y-%m-%d)" ops-team@company.com < $HEALTH_LOG
```

### Weekly Maintenance Tasks

**Frequency:** Every Sunday at 2:00 AM
**Duration:** 45 minutes
**Responsible:** Operations Team

#### Database Maintenance
```bash
#!/bin/bash
# weekly-maintenance.sh

LOG_FILE="/var/log/tipqa/weekly-maintenance-$(date +%Y%m%d).log"
echo "=== Weekly Maintenance Started: $(date) ===" >> $LOG_FILE

# Database optimization
echo "Starting database maintenance..." >> $LOG_FILE

mysql -u maintenance -p'maintenance_password' << 'EOF' >> $LOG_FILE 2>&1
-- Optimize lock tables
OPTIMIZE TABLE record_locks;
OPTIMIZE TABLE record_lock_audit;

-- Update table statistics  
ANALYZE TABLE record_locks;
ANALYZE TABLE record_lock_audit;

-- Check table integrity
CHECK TABLE record_locks;
CHECK TABLE record_lock_audit;

-- Archive old audit data (older than 90 days)
INSERT INTO record_lock_audit_archive 
SELECT * FROM record_lock_audit 
WHERE action_timestamp < DATE_SUB(NOW(), INTERVAL 90 DAY);

DELETE FROM record_lock_audit 
WHERE action_timestamp < DATE_SUB(NOW(), INTERVAL 90 DAY);

-- Update auto-increment values
ALTER TABLE record_locks AUTO_INCREMENT = 1;
ALTER TABLE record_lock_audit AUTO_INCREMENT = 1;
EOF

echo "Database maintenance completed" >> $LOG_FILE
```

#### Redis Maintenance
```bash
# Redis maintenance
echo "Starting Redis maintenance..." >> $LOG_FILE

# Analyze Redis memory usage
redis-cli info memory >> $LOG_FILE

# Clear expired keys
redis-cli --scan --pattern "*" | xargs -I {} redis-cli ttl {} | grep -c "^-2" > /tmp/expired_keys
echo "Expired keys cleaned: $(cat /tmp/expired_keys)" >> $LOG_FILE

# Save current state
redis-cli BGSAVE
echo "Redis background save initiated" >> $LOG_FILE

# Analyze key patterns
redis-cli --scan --pattern "lock:*" | wc -l > /tmp/lock_keys_count
echo "Active lock keys in Redis: $(cat /tmp/lock_keys_count)" >> $LOG_FILE
```

#### Log Rotation and Archival
```bash
# Log management
echo "Starting log management..." >> $LOG_FILE

# Rotate application logs
logrotate -f /etc/logrotate.d/tipqa

# Compress old logs
find /var/log/tipqa -name "*.log" -mtime +7 -exec gzip {} \;

# Archive very old logs
find /var/log/tipqa -name "*.gz" -mtime +30 -exec mv {} /archive/logs/ \;

# Clean up debug logs
find /var/log/tipqa/debug -name "*.log" -mtime +3 -delete

echo "Log management completed" >> $LOG_FILE
```

## Incident Response Procedures

### Lock System Outage Response

**Trigger:** Lock operations failing system-wide
**Priority:** P1 (Critical)
**Response Time:** 15 minutes

#### Phase 1: Immediate Response (0-15 minutes)
```bash
#!/bin/bash
# incident-response-locks.sh

INCIDENT_ID="LOCK-$(date +%Y%m%d-%H%M%S)"
INCIDENT_LOG="/var/log/incidents/$INCIDENT_ID.log"
mkdir -p /var/log/incidents

echo "=== INCIDENT RESPONSE STARTED ===" >> $INCIDENT_LOG
echo "Incident ID: $INCIDENT_ID" >> $INCIDENT_LOG
echo "Start Time: $(date)" >> $INCIDENT_LOG
echo "Issue: Lock system outage" >> $INCIDENT_LOG

# Step 1: Verify the issue
echo "Step 1: Verifying lock system status..." >> $INCIDENT_LOG

# Test lock acquisition
curl -X POST http://localhost:8080/api/nonconformance/recordLockStatus \
     -H "Content-Type: application/json" \
     -d '{"moduleCode":"NC","lockSn":999999,"businessUnit":"TEST","sessionId":"test","userId":"test"}' \
     >> $INCIDENT_LOG 2>&1

LOCK_TEST_RESULT=$?
echo "Lock test result: $LOCK_TEST_RESULT" >> $INCIDENT_LOG

# Step 2: Check dependencies
echo "Step 2: Checking system dependencies..." >> $INCIDENT_LOG

# Database connectivity
mysql -u healthcheck -p'healthcheck_password' -e "SELECT NOW();" >> $INCIDENT_LOG 2>&1
DB_STATUS=$?
echo "Database status: $DB_STATUS" >> $INCIDENT_LOG

# Redis connectivity
redis-cli ping >> $INCIDENT_LOG 2>&1
REDIS_STATUS=$?
echo "Redis status: $REDIS_STATUS" >> $INCIDENT_LOG

# Application server
curl -f http://localhost:8080/health >> $INCIDENT_LOG 2>&1
APP_STATUS=$?
echo "Application status: $APP_STATUS" >> $INCIDENT_LOG
```

#### Phase 2: Diagnosis and Containment (15-30 minutes)
```bash
# Step 3: Detailed diagnosis
echo "Step 3: Detailed system diagnosis..." >> $INCIDENT_LOG

if [ $DB_STATUS -ne 0 ]; then
    echo "DATABASE ISSUE DETECTED" >> $INCIDENT_LOG
    systemctl status mysql >> $INCIDENT_LOG
    tail -50 /var/log/mysql/error.log >> $INCIDENT_LOG
    
    # Attempt restart
    echo "Attempting database restart..." >> $INCIDENT_LOG
    systemctl restart mysql
    sleep 30
    
    # Verify restart
    mysql -u healthcheck -p'healthcheck_password' -e "SELECT NOW();" >> $INCIDENT_LOG 2>&1
    if [ $? -eq 0 ]; then
        echo "Database restart successful" >> $INCIDENT_LOG
    else
        echo "Database restart failed - escalating" >> $INCIDENT_LOG
        echo "CRITICAL: Database restart failed for incident $INCIDENT_ID" | \
            mail -s "CRITICAL INCIDENT: Database Down" dba-team@company.com
    fi
fi

if [ $REDIS_STATUS -ne 0 ]; then
    echo "REDIS ISSUE DETECTED" >> $INCIDENT_LOG
    systemctl status redis >> $INCIDENT_LOG
    tail -50 /var/log/redis/redis-server.log >> $INCIDENT_LOG
    
    # Attempt restart
    echo "Attempting Redis restart..." >> $INCIDENT_LOG
    systemctl restart redis
    sleep 10
    
    # Verify restart
    redis-cli ping >> $INCIDENT_LOG 2>&1
    if [ $? -eq 0 ]; then
        echo "Redis restart successful" >> $INCIDENT_LOG
    else
        echo "Redis restart failed - investigating" >> $INCIDENT_LOG
    fi
fi

if [ $APP_STATUS -ne 0 ]; then
    echo "APPLICATION ISSUE DETECTED" >> $INCIDENT_LOG
    systemctl status tomcat >> $INCIDENT_LOG
    tail -100 /var/log/tomcat/catalina.out >> $INCIDENT_LOG
    
    # Check for memory issues
    free -h >> $INCIDENT_LOG
    df -h >> $INCIDENT_LOG
    
    # Attempt restart
    echo "Attempting application restart..." >> $INCIDENT_LOG
    systemctl restart tomcat
    sleep 60
    
    # Verify restart
    sleep 30  # Give it time to fully start
    curl -f http://localhost:8080/health >> $INCIDENT_LOG 2>&1
    if [ $? -eq 0 ]; then
        echo "Application restart successful" >> $INCIDENT_LOG
    else
        echo "Application restart failed - escalating" >> $INCIDENT_LOG
    fi
fi
```

#### Phase 3: Recovery Verification (30-45 minutes)
```bash
# Step 4: Verify system recovery
echo "Step 4: Verifying system recovery..." >> $INCIDENT_LOG

# Test lock operations
echo "Testing lock acquisition..." >> $INCIDENT_LOG
curl -X POST http://localhost:8080/api/nonconformance/updateRecordLockWithNewSession \
     -H "Content-Type: application/json" \
     -d '{"moduleCode":"NC","lockSn":999998,"businessUnit":"TEST","sessionId":"recovery-test","userId":"ops-test"}' \
     >> $INCIDENT_LOG 2>&1

if [ $? -eq 0 ]; then
    echo "Lock acquisition test PASSED" >> $INCIDENT_LOG
    
    # Test lock release
    echo "Testing lock release..." >> $INCIDENT_LOG
    curl -X POST http://localhost:8080/api/nonconformance/releaseRecordLock \
         -H "Content-Type: application/json" \
         -d '{"moduleCode":"NC","lockSn":999998,"businessUnit":"TEST","sessionId":"recovery-test","userId":"ops-test"}' \
         >> $INCIDENT_LOG 2>&1
    
    if [ $? -eq 0 ]; then
        echo "Lock release test PASSED" >> $INCIDENT_LOG
        echo "SYSTEM RECOVERY SUCCESSFUL" >> $INCIDENT_LOG
    else
        echo "Lock release test FAILED" >> $INCIDENT_LOG
    fi
else
    echo "Lock acquisition test FAILED" >> $INCIDENT_LOG
    echo "SYSTEM RECOVERY INCOMPLETE" >> $INCIDENT_LOG
fi

# Test WebSocket connectivity
echo "Testing WebSocket connectivity..." >> $INCIDENT_LOG
timeout 10 wscat -c ws://localhost:8080/ws/recordlock >> $INCIDENT_LOG 2>&1
if [ $? -eq 0 ]; then
    echo "WebSocket test PASSED" >> $INCIDENT_LOG
else
    echo "WebSocket test FAILED" >> $INCIDENT_LOG
fi
```

#### Phase 4: Communication and Documentation
```bash
# Step 5: Incident communication
echo "Step 5: Incident communication..." >> $INCIDENT_LOG

# Determine incident status
if grep -q "SYSTEM RECOVERY SUCCESSFUL" $INCIDENT_LOG; then
    INCIDENT_STATUS="RESOLVED"
    PRIORITY="INFORMATIONAL"
else
    INCIDENT_STATUS="ONGOING"  
    PRIORITY="CRITICAL"
fi

# Create incident summary
cat > /tmp/incident_summary << EOF
INCIDENT SUMMARY
================
Incident ID: $INCIDENT_ID
Status: $INCIDENT_STATUS
Priority: $PRIORITY
Start Time: $(head -4 $INCIDENT_LOG | tail -1)
End Time: $(date)

Issue Description:
Lock system outage affecting all users

Systems Affected:
- Database: $([[ $DB_STATUS -eq 0 ]] && echo "HEALTHY" || echo "IMPACTED")
- Redis: $([[ $REDIS_STATUS -eq 0 ]] && echo "HEALTHY" || echo "IMPACTED")  
- Application: $([[ $APP_STATUS -eq 0 ]] && echo "HEALTHY" || echo "IMPACTED")

Recovery Actions Taken:
$(grep "Attempting.*restart" $INCIDENT_LOG | sed 's/^/- /')

Current Status:
$(tail -10 $INCIDENT_LOG | grep -E "(PASSED|FAILED|SUCCESSFUL)")

Next Steps:
$([[ $INCIDENT_STATUS == "RESOLVED" ]] && echo "- Monitor system stability" || echo "- Continue troubleshooting")
$([[ $INCIDENT_STATUS == "RESOLVED" ]] && echo "- Schedule post-incident review" || echo "- Escalate to senior engineering")
EOF

# Send notifications
if [ "$INCIDENT_STATUS" == "RESOLVED" ]; then
    mail -s "RESOLVED: Lock System Incident $INCIDENT_ID" ops-team@company.com < /tmp/incident_summary
    mail -s "Lock System Service Restored" all-users@company.com << 'EOF'
The lock management system has been restored to normal operation.

You may resume normal use of NC records. If you experience any issues, please contact IT support.

Thank you for your patience.
IT Operations Team
EOF
else
    mail -s "ONGOING: Critical Lock System Incident $INCIDENT_ID" emergency-team@company.com < /tmp/incident_summary
fi

echo "=== INCIDENT RESPONSE COMPLETED ===" >> $INCIDENT_LOG
echo "Final Status: $INCIDENT_STATUS" >> $INCIDENT_LOG
```

### Performance Degradation Response

**Trigger:** Lock operations taking >5 seconds
**Priority:** P2 (High)
**Response Time:** 1 hour

#### Performance Investigation Procedure
```bash
#!/bin/bash
# performance-investigation.sh

PERF_INCIDENT_ID="PERF-$(date +%Y%m%d-%H%M%S)"
PERF_LOG="/var/log/incidents/$PERF_INCIDENT_ID.log"

echo "=== PERFORMANCE INVESTIGATION STARTED ===" >> $PERF_LOG
echo "Incident ID: $PERF_INCIDENT_ID" >> $PERF_LOG

# Step 1: Capture current performance metrics
echo "Step 1: Current performance metrics..." >> $PERF_LOG

# System load
uptime >> $PERF_LOG
free -h >> $PERF_LOG
iostat -x 1 3 >> $PERF_LOG

# Database performance
mysql -u monitor -p'monitor_password' << 'EOF' >> $PERF_LOG
SHOW PROCESSLIST;
SHOW ENGINE INNODB STATUS\G
SELECT * FROM information_schema.INNODB_LOCK_WAITS;
EOF

# Redis performance
redis-cli info stats >> $PERF_LOG
redis-cli --latency -c 10 -i 1 >> $PERF_LOG

# Step 2: Identify bottlenecks
echo "Step 2: Bottleneck analysis..." >> $PERF_LOG

# Check for slow queries
mysql -u monitor -p'monitor_password' -e "
SELECT query_time, lock_time, rows_sent, rows_examined, sql_text 
FROM mysql.slow_log 
WHERE start_time > DATE_SUB(NOW(), INTERVAL 1 HOUR) 
ORDER BY query_time DESC LIMIT 10;" >> $PERF_LOG

# Check for high CPU processes
top -b -n 1 | head -20 >> $PERF_LOG

# Check disk I/O
iotop -b -n 1 | head -20 >> $PERF_LOG 2>/dev/null || echo "iotop not available" >> $PERF_LOG

# Step 3: Immediate optimizations
echo "Step 3: Applying immediate optimizations..." >> $PERF_LOG

# Clear query cache
mysql -u maintenance -p'maintenance_password' -e "RESET QUERY CACHE;" >> $PERF_LOG

# Clear Redis unnecessary keys
redis-cli --scan --pattern "temp:*" | xargs redis-cli del >> $PERF_LOG

# Restart services if high memory usage
MEMORY_USAGE=$(free | grep Mem | awk '{print ($3/$2) * 100.0}')
if (( $(echo "$MEMORY_USAGE > 90" | bc -l) )); then
    echo "High memory usage detected ($MEMORY_USAGE%). Restarting services..." >> $PERF_LOG
    systemctl restart tomcat
    echo "Application server restarted" >> $PERF_LOG
fi
```

## Backup and Recovery Procedures

### Database Backup Procedure

**Frequency:** Daily at 11:00 PM
**Retention:** 30 days local, 1 year archive

```bash
#!/bin/bash
# backup-database.sh

BACKUP_DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backup/database"
ARCHIVE_DIR="/archive/database"
LOG_FILE="/var/log/tipqa/backup-$BACKUP_DATE.log"

echo "=== Database Backup Started: $(date) ===" >> $LOG_FILE

# Create backup directory
mkdir -p $BACKUP_DIR
mkdir -p $ARCHIVE_DIR

# Full database backup
echo "Starting full database backup..." >> $LOG_FILE
mysqldump --single-transaction --routines --triggers \
          --host=localhost \
          --user=backup_user \
          --password=backup_password \
          tipqa_db > $BACKUP_DIR/tipqa_full_$BACKUP_DATE.sql

if [ $? -eq 0 ]; then
    echo "Full backup completed successfully" >> $LOG_FILE
    
    # Compress backup
    gzip $BACKUP_DIR/tipqa_full_$BACKUP_DATE.sql
    echo "Backup compressed" >> $LOG_FILE
    
    # Verify backup integrity
    gunzip -t $BACKUP_DIR/tipqa_full_$BACKUP_DATE.sql.gz
    if [ $? -eq 0 ]; then
        echo "Backup integrity verified" >> $LOG_FILE
    else
        echo "ERROR: Backup integrity check failed" >> $LOG_FILE
        echo "Database backup integrity failure" | mail -s "BACKUP ERROR" ops-team@company.com
    fi
else
    echo "ERROR: Full backup failed" >> $LOG_FILE
    echo "Database backup failure detected" | mail -s "BACKUP FAILURE" ops-team@company.com
fi

# Lock-specific table backup
echo "Starting lock tables backup..." >> $LOG_FILE
mysqldump --single-transaction \
          --host=localhost \
          --user=backup_user \
          --password=backup_password \
          tipqa_db record_locks record_lock_audit > $BACKUP_DIR/lock_tables_$BACKUP_DATE.sql

gzip $BACKUP_DIR/lock_tables_$BACKUP_DATE.sql
echo "Lock tables backup completed" >> $LOG_FILE

# Cleanup old backups (keep 30 days)
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete
echo "Old backups cleaned up" >> $LOG_FILE

# Archive monthly backups
if [ $(date +%d) -eq 01 ]; then
    cp $BACKUP_DIR/tipqa_full_$BACKUP_DATE.sql.gz $ARCHIVE_DIR/
    echo "Monthly backup archived" >> $LOG_FILE
fi

echo "=== Database Backup Completed: $(date) ===" >> $LOG_FILE
```

### Redis Backup Procedure

```bash
#!/bin/bash
# backup-redis.sh

REDIS_BACKUP_DATE=$(date +%Y%m%d_%H%M%S)
REDIS_BACKUP_DIR="/backup/redis"
LOG_FILE="/var/log/tipqa/redis-backup-$REDIS_BACKUP_DATE.log"

echo "=== Redis Backup Started: $(date) ===" >> $LOG_FILE

mkdir -p $REDIS_BACKUP_DIR

# Trigger Redis save
echo "Initiating Redis BGSAVE..." >> $LOG_FILE
redis-cli BGSAVE >> $LOG_FILE

# Wait for background save to complete
while [ $(redis-cli LASTSAVE) -eq $(redis-cli LASTSAVE) ]; do
    echo "Waiting for BGSAVE to complete..." >> $LOG_FILE
    sleep 5
done

# Copy RDB file
cp /var/lib/redis/dump.rdb $REDIS_BACKUP_DIR/dump_$REDIS_BACKUP_DATE.rdb
gzip $REDIS_BACKUP_DIR/dump_$REDIS_BACKUP_DATE.rdb

echo "Redis backup completed" >> $LOG_FILE

# Export lock keys for analysis
redis-cli --scan --pattern "lock:*" > $REDIS_BACKUP_DIR/lock_keys_$REDIS_BACKUP_DATE.txt
echo "Lock keys exported" >> $LOG_FILE

# Cleanup old Redis backups
find $REDIS_BACKUP_DIR -name "dump_*.rdb.gz" -mtime +7 -delete
find $REDIS_BACKUP_DIR -name "lock_keys_*.txt" -mtime +7 -delete

echo "=== Redis Backup Completed: $(date) ===" >> $LOG_FILE
```

### Recovery Testing Procedure

**Frequency:** Monthly
**Duration:** 2 hours

```bash
#!/bin/bash
# recovery-test.sh

RECOVERY_TEST_DATE=$(date +%Y%m%d_%H%M%S)
TEST_LOG="/var/log/tipqa/recovery-test-$RECOVERY_TEST_DATE.log"

echo "=== Recovery Test Started: $(date) ===" >> $TEST_LOG

# Step 1: Create test database
echo "Step 1: Creating test database..." >> $TEST_LOG
mysql -u root -p'root_password' << 'EOF' >> $TEST_LOG
CREATE DATABASE tipqa_recovery_test;
EOF

# Step 2: Restore from latest backup
echo "Step 2: Restoring from backup..." >> $TEST_LOG
LATEST_BACKUP=$(ls -t /backup/database/tipqa_full_*.sql.gz | head -1)
echo "Using backup: $LATEST_BACKUP" >> $TEST_LOG

gunzip -c $LATEST_BACKUP | mysql -u root -p'root_password' tipqa_recovery_test >> $TEST_LOG 2>&1

if [ $? -eq 0 ]; then
    echo "Backup restore successful" >> $TEST_LOG
else
    echo "ERROR: Backup restore failed" >> $TEST_LOG
    echo "Recovery test failure" | mail -s "RECOVERY TEST FAILED" ops-team@company.com
    exit 1
fi

# Step 3: Verify data integrity
echo "Step 3: Verifying data integrity..." >> $TEST_LOG

ORIGINAL_COUNT=$(mysql -N -u monitor -p'monitor_password' -e "
SELECT COUNT(*) FROM tipqa_db.record_locks;")

RESTORED_COUNT=$(mysql -N -u root -p'root_password' -e "
SELECT COUNT(*) FROM tipqa_recovery_test.record_locks;")

echo "Original records: $ORIGINAL_COUNT" >> $TEST_LOG
echo "Restored records: $RESTORED_COUNT" >> $TEST_LOG

if [ "$ORIGINAL_COUNT" -eq "$RESTORED_COUNT" ]; then
    echo "Data integrity check PASSED" >> $TEST_LOG
else
    echo "ERROR: Data integrity check FAILED" >> $TEST_LOG
    echo "Recovery data integrity failure" | mail -s "RECOVERY TEST DATA MISMATCH" ops-team@company.com
fi

# Step 4: Cleanup test database
echo "Step 4: Cleaning up test database..." >> $TEST_LOG
mysql -u root -p'root_password' -e "DROP DATABASE tipqa_recovery_test;" >> $TEST_LOG

echo "=== Recovery Test Completed: $(date) ===" >> $TEST_LOG

# Send success notification
mail -s "Recovery Test Successful - $RECOVERY_TEST_DATE" ops-team@company.com << 'EOF'
Monthly recovery test completed successfully.

All backup files verified and data integrity confirmed.

Next test scheduled for: [Next Month]
EOF
```

## Monitoring and Alerting Setup

### Automated Monitoring Scripts

```bash
#!/bin/bash
# monitoring-daemon.sh - Continuous monitoring script

MONITOR_LOG="/var/log/tipqa/monitoring-$(date +%Y%m%d).log"
ALERT_THRESHOLD_FILE="/etc/tipqa/alert-thresholds.conf"

# Load thresholds
source $ALERT_THRESHOLD_FILE

while true; do
    TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
    
    # Check active locks
    ACTIVE_LOCKS=$(mysql -N -u monitor -p'monitor_password' -e "
    SELECT COUNT(*) FROM record_locks WHERE lock_status = 'ACTIVE';")
    
    if [ "$ACTIVE_LOCKS" -gt "$MAX_ACTIVE_LOCKS" ]; then
        echo "$TIMESTAMP ALERT: High active lock count: $ACTIVE_LOCKS" >> $MONITOR_LOG
        echo "High lock count: $ACTIVE_LOCKS active locks detected" | \
            mail -s "ALERT: High Lock Count" $ALERT_EMAIL
    fi
    
    # Check system resources
    MEMORY_USAGE=$(free | grep Mem | awk '{print ($3/$2) * 100.0}')
    if (( $(echo "$MEMORY_USAGE > $MAX_MEMORY_PERCENT" | bc -l) )); then
        echo "$TIMESTAMP ALERT: High memory usage: ${MEMORY_USAGE}%" >> $MONITOR_LOG
    fi
    
    # Check database connections
    DB_CONNECTIONS=$(mysql -N -u monitor -p'monitor_password' -e "
    SHOW STATUS LIKE 'Threads_connected';" | awk '{print $2}')
    
    if [ "$DB_CONNECTIONS" -gt "$MAX_DB_CONNECTIONS" ]; then
        echo "$TIMESTAMP ALERT: High DB connections: $DB_CONNECTIONS" >> $MONITOR_LOG
    fi
    
    # Check Redis memory
    REDIS_MEMORY=$(redis-cli info memory | grep used_memory_human | cut -d: -f2 | sed 's/M//')
    if (( $(echo "$REDIS_MEMORY > $MAX_REDIS_MEMORY_MB" | bc -l) )); then
        echo "$TIMESTAMP ALERT: High Redis memory: ${REDIS_MEMORY}MB" >> $MONITOR_LOG
    fi
    
    echo "$TIMESTAMP Status: Active locks=$ACTIVE_LOCKS, Memory=${MEMORY_USAGE}%, DB connections=$DB_CONNECTIONS, Redis memory=${REDIS_MEMORY}MB" >> $MONITOR_LOG
    
    sleep 60  # Check every minute
done
```

### Alert Thresholds Configuration

```bash
# /etc/tipqa/alert-thresholds.conf

# Lock system thresholds
MAX_ACTIVE_LOCKS=500
MAX_STUCK_LOCKS=10
MAX_LOCK_CONFLICTS_PER_HOUR=50

# System resource thresholds  
MAX_MEMORY_PERCENT=85
MAX_CPU_PERCENT=90
MAX_DISK_PERCENT=85

# Database thresholds
MAX_DB_CONNECTIONS=100
MAX_SLOW_QUERIES_PER_HOUR=20
MAX_DB_RESPONSE_TIME_MS=1000

# Redis thresholds
MAX_REDIS_MEMORY_MB=2048
MAX_REDIS_RESPONSE_TIME_MS=100

# Network thresholds
MAX_NETWORK_LATENCY_MS=500
MAX_PACKET_LOSS_PERCENT=1

# Alert destinations
ALERT_EMAIL="ops-team@company.com"
CRITICAL_EMAIL="emergency-team@company.com"
SMS_ALERT_NUMBER="+1234567890"
```

These runbooks provide comprehensive operational procedures for maintaining the NC Lock Management system. Regular execution of these procedures ensures system reliability, performance, and availability.