# NC Lock Management Troubleshooting Procedures

## Overview

This guide provides system administrators with step-by-step procedures to diagnose and resolve issues with the Non-Conformance (NC) Lock Management system.

## Quick Diagnosis Checklist

When users report lock-related issues, start with this checklist:

- [ ] Is the user authenticated properly?
- [ ] Is Redis running and accessible?
- [ ] Are WebSocket connections working?
- [ ] Is the database responding normally?
- [ ] Are there any recent system changes?
- [ ] Is the user's session still valid?

## Common Issues and Solutions

### 1. "I Can't Lock This Record"

#### Symptoms
- User gets error: "Unable to acquire lock"
- Lock button is grayed out or unresponsive
- Error message: "Record already locked by another user"

#### Diagnosis Steps
```bash
# 1. Check if record is actually locked
mysql -u admin -p -e "
SELECT * FROM record_locks 
WHERE module_code='NC' AND record_sn=123456 AND lock_status='ACTIVE';"

# 2. Check Redis for active lock
redis-cli -a your_password
GET lock:NC:123456:MAIN

# 3. Check WebSocket connection status
curl -H "Upgrade: websocket" http://localhost:8080/ws/recordlock
```

#### Resolution Steps
**If record shows as locked but user says they're not editing:**
```sql
-- Check lock details
SELECT locked_by, locked_by_name, date_locked, expiration_time, session_id
FROM record_locks 
WHERE module_code='NC' AND record_sn=123456;

-- If lock is expired, clean it up
DELETE FROM record_locks 
WHERE module_code='NC' AND record_sn=123456 AND expiration_time < NOW();

-- Update Redis to match
redis-cli -a your_password DEL lock:NC:123456:MAIN
```

**If genuine lock conflict:**
1. Contact the user who has the lock
2. If user is unavailable, wait for automatic expiration
3. For emergencies, override the lock:
```sql
-- Record override in audit table first
INSERT INTO record_lock_audit (action_type, module_code, record_sn, business_unit, user_id, user_name, session_id, additional_data)
VALUES ('OVERRIDDEN', 'NC', 123456, 'MAIN', 'admin', 'System Admin', 'admin_session', '{"reason": "Emergency override", "original_user": "user_who_had_lock"}');

-- Remove the lock
DELETE FROM record_locks WHERE module_code='NC' AND record_sn=123456;
```

### 2. "My Changes Keep Getting Lost"

#### Symptoms
- User saves changes but they disappear
- Data reverts to previous version after save
- Error: "Record has been updated by another user"

#### Diagnosis Steps
```bash
# 1. Check for concurrent sessions
mysql -u admin -p -e "
SELECT session_id, COUNT(*) as session_count
FROM record_locks 
WHERE locked_by='problem_user_id'
GROUP BY session_id;"

# 2. Check audit trail for the record
mysql -u admin -p -e "
SELECT * FROM record_lock_audit 
WHERE record_sn=123456 AND action_timestamp > DATE_SUB(NOW(), INTERVAL 1 HOUR)
ORDER BY action_timestamp DESC;"

# 3. Check WebSocket message delivery
tail -f /var/log/tipqa/websocket.log | grep "123456"
```

#### Resolution Steps
1. **Identify multiple sessions:**
```sql
-- Kill duplicate sessions for the user
DELETE FROM record_locks 
WHERE locked_by='problem_user_id' 
AND session_id != 'keep_this_session_id';
```

2. **Clear browser cache and cookies:**
   - Instruct user to clear browser data
   - Have user log out and log back in
   - Restart browser completely

3. **Check database transaction isolation:**
```sql
-- Verify transaction isolation level
SELECT @@transaction_isolation;

-- Should be 'READ-COMMITTED' or higher
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
```

### 3. WebSocket Connection Issues

#### Symptoms
- Real-time updates not working
- Users not getting lock notifications
- "Connection failed" errors in browser console

#### Diagnosis Steps
```bash
# 1. Check WebSocket server status
netstat -tlnp | grep :8080
ps aux | grep java | grep websocket

# 2. Test WebSocket connectivity
# Install wscat if not available: npm install -g wscat
wscat -c ws://localhost:8080/ws/recordlock

# 3. Check firewall settings
sudo ufw status
sudo iptables -L | grep 8080

# 4. Monitor WebSocket logs
tail -f /var/log/tomcat/catalina.out | grep -i websocket
```

