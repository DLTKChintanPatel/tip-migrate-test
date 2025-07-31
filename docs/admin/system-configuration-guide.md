# NC Lock Management System Configuration Guide

## Overview

This guide provides system administrators with comprehensive instructions for configuring, managing, and optimizing the Non-Conformance (NC) Lock Management system.

## Prerequisites

- Administrator access to the TIP QA system
- Access to application server configuration files
- Redis server administration privileges
- Database administrator privileges
- Understanding of WebSocket server architecture

## Initial System Setup

### 1. Redis Configuration

#### Installation and Basic Setup
```bash
# Install Redis (if not already installed)
sudo apt-get install redis-server

# Configure Redis for production
sudo nano /etc/redis/redis.conf
```

#### Redis Configuration Parameters
```ini
# /etc/redis/redis.conf

# Basic Configuration
bind 127.0.0.1 ::1
port 6379
timeout 300
tcp-keepalive 300

# Memory Management
maxmemory 2gb
maxmemory-policy allkeys-lru

# Persistence Configuration
save 900 1
save 300 10
save 60 10000

# Pub/Sub Configuration
client-output-buffer-limit pubsub 32mb 8mb 60

# Security
requirepass your_secure_password_here

# Logging
loglevel notice
logfile /var/log/redis/redis-server.log
```

#### Start Redis Service
```bash
sudo systemctl start redis-server
sudo systemctl enable redis-server

# Verify Redis is running
redis-cli ping
# Should return: PONG
```

### 2. Application Server Configuration

#### WebSocket Server Settings
Edit the application configuration file:

```properties
# application.properties

# WebSocket Configuration
websocket.enabled=true
websocket.port=8080
websocket.max-connections=1000
websocket.heartbeat-interval=30000

# Redis Connection
redis.host=localhost
redis.port=6379
redis.password=your_secure_password_here
redis.database=0
redis.timeout=5000

# Record Lock Configuration
recordlock.timeout-minutes=30
recordlock.max-locks-per-user=10
recordlock.cleanup-interval-minutes=5
recordlock.enable-notifications=true

# Pub/Sub Configuration  
pubsub.channel=lock_record
pubsub.pool-size=10
pubsub.retry-attempts=3
```

#### Database Configuration
```sql
-- Create record lock table if it doesn't exist
CREATE TABLE record_locks (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    module_code VARCHAR(10) NOT NULL,
    record_sn BIGINT NOT NULL,
    business_unit VARCHAR(20) NOT NULL,
    locked_by VARCHAR(50) NOT NULL,
    locked_by_name VARCHAR(100) NOT NULL,
    session_id VARCHAR(100) NOT NULL,
    date_locked TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiration_time TIMESTAMP NOT NULL,
    lock_status VARCHAR(20) DEFAULT 'ACTIVE',
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    UNIQUE KEY uk_module_record_unit (module_code, record_sn, business_unit),
    INDEX idx_locked_by (locked_by),
    INDEX idx_expiration (expiration_time),
    INDEX idx_session (session_id)
);

-- Create lock audit table
CREATE TABLE record_lock_audit (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    lock_id BIGINT,
    action_type VARCHAR(20) NOT NULL, -- ACQUIRED, RELEASED, EXPIRED, OVERRIDDEN
    module_code VARCHAR(10) NOT NULL,
    record_sn BIGINT NOT NULL,
    business_unit VARCHAR(20) NOT NULL,
    user_id VARCHAR(50) NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    session_id VARCHAR(100) NOT NULL,
    action_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    additional_data JSON,
    
    INDEX idx_lock_id (lock_id),
    INDEX idx_action_timestamp (action_timestamp),
    INDEX idx_user_id (user_id)
);
```

### 3. Load Balancer Configuration

#### Nginx Configuration for WebSocket
```nginx
# /etc/nginx/sites-available/tipqa-websocket

upstream websocket_backend {
    ip_hash;  # Ensures sticky sessions
    server 192.168.1.10:8080;
    server 192.168.1.11:8080;
    server 192.168.1.12:8080;
}

server {
    listen 80;
    server_name your-domain.com;

    location /ws/ {
        proxy_pass http://websocket_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket specific timeouts
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }

    location /api/ {
        proxy_pass http://websocket_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Configuration Parameters

### Core Lock Management Settings

#### Timeout Configuration
```properties
# Lock timeout settings (in minutes)
recordlock.default-timeout=30
recordlock.max-timeout=120
recordlock.min-timeout=5

# Warning thresholds
recordlock.warning-before-expiry-minutes=5
recordlock.final-warning-minutes=1
```

#### User Limits
```properties
# Maximum concurrent locks per user
recordlock.max-locks-per-user=10

# Maximum locks per business unit
recordlock.max-locks-per-unit=100

