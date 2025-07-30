# Redis Infrastructure for TIP QA Lock Record Synchronization

## Overview

This Redis infrastructure provides cross-server record locking synchronization for the TIP QA system. It solves the problem of multiple users simultaneously editing the same non-conformance (NC) records across multiple WebSocket servers by implementing a distributed locking mechanism using Redis Pub/Sub.

## Problem Statement

The original issue was:
- Multiple users opening the same NC record simultaneously
- User 1 makes changes and saves
- User 2 makes different changes and saves
- User 2's changes overwrite User 1's changes, causing data loss

## Solution Architecture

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
     |           |            |
+----+----+ +----+----+ +----+----+
|WS Server 1| | WS 2  | | WS 3    |
+----+----+ +----+----+ +----+----+
     \         |         /
      \        |        /
       \       |       /
     +-----------------------------+
     |     Redis Pub/Sub Broker    |
     | (Channel: `lock_record`)    |
     +-----------------------------+
```

## Components

### 1. Redis Configuration (`RedisConfig.java`)
- Connection pooling with Lettuce client
- Failover mechanisms and timeouts
- Optimized serialization for lock records
- Pub/Sub message listener container

### 2. Lock Record Service (`LockRecordRedisService.java`)
- Core locking functionality
- Pub/Sub operations on `lock_record` channel
- Lock lifecycle management (acquire, release, extend)
- Conflict detection and resolution

### 3. WebSocket Integration (`WebSocketLockIntegrationService.java`)
- Bridges WebSocket events with Redis locks
- Handles client notifications
- Manages server instance identification
- Session tracking and cleanup

### 4. REST API (`LockRecordController.java`)
- HTTP endpoints for lock operations
- Administrative functions
- Status monitoring
- Force release capabilities

## Installation

### Production Setup

1. **Install Redis Server:**
   ```bash
   chmod +x redis-server-setup.sh
   sudo ./redis-server-setup.sh
   ```

2. **Configure Application:**
   Update `application.properties` with Redis settings:
   ```properties
   redis.host=localhost
   redis.port=6379
   redis.password=your_secure_password
   redis.database=0
   ```

3. **Start Services:**
   ```bash
   systemctl start redis
   systemctl enable redis
   ```

### Development Setup

1. **Setup Development Environment:**
   ```bash
   chmod +x redis-dev-setup.sh
   ./redis-dev-setup.sh
   ```

2. **Start Redis:**
   ```bash
   cd redis-dev
   ./start-redis.sh
   ```

3. **Test Functionality:**
   ```bash
   ./test-lock-functionality.sh
   ```

## Configuration

### Redis Properties (`redis.properties`)

| Property | Default | Description |
|----------|---------|-------------|
| `redis.host` | localhost | Redis server hostname |
| `redis.port` | 6379 | Redis server port |
| `redis.password` | (empty) | Redis authentication password |
| `redis.database` | 0 | Redis database number |
| `redis.pool.max-total` | 20 | Maximum connections in pool |
| `redis.pool.max-idle` | 10 | Maximum idle connections |
| `redis.pool.min-idle` | 2 | Minimum idle connections |

### Lock Configuration

| Property | Default | Description |
|----------|---------|-------------|
| `redis.lock.default-ttl-seconds` | 1800 | Default lock TTL (30 minutes) |
| `redis.lock.extend-ttl-seconds` | 900 | Lock extension time (15 minutes) |
| `redis.lock.cleanup-interval-seconds` | 300 | Cleanup interval (5 minutes) |

## API Usage

### REST Endpoints

#### Acquire Lock
```http
POST /api/record-lock/acquire
Content-Type: application/x-www-form-urlencoded