#### Resolution Steps
1. **Restart WebSocket service:**
```bash
sudo systemctl restart tomcat
# Or specific WebSocket service
sudo systemctl restart tipqa-websocket
```

2. **Check load balancer configuration:**
```bash
# Test direct connection (bypass load balancer)
wscat -c ws://server1:8080/ws/recordlock
wscat -c ws://server2:8080/ws/recordlock

# Check nginx/haproxy configuration
sudo nginx -t
sudo systemctl reload nginx
```

3. **Verify WebSocket timeout settings:**
```properties
# In application.properties
websocket.timeout=300000
websocket.max-idle-timeout=600000
websocket.ping-interval=30000
```

### 4. Redis Connection Problems

#### Symptoms
- Lock status not synchronizing across servers
- Error: "Could not connect to Redis"
- Delayed lock notifications

#### Diagnosis Steps
```bash
# 1. Check Redis service status
sudo systemctl status redis-server
redis-cli ping

# 2. Test Redis connectivity from application server
telnet redis-server-ip 6379
redis-cli -h redis-server-ip -p 6379 -a password ping

# 3. Check Redis logs
tail -f /var/log/redis/redis-server.log

# 4. Monitor Redis performance
redis-cli --latency -h redis-server-ip -p 6379
redis-cli info stats
```

#### Resolution Steps
1. **Restart Redis service:**
```bash
sudo systemctl restart redis-server

# Check Redis is accepting connections
redis-cli -h localhost -p 6379 -a password ping
```

2. **Check Redis configuration:**
```bash
# Verify Redis config
redis-cli config get "*"

# Important settings to check:
redis-cli config get maxmemory
redis-cli config get timeout
redis-cli config get tcp-keepalive
```

3. **Clear Redis pub/sub channels if corrupted:**
```bash
redis-cli -a password
> PUBSUB CHANNELS lock_*
> PUBSUB NUMSUB lock_record
> FLUSHDB  # Use with caution - clears all data
```

### 5. Database Performance Issues

#### Symptoms
- Slow lock acquisition
- Timeouts when checking lock status
- "Lock wait timeout exceeded" errors

#### Diagnosis Steps
```sql
-- 1. Check for deadlocks
SHOW ENGINE INNODB STATUS;

-- 2. Monitor long-running queries
SELECT * FROM information_schema.PROCESSLIST 
WHERE TIME > 30 AND COMMAND != 'Sleep';

-- 3. Check lock waits
SELECT * FROM information_schema.INNODB_LOCK_WAITS;

-- 4. Analyze table statistics
ANALYZE TABLE record_locks;
SHOW INDEX FROM record_locks;
```

#### Resolution Steps
1. **Kill blocking queries:**
```sql
-- Identify blocking query
SELECT 
    waiting_trx_id,
    waiting_thread,
    blocking_trx_id,
    blocking_thread
FROM information_schema.INNODB_LOCK_WAITS;

-- Kill blocking thread
KILL 12345;  -- Replace with actual thread ID
```

2. **Optimize database:**
```sql
-- Rebuild indexes
ALTER TABLE record_locks ENGINE=InnoDB;

-- Update table statistics
ANALYZE TABLE record_locks;
ANALYZE TABLE record_lock_audit;

-- Check for missing indexes
EXPLAIN SELECT * FROM record_locks WHERE module_code='NC' AND record_sn=123456;
```

3. **Clean up old data:**
```sql
-- Remove expired locks
DELETE FROM record_locks WHERE expiration_time < DATE_SUB(NOW(), INTERVAL 1 HOUR);

-- Archive old audit data
INSERT INTO record_lock_audit_archive 
SELECT * FROM record_lock_audit 
WHERE action_timestamp < DATE_SUB(NOW(), INTERVAL 90 DAY);

DELETE FROM record_lock_audit 
WHERE action_timestamp < DATE_SUB(NOW(), INTERVAL 90 DAY);
```

### 6. Memory and Performance Issues

