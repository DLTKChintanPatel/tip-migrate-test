# Redis Infrastructure for TIP QA System

## Overview

This Redis infrastructure provides real-time record lock synchronization for the TIP QA System, solving the concurrent user editing problem described in ticket 2224393. The system uses Redis pub/sub messaging to coordinate record locks across multiple WebSocket servers, preventing data overwrites when multiple users work on the same NC (Nonconformance) records simultaneously.

## Architecture

```
+-----------------------------+
|       Client Devices        |
|    (Web, Mobile, etc.)      |
+-------------+---------------+
              |
              v
+-----------------------------+
|        Load Balancer        |
+-------------+---------------+
     |           |           |
+----+----+ +----+----+ +----+----+
|WS Server| |WS Server| |WS Server|
|    1    | |    2    | |    3    |
+----+----+ +----+----+ +----+----+
     \         |         /
      \        |        /
       \       |       /
     +-----------------------------+
     |     Redis Pub/Sub Broker    |
     | (Channel: `lock_record`)    |
     +-----------------------------+
```

## Key Features

- **Distributed Record Locking**: Prevents concurrent editing conflicts
- **Real-time Notifications**: WebSocket-based instant updates
- **High Availability**: Redis Sentinel support for failover
- **Connection Pooling**: Optimized for high-throughput operations
- **Monitoring & Health Checks**: Comprehensive system monitoring
- **Multi-Server Synchronization**: Works across load-balanced environments

## Quick Start

### 1. Start Redis Infrastructure

```bash
# Navigate to the docker directory
cd redis-infrastructure/docker

# Start Redis with interactive setup
./start-redis.sh
```

### 2. Verify Installation

```bash
# Check Redis connectivity
docker exec tip-redis redis-cli ping

# Check health via API
curl http://localhost:8080/TipQAWeb/api/redis/health/simple

# View running services
docker ps | grep tip-redis
```

### 3. Monitor System

```bash
# Start continuous monitoring
./redis-infrastructure/monitoring/redis-monitor.sh

# Or run a single health check
./redis-infrastructure/monitoring/redis-monitor.sh --single
```

## Configuration

### Environment Variables

Create a `.env` file in the `config` directory:

```bash
# Basic Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DATABASE=0

# Connection Pool
REDIS_POOL_MAX_TOTAL=20
REDIS_POOL_MAX_IDLE=10
REDIS_POOL_MIN_IDLE=2

# High Availability
REDIS_SENTINEL_ENABLED=false
REDIS_SENTINEL_MASTER=tip-master
REDIS_SENTINEL_NODES=localhost:26379

# Monitoring
REDIS_METRICS_ENABLED=true
REDIS_HEALTH_CHECK_ENABLED=true
```

### Production Configuration

For production environments, update the following settings:

```properties
# Production Redis Settings
redis.host=redis-cluster.tip.internal
redis.sentinel.enabled=true
redis.sentinel.nodes=redis-sentinel-1:26379,redis-sentinel-2:26379,redis-sentinel-3:26379

# Security
redis.password=your_secure_redis_password

# Performance
redis.pool.max-total=50
redis.pool.max-idle=20
redis.lock.expiration-seconds=1800
```

## API Endpoints

### Record Lock Management

#### Acquire Lock
```http
POST /api/locks/acquire
Content-Type: application/json

{
  "recordId": "NC123456",
  "recordType": "NC",
  "userId": "user123",
  "userName": "John Doe",
  "phase": "Discrepancy"
}
```

#### Release Lock
```http
POST /api/locks/release
Content-Type: application/json

{
  "recordId": "NC123456",
  "recordType": "NC",
  "userId": "user123"
}
```

#### Check Lock Status
```http
GET /api/locks/check/NC/NC123456
```

#### Refresh Lock
```http
POST /api/locks/refresh
Content-Type: application/json

{
  "recordId": "NC123456",
  "recordType": "NC",
  "userId": "user123",
  "userName": "John Doe",
  "phase": "Discrepancy"
}
```

