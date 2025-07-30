# Redis Infrastructure for TIP Application

## Overview

This Redis infrastructure implementation provides a scalable solution for record locking synchronization across multiple WebSocket servers in the TIP application. It addresses the concurrent user editing problem by implementing a distributed pub/sub messaging system using Redis.

## Problem Statement

The TIP application was experiencing issues with multiple users editing the same Non-Conformance (NC) records simultaneously:

- User 1 opens an NC and enters information
- User 2 opens the same NC and makes different changes
- When User 1 saves later, User 2's changes are overwritten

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
     |           |           |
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

## Implementation Components

### 1. Redis Configuration (`RedisConfig.java`)

- **Location**: `code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/config/RedisConfig.java`
- **Features**:
  - Supports both standalone and cluster configurations
  - Connection pooling with configurable parameters
  - Lettuce client with optimized settings
  - JSON serialization for complex objects
  - Message listener container for pub/sub

### 2. Redis Lock Message Service (`RedisLockMessageService.java`)

- **Location**: `code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/RedisLockMessageService.java`
- **Features**:
  - Publishes lock/unlock/refresh messages to Redis pub/sub
  - Maintains local cache of lock states for quick access
  - Integrates with WebSocket messaging for real-time notifications
  - Handles different lock actions: LOCK, UNLOCK, REFRESH

### 3. WebSocket Integration (`RecordLockController.java`)

- **Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/controller/RecordLockController.java`
- **Features**:
  - WebSocket endpoints for lock operations
  - REST API endpoints for lock status queries
  - Integration with existing Spring Security and WebSocket configuration

### 4. Environment-Specific Configurations

- **Development**: `config/environments/dev/redis.properties`
  - Single Redis instance on localhost
  - Conservative connection pool settings
  - Debug mode enabled

- **Staging**: `config/environments/staging/redis.properties`
  - Redis cluster with 3 nodes
  - Moderate connection pool settings
  - Monitoring enabled

- **Production**: `config/environments/prod/redis.properties`
  - Redis cluster with 6 nodes for high availability
  - Optimized connection pool settings
  - SSL/TLS encryption
  - Comprehensive monitoring

## Deployment Scripts

### Standalone Deployment

- **Script**: `scripts/redis-deployment/standalone/deploy-redis-standalone.sh`
- **Use Case**: Development and small-scale deployments
- **Features**:
  - Automatic Redis installation and configuration
  - Systemd service setup
  - Security hardening
  - Firewall configuration

### Cluster Deployment

- **Script**: `scripts/redis-deployment/cluster/deploy-redis-cluster.sh`
- **Use Case**: Production and high-availability deployments
- **Features**:
  - 6-node Redis cluster setup
  - Master-replica configuration
  - Automatic cluster formation
  - Management scripts included

## Configuration Properties

Add these properties to your `system.properties` file:

```properties
# Redis configuration for record locking and pub/sub messaging
redis.host = localhost
redis.port = 6379
redis.password = 
redis.database = 0
redis.timeout = 5000

# Redis clustering configuration
redis.cluster.enabled = false
redis.cluster.nodes = localhost:7001,localhost:7002,localhost:7003

# Redis connection pool configuration
redis.pool.max-active = 50
redis.pool.max-idle = 20
redis.pool.min-idle = 5
redis.pool.max-wait = 5000
```

## Maven Dependencies

The following dependencies have been added to the project:

### Parent POM (`code/server/pom.xml`)
```xml
<!-- Redis dependencies -->
<dependency>
    <groupId>org.springframework.data</groupId>
    <artifactId>spring-data-redis</artifactId>
    <version>3.1.12</version>
</dependency>
<dependency>
    <groupId>io.lettuce</groupId>
    <artifactId>lettuce-core</artifactId>
    <version>6.3.2.RELEASE</version>
</dependency>
<dependency>
    <groupId>org.apache.commons</groupId>
    <artifactId>commons-pool2</artifactId>
    <version>2.12.0</version>
</dependency>
```

### Services Module (`code/server/TipQAServices/pom.xml`)
```xml
<!-- Redis integration for pub/sub messaging -->
<dependency>
    <groupId>org.springframework.integration</groupId>
    <artifactId>spring-integration-redis</artifactId>
    <version>6.1.8</version>
</dependency>
```

## Usage

### Client-Side WebSocket Integration

```javascript
// Connect to WebSocket
const socket = new SockJS('/connect');
const stompClient = Stomp.over(socket);

// Subscribe to lock notifications
stompClient.subscribe('/topics/record-locks', function(message) {
    const lockInfo = JSON.parse(message.body);
    handleLockNotification(lockInfo);
});