#### Symptoms
- System slowdown during peak usage
- Out of memory errors
- High CPU usage

#### Diagnosis Steps
```bash
# 1. Check system resources
top
htop
free -h
df -h

# 2. Monitor Java heap usage
jstat -gc <java_pid>
jmap -histo <java_pid>

# 3. Check Redis memory usage
redis-cli info memory
redis-cli --bigkeys

# 4. Monitor database connections
mysql -u admin -p -e "SHOW PROCESSLIST;"
mysql -u admin -p -e "SHOW STATUS LIKE 'Threads_%';"
```

#### Resolution Steps
1. **Increase JVM heap size:**
```bash
# Edit startup script or service file
export JAVA_OPTS="-Xms2g -Xmx4g -XX:NewRatio=1"
sudo systemctl restart tomcat
```

2. **Optimize Redis memory:**
```bash
redis-cli config set maxmemory 2gb
redis-cli config set maxmemory-policy allkeys-lru
redis-cli config rewrite
```

3. **Clean up system resources:**
```bash
# Clear application logs
find /var/log/tipqa -name "*.log" -mtime +7 -delete

# Restart services to free memory
sudo systemctl restart redis-server
sudo systemctl restart tomcat
```

## Advanced Troubleshooting

### Debug Mode Activation

#### Enable Detailed Logging
```properties
# application.properties
logging.level.com.tipqa.recordlock=DEBUG
logging.level.org.springframework.web.socket=DEBUG
logging.level.redis.clients.jedis=DEBUG

# Log WebSocket messages
recordlock.debug.log-websocket-messages=true
recordlock.debug.log-redis-operations=true
```

#### Monitor Debug Logs
```bash
# Real-time log monitoring
tail -f /var/log/tipqa/application.log | grep -i "recordlock\|websocket\|redis"

# Extract specific user's activity
grep "user_id:problem_user" /var/log/tipqa/application.log | tail -50
```

### Network Troubleshooting

#### Check Network Connectivity
```bash
# Test connectivity between components
ping redis-server
telnet redis-server 6379
curl -I http://app-server:8080/health

# Check network latency
mtr redis-server
traceroute app-server
```

#### Monitor Network Traffic
```bash
# Monitor Redis traffic
sudo tcpdump -i any port 6379

# Monitor WebSocket traffic
sudo tcpdump -i any port 8080 and host client-ip
```

### Data Consistency Checks

#### Verify Lock Data Consistency
```sql
-- Check for orphaned locks in database but not in Redis
SELECT rl.* FROM record_locks rl
WHERE rl.lock_status = 'ACTIVE'
AND NOT EXISTS (
    -- This would need to be checked via application code
    SELECT 1 FROM redis_keys_check 
    WHERE key_name = CONCAT('lock:', rl.module_code, ':', rl.record_sn, ':', rl.business_unit)
);
```

#### Redis Data Validation Script
```bash
#!/bin/bash
# validate-redis-locks.sh

echo "Checking Redis lock consistency..."

mysql -N -u admin -p -e "
SELECT CONCAT('lock:', module_code, ':', record_sn, ':', business_unit) as redis_key
FROM record_locks 
WHERE lock_status = 'ACTIVE';" | while read redis_key; do
    
    if ! redis-cli -a password EXISTS "$redis_key" | grep -q "1"; then
        echo "INCONSISTENCY: Database has lock but Redis doesn't: $redis_key"
    fi
done
```

## Emergency Procedures

### Complete System Reset

**⚠️ Use only in extreme situations - will disconnect all users**