# Rate limiting
recordlock.api-calls-per-minute=60
recordlock.websocket-connections-per-user=5
```

#### Notification Settings
```properties
# Email notifications
notifications.email.enabled=true
notifications.email.smtp-server=smtp.company.com
notifications.email.port=587
notifications.email.username=noreply@company.com
notifications.email.password=smtp_password
notifications.email.from-address=TIP QA System <noreply@company.com>

# WebSocket notifications
notifications.websocket.enabled=true
notifications.websocket.retry-attempts=3
notifications.websocket.retry-delay-seconds=5

# Browser notifications
notifications.browser.enabled=true
notifications.browser.default-enabled=false
```

### Advanced Configuration

#### Redis High Availability
```properties
# Redis Sentinel Configuration (for HA)
redis.sentinel.enabled=true
redis.sentinel.master-name=mymaster
redis.sentinel.nodes=192.168.1.20:26379,192.168.1.21:26379,192.168.1.22:26379

# Redis Cluster Configuration (alternative to Sentinel)
redis.cluster.enabled=false
redis.cluster.nodes=192.168.1.30:7000,192.168.1.31:7000,192.168.1.32:7000
```

#### Performance Tuning
```properties
# Connection pooling
redis.pool.max-total=50
redis.pool.max-idle=20
redis.pool.min-idle=5
redis.pool.max-wait-millis=5000

# WebSocket performance
websocket.worker-threads=20
websocket.buffer-size=8192
websocket.max-frame-size=65536

# Database connection pool
db.pool.initial-size=10
db.pool.max-active=50
db.pool.max-idle=20
db.pool.max-wait=10000
```

## User Management Configuration

### Role-Based Access Control

#### Lock Override Permissions
```sql
-- Grant lock override permission to administrators
INSERT INTO user_permissions (user_id, permission, granted_by, granted_date)
VALUES 
('admin_user', 'RECORD_LOCK_OVERRIDE', 'system', NOW()),
('supervisor_1', 'RECORD_LOCK_OVERRIDE', 'admin_user', NOW());

-- Grant mass lock permissions for bulk operations
INSERT INTO user_permissions (user_id, permission, granted_by, granted_date)
VALUES 
('batch_user', 'MASS_RECORD_LOCK', 'admin_user', NOW());
```

#### Business Unit Restrictions
```properties
# Restrict lock operations by business unit
recordlock.enforce-business-unit-isolation=true
recordlock.allow-cross-unit-viewing=true
recordlock.cross-unit-edit-roles=ADMIN,SUPERVISOR
```

### Session Management
```properties
# Session timeout configuration
session.timeout-minutes=480
session.extend-on-activity=true
session.max-concurrent-sessions=3

# Lock behavior on session expiry
recordlock.release-on-session-timeout=true
recordlock.grace-period-minutes=15
```

## Monitoring and Alerting

### Health Checks Configuration

#### Application Health Endpoints
```java
// HealthCheckController.java
@RestController
@RequestMapping("/health")
public class RecordLockHealthController {
    
    @GetMapping("/recordlock")
    public ResponseEntity<Map<String, Object>> checkRecordLockHealth() {
        Map<String, Object> health = new HashMap<>();
        
        // Check Redis connectivity
        boolean redisHealthy = checkRedisHealth();
        health.put("redis", redisHealthy ? "healthy" : "unhealthy");
        
        // Check database connectivity
        boolean dbHealthy = checkDatabaseHealth();
        health.put("database", dbHealthy ? "healthy" : "unhealthy");
        
        // Check active WebSocket connections
        int activeConnections = getActiveWebSocketConnections();
        health.put("websocket_connections", activeConnections);
        
        // Check lock statistics
        Map<String, Integer> lockStats = getLockStatistics();
        health.put("lock_statistics", lockStats);
        
        boolean overallHealthy = redisHealthy && dbHealthy;
        return ResponseEntity.status(overallHealthy ? 200 : 503).body(health);
    }
}
```

#### Monitoring Queries
```sql
-- Monitor active locks
SELECT 
    module_code,
    business_unit,
    COUNT(*) as active_locks,
    AVG(TIMESTAMPDIFF(MINUTE, date_locked, NOW())) as avg_lock_duration
FROM record_locks 
WHERE lock_status = 'ACTIVE'
GROUP BY module_code, business_unit;

-- Monitor lock conflicts (from audit table)
SELECT 
    DATE(action_timestamp) as date,
    COUNT(*) as total_actions,
    SUM(CASE WHEN action_type = 'ACQUIRED' THEN 1 ELSE 0 END) as locks_acquired,
    SUM(CASE WHEN action_type = 'RELEASED' THEN 1 ELSE 0 END) as locks_released,
    SUM(CASE WHEN action_type = 'EXPIRED' THEN 1 ELSE 0 END) as locks_expired