// Send lock request
function lockRecord(recordId) {
    stompClient.send('/app/lock-record', {}, JSON.stringify({
        action: 'LOCK',
        recordId: recordId,
        recordType: 'NC'
    }));
}

// Send unlock request
function unlockRecord(recordId) {
    stompClient.send('/app/lock-record', {}, JSON.stringify({
        action: 'UNLOCK',
        recordId: recordId,
        recordType: 'NC'
    }));
}
```

### Server-Side Usage

```java
@Autowired
private RedisLockMessageService lockService;

// Check if record is locked
if (lockService.isRecordLocked(recordId)) {
    String locker = lockService.getRecordLocker(recordId);
    throw new RecordLockedException("Record is locked by: " + locker);
}

// Acquire lock
lockService.publishLockAcquired(recordId, userId, sessionId);

// Release lock
lockService.publishLockReleased(recordId, userId, sessionId);
```

## API Endpoints

### REST Endpoints

- `GET /api/record-locks/{recordId}` - Get lock status for specific record
- `GET /api/record-locks` - Get all current locks

### WebSocket Endpoints

- `/app/lock-record` - Send lock/unlock requests
- `/topics/record-locks` - Subscribe to lock notifications

## Testing

A comprehensive test suite is included:

- **Location**: `code/server/TipQAServices/src/test/java/com/tiptech/tipqaservices/service/RedisLockMessageServiceTest.java`
- **Coverage**:
  - Lock acquisition and release
  - Lock refresh functionality
  - Multiple concurrent locks
  - Redis connectivity

## Deployment Steps

### For Development (Standalone)

1. Run the standalone deployment script:
   ```bash
   sudo ./scripts/redis-deployment/standalone/deploy-redis-standalone.sh
   ```

2. Update your `system.properties` with development settings

3. Start your TIP application

### For Production (Cluster)

1. Run the cluster deployment script on each server:
   ```bash
   sudo ./scripts/redis-deployment/cluster/deploy-redis-cluster.sh
   ```

2. Update your `system.properties` with production cluster settings

3. Configure SSL/TLS certificates (production only)

4. Start your TIP application

## Monitoring and Management

### Cluster Management

```bash
# Check cluster status
redis-cluster-manage status

# Start/stop cluster
redis-cluster-manage start
redis-cluster-manage stop

# Test cluster
redis-cluster-manage test
```

### Redis CLI Commands

```bash
# Connect to Redis
redis-cli -c -p 7000

# Check cluster info
CLUSTER INFO
CLUSTER NODES

# Monitor pub/sub messages
MONITOR

# Check memory usage
INFO memory
```

## Security Considerations

### Production Security Checklist

- [ ] Enable Redis authentication (`requirepass`)
- [ ] Configure SSL/TLS encryption
- [ ] Set up firewall rules
- [ ] Disable dangerous commands
- [ ] Enable Redis logging
- [ ] Set up monitoring and alerting
- [ ] Configure backup procedures
- [ ] Use strong passwords
- [ ] Limit network access

### Network Security

- Redis ports: 6379 (standalone), 7000-7005 + 17000-17005 (cluster)
- Restrict access to application servers only
- Use VPN or private networks for Redis communication

## Troubleshooting

### Common Issues

1. **Connection Refused**
   - Check if Redis is running: `systemctl status redis`
   - Verify port availability: `netstat -tlnp | grep 6379`
   - Check firewall rules

2. **Cluster Formation Issues**
   - Ensure all nodes are running
   - Check cluster configuration
   - Verify network connectivity between nodes

3. **Memory Issues**
   - Monitor Redis memory usage: `redis-cli info memory`
   - Adjust `maxmemory-policy` setting
   - Review data expiration policies

### Log Locations

- Standalone: `/opt/redis/logs/redis.log`
- Cluster: `/opt/redis-cluster/logs/node-*/redis-*.log`

## Performance Considerations

### Connection Pool Tuning

- **Development**: max-active=20, max-idle=10
- **Staging**: max-active=30, max-idle=15  
- **Production**: max-active=100, max-idle=30

### Redis Memory Optimization

- Use appropriate data structures
- Set TTL for temporary data
- Monitor memory fragmentation
- Configure memory policies

## Future Enhancements

1. **Redis Sentinel** for automatic failover
2. **Redis Streams** for better message ordering
3. **Geo-distributed** Redis setup
4. **Advanced monitoring** with Prometheus/Grafana
5. **Backup automation** with periodic snapshots

## Support

For issues or questions regarding the Redis infrastructure:

1. Check the troubleshooting section
2. Review Redis logs
3. Test connectivity with `redis-cli ping`
4. Contact the development team

---

**Note**: This implementation provides a robust foundation for distributed record locking in the TIP application. Regular monitoring and maintenance are recommended for optimal performance.