```bash
#!/bin/bash
# emergency-reset.sh

echo "EMERGENCY: Resetting NC Lock Management System"
echo "This will disconnect all users and clear all locks"
read -p "Are you sure? (type 'RESET' to continue): " confirm

if [ "$confirm" != "RESET" ]; then
    echo "Aborted"
    exit 1
fi

# 1. Stop all services
sudo systemctl stop tomcat
sudo systemctl stop nginx

# 2. Clear all active locks
mysql -u admin -p -e "
UPDATE record_locks SET lock_status = 'EMERGENCY_CLEARED' WHERE lock_status = 'ACTIVE';
INSERT INTO record_lock_audit (action_type, module_code, record_sn, business_unit, user_id, user_name, session_id, additional_data)
SELECT 'EMERGENCY_CLEARED', module_code, record_sn, business_unit, 'system', 'Emergency Reset', 'emergency', '{\"reason\": \"System reset\"}' 
FROM record_locks WHERE lock_status = 'EMERGENCY_CLEARED';"

# 3. Clear Redis
redis-cli -a password FLUSHDB

# 4. Restart services
sudo systemctl start redis-server
sudo systemctl start tomcat
sudo systemctl start nginx

echo "Emergency reset complete. All users must log in again."
```

### Backup Lock Data Before Major Changes

```bash
#!/bin/bash
# backup-lock-data.sh

BACKUP_DIR="/backup/emergency/$(date +%Y%m%d_%H%M%S)"
mkdir -p $BACKUP_DIR

# Backup database
mysqldump --single-transaction tipqa_db record_locks record_lock_audit > $BACKUP_DIR/lock_tables.sql

# Backup Redis
redis-cli -a password --rdb $BACKUP_DIR/dump.rdb

# Create restore script
cat > $BACKUP_DIR/restore.sh << 'EOF'
#!/bin/bash
echo "Restoring lock data from backup..."
mysql -u admin -p tipqa_db < lock_tables.sql
redis-cli -a password FLUSHDB
redis-cli -a password --pipe < dump.rdb
echo "Restore complete"
EOF

chmod +x $BACKUP_DIR/restore.sh
echo "Backup created in $BACKUP_DIR"
```

## Monitoring and Prevention

### Automated Health Checks

```bash
#!/bin/bash
# lock-health-check.sh (run every 5 minutes via cron)

LOG_FILE="/var/log/tipqa/health-check.log"
ALERT_EMAIL="admin@company.com"

# Check Redis
if ! redis-cli -a password ping > /dev/null 2>&1; then
    echo "$(date): ALERT - Redis is down" >> $LOG_FILE
    echo "Redis is down on $(hostname)" | mail -s "CRITICAL: Redis Down" $ALERT_EMAIL
fi

# Check database
if ! mysql -u healthcheck -p healthcheck_password -e "SELECT 1" > /dev/null 2>&1; then
    echo "$(date): ALERT - Database is down" >> $LOG_FILE
    echo "Database is down on $(hostname)" | mail -s "CRITICAL: Database Down" $ALERT_EMAIL
fi

# Check for stuck locks (locked for more than 2 hours)
STUCK_LOCKS=$(mysql -N -u admin -p -e "
SELECT COUNT(*) FROM record_locks 
WHERE lock_status = 'ACTIVE' 
AND date_locked < DATE_SUB(NOW(), INTERVAL 2 HOUR);")

if [ "$STUCK_LOCKS" -gt 10 ]; then
    echo "$(date): WARNING - $STUCK_LOCKS stuck locks detected" >> $LOG_FILE
    echo "$STUCK_LOCKS locks have been active for more than 2 hours" | mail -s "WARNING: Stuck Locks" $ALERT_EMAIL
fi
```

### Performance Monitoring Script

```bash
#!/bin/bash
# performance-monitor.sh

# Collect metrics every minute
while true; do
    TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
    
    # Active locks count
    ACTIVE_LOCKS=$(mysql -N -u monitor -p -e "SELECT COUNT(*) FROM record_locks WHERE lock_status='ACTIVE';")
    
    # Redis memory usage
    REDIS_MEMORY=$(redis-cli info memory | grep used_memory_human | cut -d: -f2 | tr -d '\r')
    
    # WebSocket connections
    WS_CONNECTIONS=$(netstat -an | grep :8080 | grep ESTABLISHED | wc -l)
    
    echo "$TIMESTAMP,active_locks:$ACTIVE_LOCKS,redis_memory:$REDIS_MEMORY,ws_connections:$WS_CONNECTIONS" >> /var/log/tipqa/performance.csv
    
    sleep 60
done
```

This troubleshooting guide provides comprehensive solutions for the most common issues with the NC Lock Management system. Regular monitoring and proactive maintenance will prevent most problems from occurring.