recordId=NC001&userId=john.doe
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Lock acquired successfully",
  "recordId": "NC001",
  "userId": "john.doe",
  "sessionId": "ABC123",
  "serverInstance": "server1:8080"
}
```

**Response (Conflict - 409):**
```json
{
  "success": false,
  "message": "Record is currently being edited by another user",
  "recordId": "NC001",
  "userId": "john.doe",
  "existingLock": {
    "lockedBy": "jane.smith",
    "lockedAt": "2025-07-30T11:00:00",
    "serverInstance": "server2:8080"
  }
}
```

#### Release Lock
```http
POST /api/record-lock/release
Content-Type: application/x-www-form-urlencoded

recordId=NC001&userId=john.doe&saveData=true
```

#### Check Lock Status
```http
GET /api/record-lock/status/NC001
```

### Java Service Usage

```java
@Autowired
private WebSocketLockIntegrationService lockService;

// Acquire lock
LockResult result = lockService.handleRecordAccess("NC001", "user123", "session456");
if (result.isSuccess()) {
    // Proceed with record editing
} else {
    // Show conflict message to user
    showConflictDialog(result.getMessage());
}

// Release lock
boolean released = lockService.handleRecordRelease("NC001", "user123", "session456", true);
```

## WebSocket Integration

### Client-side JavaScript

```javascript
// Connect to WebSocket
const stompClient = Stomp.over(new SockJS('/connect'));

// Subscribe to lock events for specific record
stompClient.subscribe('/topics/lock-events/NC001', function(message) {
    const lockEvent = JSON.parse(message.body);
    if (lockEvent.action === 'ACQUIRE') {
        showLockWarning(`Record locked by ${lockEvent.userId}`);
    } else if (lockEvent.action === 'RELEASE') {
        hideLockWarning();
    }
});

// Subscribe to all lock events
stompClient.subscribe('/topics/lock-events', function(message) {
    const lockEvent = JSON.parse(message.body);
    updateLockIndicators(lockEvent);
});
```

### Lock Event Structure

```json
{
  "recordId": "NC001",
  "userId": "john.doe",
  "action": "ACQUIRE",
  "serverInstance": "server1:8080",
  "timestamp": "2025-07-30T11:00:00"
}
```

## Monitoring and Administration

### Command Line Tools

```bash
# Check Redis status
tipqa-redis-cli status

# View active locks
tipqa-redis-cli locks

# Monitor Redis commands
tipqa-redis-cli monitor

# Open Redis CLI
tipqa-redis-cli cli
```

### Development Monitoring

```bash
# In development environment
cd redis-dev

# Check status
./monitor-redis.sh status

# View locks
./monitor-redis.sh locks

# Test functionality
./test-lock-functionality.sh
```

## Performance Testing

Run comprehensive performance tests:

```bash
chmod +x redis-performance-test.sh
./redis-performance-test.sh
```

### Performance Metrics

The performance test validates:
- **Lock acquisition speed**: Target >1000 ops/sec
- **Pub/Sub throughput**: Target >500 messages/sec
- **Conflict resolution**: Target <25% conflict rate
- **Memory usage**: Monitor growth patterns
- **TTL functionality**: Automatic lock expiration

### Expected Results

| Metric | Good | Acceptable | Needs Attention |
|--------|------|------------|-----------------|
| Lock ops/sec | >5000 | >1000 | <1000 |
| Conflict rate | <10% | <25% | >25% |
| Memory usage | Linear growth | Stable | Exponential growth |
| Response time | <10ms | <50ms | >50ms |

## Troubleshooting

### Common Issues

1. **Redis Connection Failed**
   ```bash
   # Check Redis status
   systemctl status redis
   
   # Check configuration
   redis-cli ping
   ```

2. **High Lock Conflicts**
   - Review application lock duration
   - Consider implementing lock queuing
   - Monitor user behavior patterns

3. **Memory Usage Growing**
   - Check for lock leaks (expired locks not cleaned)
   - Verify TTL settings
   - Monitor key patterns

4. **Pub/Sub Messages Not Received**
   - Verify channel subscription
   - Check Redis logs
   - Test with redis-cli subscribe

### Debug Commands

```bash
# Check active connections
redis-cli client list

# Monitor memory usage
redis-cli info memory