### Health Monitoring

#### Comprehensive Health Check
```http
GET /api/redis/health
```

#### Simple Health Check (for load balancers)
```http
GET /api/redis/health/simple
```

#### Metrics
```http
GET /api/redis/metrics
```

#### Configuration Info
```http
GET /api/redis/info
```

## Integration Guide

### 1. Spring Boot Configuration

Add Redis configuration to your `application.properties`:

```properties
# Load Redis properties
spring.config.import=classpath:redis.properties

# WebSocket configuration
spring.websocket.stomp.broker.relay.enabled=true
```

### 2. WebSocket Client Integration

Update your Angular notification service:

```typescript
// Subscribe to record lock notifications
this.notificationService.subscribe('lock_record/NC', this);

// Handle lock notifications
onNotificationArrived(data: any, topic: string) {
  if (topic.includes('lock_record')) {
    this.handleLockNotification(data);
  }
}

private handleLockNotification(lockEvent: any) {
  switch (lockEvent.action) {
    case 'LOCK':
      this.showLockWarning(lockEvent.lockInfo);
      break;
    case 'UNLOCK':
      this.clearLockWarning(lockEvent.lockInfo);
      break;
    case 'CONFLICT':
      this.showConflictDialog(lockEvent.lockInfo);
      break;
  }
}
```

### 3. Backend Service Integration

```java
@Autowired
private RecordLockService recordLockService;

// Before user opens a record
@PostMapping("/records/{recordId}/open")
public ResponseEntity<?> openRecord(@PathVariable String recordId, 
                                   HttpServletRequest request) {
    String userId = getCurrentUserId(request);
    String userName = getCurrentUserName(request);
    
    RecordLockService.LockResult result = recordLockService.acquireLock(
        recordId, "NC", userId, userName, request.getSession().getId(), "General"
    );
    
    if (result.isConflict()) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(Map.of("locked", true, "lockInfo", result.getLockInfo()));
    }
    
    // Continue with normal record opening logic
    return ResponseEntity.ok(getRecordDetails(recordId));
}

// Before user saves a record
@PostMapping("/records/{recordId}/save")
public ResponseEntity<?> saveRecord(@PathVariable String recordId,
                                   @RequestBody RecordData data,
                                   HttpServletRequest request) {
    String userId = getCurrentUserId(request);
    
    // Check if user still has the lock
    RecordLockService.LockInfo lockInfo = recordLockService.checkLock(recordId, "NC");
    if (lockInfo == null || !lockInfo.getUserId().equals(userId)) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(Map.of("error", "Record lock expired or held by another user"));
    }
    
    // Proceed with save operation
    saveRecordData(recordId, data);
    
    // Release lock after successful save
    recordLockService.releaseLock(recordId, "NC", userId, request.getSession().getId());
    
    return ResponseEntity.ok(Map.of("saved", true));
}
```

## Monitoring and Troubleshooting

### Health Checks

The system provides multiple levels of health monitoring:

1. **Container Health**: Docker health checks for Redis containers
2. **Service Health**: Spring Boot actuator endpoints
3. **API Health**: Custom health check endpoints
4. **Business Logic Health**: Lock system functionality tests

### Key Metrics to Monitor

- **Redis Connectivity**: Basic ping/pong response
- **Memory Usage**: Should stay below 80% of allocated memory
- **Connection Count**: Monitor for connection leaks
- **Cache Hit Ratio**: Should be above 90% for good performance
- **Active Locks**: Number of currently held record locks
- **Pub/Sub Activity**: Channel subscription and message counts

### Common Issues and Solutions

#### Redis Connection Failures
```bash
# Check Redis container status
docker ps | grep tip-redis

# Check Redis logs
docker logs tip-redis

# Test connectivity
docker exec tip-redis redis-cli ping
```

#### Lock System Not Working
```bash
# Check pub/sub channels
docker exec tip-redis redis-cli pubsub channels

# Monitor lock keys
docker exec tip-redis redis-cli --scan --pattern "tip:lock:*"

# Check API health
curl http://localhost:8080/TipQAWeb/api/redis/health
```

