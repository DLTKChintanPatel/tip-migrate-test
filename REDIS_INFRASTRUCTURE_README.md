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

## Key Features

### ✅ Multi-Server Synchronization
- **Redis Pub/Sub**: Real-time messaging across all server instances
- **Lock Record Channel**: Dedicated `lock_record` channel for record locking events
- **Fallback Support**: Automatic fallback to database-backed MessageJob system

### ✅ High Availability
- **Connection Pooling**: Optimized Lettuce connection pool with configurable limits
- **Health Monitoring**: Continuous Redis availability monitoring with retry logic
- **Cluster Support**: Redis Cluster compatibility for production deployments
- **Automatic Failover**: Seamless fallback to existing messaging infrastructure

### ✅ Cross-Platform Compatibility
- **Windows/WSL Support**: Easy installation and configuration for Windows development
- **Linux Production**: Optimized for Linux production environments
- **Docker Ready**: Container-friendly configuration

### ✅ Security & Performance
- **SSL/TLS Support**: Encrypted connections for production environments
- **Connection Security**: Password authentication and access controls
- **Performance Tuning**: Optimized for high-throughput messaging
- **Resource Management**: Configurable memory limits and eviction policies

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

# Health Monitoring
redis.health.enabled = true
redis.health.interval = 30000

# Fallback Configuration
redis.fallback.enabled = true
redis.fallback.timeout = 2000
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

### Health Monitoring
- `GET /redis/health` - Redis health status
- `POST /redis/health/check` - Perform manual health check
- `GET /redis/statistics` - Message statistics and performance metrics
- `GET /redis/info` - Redis integration information

### Enhanced Record Locking
- `PUT /enhanced/lockRecord` - Lock record with Redis messaging
- `PUT /enhanced/unLockRecord` - Unlock record with Redis messaging
- `PUT /enhanced/recordLockStatus` - Get lock status
- `PUT /enhanced/updateRecordLockWithNewSession` - Update lock session

## Integration Points

### Existing System Integration
- **WebSocket**: Maintains compatibility with existing STOMP over WebSocket
- **Database**: Preserves MessageJob/ServiceRegistry fallback mechanism
- **Security**: Uses existing menu access control system
- **Logging**: Integrates with Log4j2 logging framework

### Message Flow
1. **Lock/Unlock Request** → RecordLockingService
2. **Service Response** → Redis Pub/Sub publish
3. **Redis Distribution** → All connected server instances
4. **WebSocket Broadcast** → Connected clients
5. **Fallback Handling** → Database MessageJob queue if Redis unavailable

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

### Health Checks
```bash
# Manual health check
curl -X POST http://localhost:8080/redis/health/check

# View statistics
curl -X GET http://localhost:8080/redis/statistics
```

### Redis CLI Commands

```bash
# Connect to Redis
redis-cli -c -p 7000

# Monitor messages
redis-cli monitor

# Check lock_record channel
redis-cli psubscribe lock_record

# Check cluster info
CLUSTER INFO
CLUSTER NODES

# Check memory usage
INFO memory
```

### Log Monitoring
```bash
# View application logs
tail -f logs/tipqa.log | grep Redis

# View Redis server logs (Linux)
tail -f /var/log/redis/redis-server.log

# View Redis server logs (WSL)
wsl tail -f /var/log/redis/redis-server.log
```

## Performance Characteristics

### Benchmarks (Expected)
- **Message Latency**: < 5ms within local network
- **Throughput**: 10,000+ messages/second per server
- **Connection Pool**: 20 active connections per server
- **Memory Usage**: ~256MB Redis memory for typical workload

### Scaling Guidelines
- **Single Server**: 1-100 concurrent users
- **Multi-Server**: 100-10,000 concurrent users
- **Redis Cluster**: 10,000+ concurrent users

## Security Considerations

### Development Environment
- No authentication required
- Bound to localhost only
- Minimal security for ease of development

### Production Environment
- **Password Authentication**: Required for all connections
- **SSL/TLS Encryption**: All data in transit encrypted
- **Network Security**: Firewall rules limiting Redis access
- **Command Restrictions**: Dangerous commands disabled/renamed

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

1. **Redis Connection Failed**
   - Check if Redis service is running: `systemctl status redis`
   - Verify host/port configuration
   - Check firewall settings
   - Verify port availability: `netstat -tlnp | grep 6379`

2. **Messages Not Distributing**
   - Verify Redis Pub/Sub subscription
   - Check Redis logs for errors
   - Confirm multiple servers are connected

3. **Cluster Formation Issues**
   - Ensure all nodes are running
   - Check cluster configuration
   - Verify network connectivity between nodes

4. **Performance Issues**
   - Monitor connection pool utilization
   - Check Redis memory usage: `redis-cli info memory`
   - Review slow query logs
   - Adjust `maxmemory-policy` setting
   - Review data expiration policies

### Log Locations

- Standalone: `/opt/redis/logs/redis.log`
- Cluster: `/opt/redis-cluster/logs/node-*/redis-*.log`

### Fallback Behavior
When Redis is unavailable, the system automatically:
1. Falls back to database-backed MessageJob system
2. Continues WebSocket messaging to local clients
3. Logs Redis unavailability warnings
4. Attempts periodic reconnection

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

## Maintenance

### Regular Tasks
- Monitor Redis memory usage
- Review slow query logs
- Update Redis server (with proper testing)
- Backup Redis data (if persistence enabled)
- Monitor connection pool metrics

### Backup and Recovery
- Redis persistence configured for production
- Automatic snapshots every hour
- AOF (Append Only File) for data durability
- Point-in-time recovery capability

## Future Enhancements

1. **Redis Sentinel** for automatic failover
2. **Redis Streams** for better message ordering
3. **Geo-distributed** Redis setup
4. **Advanced monitoring** with Prometheus/Grafana
5. **Backup automation** with periodic snapshots

## Support and Documentation

### Additional Resources
- [Redis Official Documentation](https://redis.io/documentation)
- [Spring Data Redis Reference](https://docs.spring.io/spring-data/redis/docs/current/reference/html/)
- [Lettuce Reference Guide](https://lettuce.io/core/release/reference/)

### Team Contact
- **Redis Infrastructure**: Agent 1 (Redis Infrastructure Foundation Agent)
- **Integration Support**: Development Team
- **Production Issues**: Operations Team

For issues or questions regarding the Redis infrastructure:

1. Check the troubleshooting section
2. Review Redis logs
3. Test connectivity with `redis-cli ping`
4. Contact the development team

---

**Note**: This implementation provides a robust foundation for distributed record locking in the TIP application. Regular monitoring and maintenance are recommended for optimal performance.