# View slow queries
redis-cli slowlog get 10

# Check pub/sub channels
redis-cli pubsub channels

# View lock patterns
redis-cli --scan --pattern "record_lock:*"
```

## Security Considerations

### Production Security

1. **Authentication:**
   ```
   # In redis.conf
   requirepass your_secure_password_here
   ```

2. **Network Security:**
   - Bind to specific interfaces only
   - Use firewall rules
   - Consider SSL/TLS encryption

3. **Access Control:**
   - Implement Redis ACLs
   - Separate user permissions
   - Monitor access patterns

### Development Security

- Use separate Redis instance for development
- No passwords required for local development
- Isolated from production data

## Backup and Recovery

### Backup Strategy

1. **RDB Snapshots:**
   ```
   # Configure in redis.conf
   save 900 1    # At least 1 key changed in 900 seconds
   save 300 10   # At least 10 keys changed in 300 seconds
   save 60 10000 # At least 10000 keys changed in 60 seconds
   ```

2. **AOF (Append Only File):**
   ```
   # Configure in redis.conf
   appendonly yes
   appendfsync everysec
   ```

3. **Backup Scripts:**
   ```bash
   # Manual backup
   redis-cli bgsave
   
   # Copy RDB file
   cp /var/lib/redis/dump.rdb /backup/redis-$(date +%Y%m%d).rdb
   ```

### Recovery Procedures

1. **From RDB:**
   ```bash
   systemctl stop redis
   cp /backup/redis-20250730.rdb /var/lib/redis/dump.rdb
   systemctl start redis
   ```

2. **From AOF:**
   ```bash
   systemctl stop redis
   cp /backup/appendonly.aof /var/lib/redis/
   systemctl start redis
   ```

## Scaling and High Availability

### Redis Cluster Setup

For high-traffic environments, consider Redis Cluster:

```bash
# Cluster configuration example
cluster-enabled yes
cluster-config-file nodes-6379.conf
cluster-node-timeout 15000
```

### Redis Sentinel

For high availability:

```bash
# Sentinel configuration
sentinel monitor mymaster 127.0.0.1 6379 2
sentinel down-after-milliseconds mymaster 30000
sentinel failover-timeout mymaster 180000
```

## Integration Testing

### Test Scenarios

1. **Basic Lock Flow:**
   - User opens record → Lock acquired
   - User saves record → Lock released
   - Other users get conflict notifications

2. **Conflict Resolution:**
   - User A opens record → Gets lock
   - User B opens same record → Gets conflict
   - User A saves and closes → User B can now edit

3. **Server Failover:**
   - Lock acquired on Server 1
   - Server 1 goes down
   - Lock expires automatically
   - User can continue on Server 2

4. **Session Cleanup:**
   - User closes browser without saving
   - WebSocket disconnects
   - Lock automatically released

### Automated Tests

```bash
# Run all tests
./test-lock-functionality.sh

# Run performance tests
./redis-performance-test.sh

# Run integration tests (requires application running)
curl -X POST "http://localhost:8080/api/record-lock/acquire" \
     -d "recordId=TEST001&userId=testuser"
```

## Support and Maintenance

### Regular Maintenance Tasks

1. **Weekly:**
   - Monitor memory usage trends
   - Check error logs
   - Verify backup procedures

2. **Monthly:**
   - Review performance metrics
   - Update security configurations
   - Test disaster recovery procedures

3. **Quarterly:**
   - Performance tuning review
   - Capacity planning assessment
   - Security audit

### Log Files

- **Redis Server Logs:** `/var/log/redis/redis-server.log`
- **Application Logs:** Check Spring Boot logs for Redis-related entries
- **Performance Logs:** Generated by performance test scripts

### Contact Information

For support with this Redis infrastructure:
- Review this documentation first
- Check troubleshooting section
- Run diagnostic commands
- Contact system administrators with specific error messages and logs

---

*This documentation covers the complete Redis infrastructure for TIP QA lock record synchronization. Keep this document updated as the system evolves.*