#### High Memory Usage
```bash
# Check memory usage
docker exec tip-redis redis-cli info memory

# Check for memory leaks in locks
docker exec tip-redis redis-cli --scan --pattern "tip:lock:*" | wc -l

# Clean up expired locks manually if needed
docker exec tip-redis redis-cli --scan --pattern "tip:lock:*" | xargs docker exec tip-redis redis-cli del
```

#### Performance Issues
```bash
# Monitor performance metrics
docker exec tip-redis redis-cli info stats

# Check slow log
docker exec tip-redis redis-cli slowlog get 10

# Monitor in real-time
docker exec tip-redis redis-cli monitor
```

## Production Deployment

### 1. Infrastructure Requirements

- **Redis Server**: Minimum 2GB RAM, 2 CPU cores
- **Sentinel Nodes**: 3 nodes for true high availability
- **Network**: Low latency between Redis and application servers
- **Storage**: SSD recommended for persistence

### 2. Security Configuration

```bash
# Set Redis password
sed -i 's/# requirepass.*/requirepass your_secure_password/' redis.conf

# Configure network access
sed -i 's/bind 0.0.0.0/bind 10.0.0.0\/8 172.16.0.0\/12 192.168.0.0\/16/' redis.conf

# Enable TLS (optional)
sed -i 's/# tls-port 0/tls-port 6380/' redis.conf
```

### 3. High Availability Setup

Deploy Redis with Sentinel for automatic failover:

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  redis-master:
    image: redis:7.2-alpine
    command: redis-server /usr/local/etc/redis/redis.conf
    volumes:
      - ./config/redis-master.conf:/usr/local/etc/redis/redis.conf
      - redis-master-data:/data
    
  redis-sentinel-1:
    image: redis:7.2-alpine
    command: redis-sentinel /usr/local/etc/redis/sentinel.conf
    depends_on:
      - redis-master
    volumes:
      - ./config/sentinel.conf:/usr/local/etc/redis/sentinel.conf
```

### 4. Monitoring Setup

Configure external monitoring tools:

```bash
# Prometheus metrics endpoint
curl http://localhost:8080/TipQAWeb/api/redis/metrics

# Grafana dashboard configuration
# Import the provided dashboard JSON from monitoring/grafana/
```

## Backup and Recovery

### Automated Backups

```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/backup/redis"
DATE=$(date +%Y%m%d_%H%M%S)

# Create RDB snapshot
docker exec tip-redis redis-cli BGSAVE

# Copy snapshot
docker cp tip-redis:/data/dump.rdb "$BACKUP_DIR/dump_$DATE.rdb"

# Clean old backups (keep last 7 days)
find "$BACKUP_DIR" -name "dump_*.rdb" -mtime +7 -delete
```

### Recovery Process

```bash
# Stop Redis
docker-compose down

# Restore from backup
cp /backup/redis/dump_20240731_120000.rdb ./data/dump.rdb

# Start Redis
docker-compose up -d

# Verify data integrity
docker exec tip-redis redis-cli --scan --count 100
```

## Support and Troubleshooting

### Logs

- **Redis Logs**: `docker logs tip-redis`
- **Application Logs**: Check Spring Boot logs for Redis connection errors
- **Monitor Logs**: `/tmp/tip-redis-monitor.log`

### Performance Tuning

1. **Memory Optimization**: Configure appropriate `maxmemory` and eviction policies
2. **Connection Pooling**: Tune pool sizes based on load testing
3. **Persistence**: Choose appropriate persistence strategy (RDB vs AOF)
4. **Network**: Optimize TCP settings for low latency

### Getting Help

1. Check the troubleshooting section in this README
2. Review Redis logs and application logs
3. Use the monitoring dashboard to identify issues
4. Contact the TIP development team for additional support

---

**Version**: 1.0.0  
**Last Updated**: 2025-07-31  
**Maintainer**: TIP Development Team