FROM record_lock_audit 
WHERE action_timestamp >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY DATE(action_timestamp)
ORDER BY date DESC;
```

### Alerting Configuration

#### Email Alerts
```properties
# Alert thresholds
alerts.max-active-locks=500
alerts.max-expired-locks-per-hour=50  
alerts.max-failed-lock-attempts=100
alerts.redis-connection-failure=true

# Alert recipients
alerts.recipients=admin@company.com,supervisor@company.com
alerts.escalation-delay-minutes=30
```

#### Automated Cleanup
```bash
#!/bin/bash
# cleanup-expired-locks.sh

# Clean up expired locks every 5 minutes via cron
# */5 * * * * /path/to/cleanup-expired-locks.sh

mysql -u lockuser -p -e "
DELETE FROM record_locks 
WHERE lock_status = 'ACTIVE' 
AND expiration_time < NOW();"

# Log cleanup activity
echo "$(date): Cleaned up expired locks" >> /var/log/tipqa/lock-cleanup.log
```

## Backup and Recovery

### Redis Backup Configuration
```bash
#!/bin/bash
# backup-redis.sh

BACKUP_DIR="/backup/redis"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup
redis-cli BGSAVE
sleep 10  # Wait for background save to complete

# Copy RDB file
cp /var/lib/redis/dump.rdb $BACKUP_DIR/dump_$DATE.rdb

# Compress and rotate backups
gzip $BACKUP_DIR/dump_$DATE.rdb
find $BACKUP_DIR -name "dump_*.rdb.gz" -mtime +7 -delete
```

### Database Backup
```sql
-- Backup lock tables
mysqldump --single-transaction tipqa_db record_locks record_lock_audit > /backup/db/record_locks_$(date +%Y%m%d).sql

-- Create backup retention policy
DELETE FROM record_lock_audit 
WHERE action_timestamp < DATE_SUB(NOW(), INTERVAL 90 DAY);
```

## Troubleshooting Configuration Issues

### Common Problems and Solutions

#### Redis Connection Issues
```bash
# Check Redis status
systemctl status redis-server

# Test Redis connectivity
redis-cli -h localhost -p 6379 -a your_password ping

# Monitor Redis logs
tail -f /var/log/redis/redis-server.log
```

#### WebSocket Connection Problems
```bash
# Check if WebSocket port is open
netstat -tlnp | grep :8080

# Test WebSocket endpoint
wscat -c ws://localhost:8080/ws/recordlock

# Monitor WebSocket logs
tail -f /var/log/tomcat/catalina.out | grep WebSocket
```

#### Database Lock Issues
```sql
-- Check for deadlocks
SHOW ENGINE INNODB STATUS;

-- Monitor lock waits
SELECT * FROM information_schema.INNODB_LOCKS;
SELECT * FROM information_schema.INNODB_LOCK_WAITS;

-- Kill long-running queries
SHOW PROCESSLIST;
KILL <process_id>;
```

### Performance Optimization

#### Redis Optimization
```ini
# redis.conf optimizations for record locking

# Increase memory limit
maxmemory 4gb

# Optimize for pub/sub workloads
save ""  # Disable RDB saves for better performance
appendonly yes
appendfsync everysec

# Tune client buffers
client-output-buffer-limit pubsub 64mb 16mb 60
```

#### Database Optimization
```sql
-- Add indexes for better performance
CREATE INDEX idx_record_locks_expiration ON record_locks(expiration_time, lock_status);
CREATE INDEX idx_record_locks_session ON record_locks(session_id, lock_status);

-- Optimize lock cleanup query
ALTER TABLE record_locks ADD INDEX idx_cleanup (lock_status, expiration_time);
```

## Security Configuration

### SSL/TLS Configuration
```properties
# Enable SSL for WebSocket connections
websocket.ssl.enabled=true
websocket.ssl.keystore=/path/to/keystore.jks
websocket.ssl.keystore-password=keystore_password
websocket.ssl.truststore=/path/to/truststore.jks
websocket.ssl.truststore-password=truststore_password
```

### Authentication Configuration
```properties
# JWT token configuration for WebSocket auth
jwt.secret=your_jwt_secret_key_here
jwt.expiration-hours=8
jwt.refresh-threshold-minutes=30

# API key authentication for server-to-server
api.key.enabled=true
api.key.header=X-API-Key
api.key.validation-endpoint=/auth/validate-key
```

### Audit Configuration
```properties
# Enable comprehensive auditing
audit.record-locks.enabled=true
audit.include-request-details=true
audit.include-response-data=false
audit.retention-days=90

# Log security events
security.log.failed-auth=true
security.log.lock-overrides=true
security.log.suspicious-activity=true
```

This configuration guide provides the foundation for a robust, scalable NC Lock Management system. Regular monitoring and maintenance following these guidelines will ensure optimal performance and reliability.