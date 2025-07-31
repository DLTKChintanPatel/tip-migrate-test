# Redis Infrastructure Setup Guide for TIP Lock Synchronization

## Overview

This guide provides comprehensive instructions for setting up and configuring Redis infrastructure to solve the concurrent user editing problem in the TIP (Technology, Innovation, and Production) system. The Redis-based solution prevents data overwrites when multiple users are viewing and updating the same Non-Conformance (NC) records simultaneously.

## Problem Statement

The TIP system experiences data loss when:
- Multiple users open the same NC record simultaneously
- User 1 enters data and saves to advance the record to the next phase
- User 2 enters different data in the same record
- User 1 exits and saves again, overwriting User 2's changes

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
|WS Server1| | WS 2  | | WS 3    |
+----+----+ +----+----+ +----+----+
     \         |         /
      \        |        /
       \       |       /
     +-----------------------------+
     |     Redis Pub/Sub Broker    |
     | (Channel: `lock_record`)    |
     +-----------------------------+
```

## Components Implemented

### 1. Core Services

#### LockSynchronizationService
- **Location**: `com.tiptech.tipqaservices.redis.service.LockSynchronizationService`
- **Purpose**: Manages distributed locks using Redis
- **Key Features**:
  - Atomic lock acquisition using Lua scripts
  - Lock refresh to extend TTL
  - Force release for administrative operations
  - Comprehensive lock information tracking

#### RedisHealthMonitorService  
- **Location**: `com.tiptech.tipqaservices.redis.service.RedisHealthMonitorService`
- **Purpose**: Monitors Redis health and performs maintenance
- **Key Features**:
  - Periodic health checks every 30 seconds
  - Lock cleanup every 5 minutes
  - Server heartbeat publishing
  - Connection pool monitoring

### 2. Pub/Sub Components

#### LockEventPublisher
- **Location**: `com.tiptech.tipqaservices.redis.pubsub.LockEventPublisher`
- **Purpose**: Publishes lock events to Redis channels
- **Events Published**:
  - LOCK_ACQUIRED
  - LOCK_RELEASED
  - LOCK_REFRESHED
  - SESSION_ENDED
  - SERVER_HEALTH

#### LockEventSubscriber
- **Location**: `com.tiptech.tipqaservices.redis.pubsub.LockEventSubscriber`
- **Purpose**: Subscribes to lock events from Redis channels
- **Key Features**:
  - Event handler registration system
  - Server instance tracking
  - Automatic event routing

### 3. Configuration Classes

#### RedisConfig
- **Location**: `com.tiptech.tipqaservices.redis.config.RedisConfig`
- **Purpose**: Main Redis connection configuration
- **Supports**:
  - Standalone Redis
  - Redis Cluster
  - Redis Sentinel
  - Connection pooling
  - SSL/TLS encryption

#### RedisPubSubConfig
- **Location**: `com.tiptech.tipqaservices.redis.config.RedisPubSubConfig`
- **Purpose**: Pub/Sub messaging configuration
- **Features**:
  - Message listener container
  - Channel topic management
  - Server instance ID generation

## Deployment Options

### Option 1: Standalone Redis (Development/Small Scale)

**Use Case**: Development environments, small deployments
**Configuration**: Single Redis instance with persistence

**Setup Steps**:
1. Copy `redis-standalone.conf` to Redis server
2. Update `application-redis.properties`:
   ```properties
   redis.mode=standalone
   redis.host=localhost
   redis.port=6379
   redis.password=tipqa_redis_2024
   ```
3. Start Redis: `redis-server redis-standalone.conf`

### Option 2: Redis Sentinel (High Availability)

**Use Case**: Production environments requiring automatic failover
**Configuration**: 1 Master + 2 Replicas + 3 Sentinels

**Setup Steps**:
1. Run the setup script: `bash setup-redis-sentinel.sh`
2. Update `application-redis.properties`:
   ```properties
   redis.mode=sentinel
   redis.sentinel.master=tipqa-master
   redis.sentinel.nodes=localhost:26379,localhost:26380,localhost:26381
   redis.password=tipqa_redis_2024
   redis.sentinel.password=tipqa_sentinel_2024
   ```

**Architecture**:
- Master: localhost:6379
- Replica 1: localhost:6380
- Replica 2: localhost:6381
- Sentinels: localhost:26379, 26380, 26381

### Option 3: Redis Cluster (High Scalability)

**Use Case**: Large-scale deployments requiring horizontal scaling
**Configuration**: 6 nodes (3 masters + 3 replicas)

**Setup Steps**:
1. Run the setup script: `bash setup-redis-cluster.sh`
2. Update `application-redis.properties`:
   ```properties
   redis.mode=cluster
   redis.cluster.nodes=localhost:7000,localhost:7001,localhost:7002,localhost:7003,localhost:7004,localhost:7005
   redis.password=tipqa_redis_cluster_2024
   ```

**Architecture**:
- Master nodes: 7000, 7001, 7002
- Replica nodes: 7003, 7004, 7005

## Security Configuration

### Authentication
- **Redis Password**: Configured in `requirepass` directive
- **Sentinel Password**: Separate authentication for Sentinel instances
- **ACL Support**: Ready for Redis 6.0+ Access Control Lists

### Network Security
- **Bind Address**: Restricted to specific network interfaces
- **Protected Mode**: Enabled by default
- **TLS/SSL**: Configuration templates provided for encrypted connections

### Access Control
```properties
# Basic authentication
redis.auth.enabled=true
redis.auth.password=tipqa_redis_2024

# Network restrictions
redis.network.bind-address=127.0.0.1
redis.network.protected-mode=true

# SSL/TLS (when needed)
redis.ssl.enabled=true
redis.ssl.keystore.path=/path/to/keystore.jks
redis.ssl.keystore.password=keystorepass
```

## Performance Optimization

### Memory Management
- **Max Memory**: Configured per deployment size
- **Eviction Policy**: `allkeys-lru` for optimal lock management
- **Lazy Freeing**: Enabled for better performance

### Connection Pooling
- **Max Connections**: 20 (configurable)
- **Max Idle**: 10 connections
- **Min Idle**: 2 connections
- **Connection Validation**: Enabled

### Persistence Strategy
- **RDB Snapshots**: Periodic saves for data safety
- **AOF**: Append-only file for durability
- **Hybrid**: RDB + AOF for optimal recovery

## Monitoring and Alerting

### Health Checks
- **Redis Connectivity**: Every 30 seconds
- **Lock Cleanup**: Every 5 minutes
- **Server Heartbeat**: Every 60 seconds
- **Connection Pool**: Every 2 minutes

### Metrics Tracked
- Connection pool utilization
- Lock acquisition/release rates
- Failed health checks
- Memory usage
- Slow query logs

### Log Files
- **Redis Logs**: `/var/log/redis/redis-*.log`
- **Application Logs**: Integration with Log4j2
- **Slow Query Logs**: Queries > 10ms
- **Latency Monitoring**: Threshold-based alerts

## Backup and Recovery

### Automated Backups
- **Schedule**: Daily at 2 AM (configurable)
- **Retention**: 30 days (configurable)
- **Location**: `/backup/redis/YYYYMMDD_HHMMSS/`

### Backup Scripts
- **Cluster**: `backup-cluster.sh`
- **Sentinel**: `backup-sentinel.sh`
- **Manual**: `redis-cli --rdb backup.rdb`

### Recovery Procedures
1. Stop Redis instances
2. Replace data files with backup
3. Start Redis instances
4. Verify cluster/replication status

## Lock Synchronization Usage

### Basic Lock Operations

```java
@Autowired
private LockSynchronizationService lockService;

// Acquire lock
LockResult result = lockService.acquireLock("NC001", "user123", "session456", "server001");
if (result.isSuccess()) {
    // User can edit the record
    // Refresh lock periodically
    lockService.refreshLock("NC001", "user123", "session456", "server001");
    
    // Release when done
    lockService.releaseLock("NC001", "user123", "session456", "server001");
} else {
    // Notify user that record is locked
    LockInfo currentHolder = result.getLockInfo();
    // Show message: "Record is being edited by user: " + currentHolder.getUserId()
}
```

### Event Handling

```java
@Component
public class WebSocketLockHandler extends DefaultLockEventHandler {
    
    @Override
    public void onLockAcquired(String recordId, String userId, String sessionId, String serverInstance) {
        // Notify WebSocket clients that record is now locked
        webSocketService.notifyRecordLocked(recordId, userId);
    }
    
    @Override
    public void onLockReleased(String recordId, String userId, String sessionId, String serverInstance) {
        // Notify WebSocket clients that record is now available
        webSocketService.notifyRecordUnlocked(recordId);
    }
}
```

## Configuration Properties Reference

### Connection Settings
```properties
redis.mode=standalone|sentinel|cluster
redis.host=localhost
redis.port=6379
redis.password=tipqa_redis_2024
redis.timeout=3000
```

### Pool Settings
```properties
redis.pool.max-total=20
redis.pool.max-idle=10
redis.pool.min-idle=2
redis.pool.max-wait-millis=5000
```

### Pub/Sub Settings
```properties
redis.pubsub.lock.channel=lock_record
server.instance.id=server-001
redis.pubsub.retry.attempts=3
```

### Health Check Settings
```properties
redis.health.check.interval=30000
redis.lock.cleanup.interval=300000
redis.heartbeat.interval=60000
```

## Troubleshooting

### Common Issues

#### Connection Failures
- **Symptom**: `Connection refused` errors
- **Solution**: Check Redis service status, firewall rules, network connectivity

#### Lock Cleanup Issues
- **Symptom**: Stale locks preventing access
- **Solution**: Run manual cleanup or restart Redis health monitor

#### Memory Issues
- **Symptom**: `OOM` errors or slow performance
- **Solution**: Adjust `maxmemory` setting or enable eviction policy

#### Cluster Split-brain
- **Symptom**: Multiple masters in cluster
- **Solution**: Check network connectivity, restart affected nodes

### Diagnostic Commands

```bash
# Check Redis status
redis-cli -p 6379 -a password ping

# Monitor Redis operations
redis-cli -p 6379 -a password monitor

# Check cluster status
redis-cli -c -p 7000 -a password cluster info

# View active locks
redis-cli -p 6379 -a password keys "lock:record:*"

# Check Sentinel status
redis-cli -p 26379 -a sentinel_password sentinel masters
```

### Log Analysis

```bash
# Redis logs
tail -f /var/log/redis/redis-server.log

# Application logs (lock events)
grep "Lock" /var/log/tipqa/application.log

# Slow queries
redis-cli -p 6379 -a password slowlog get 10
```

## Testing

### Unit Tests
- **Location**: `src/test/java/com/tiptech/tipqaservices/redis/`
- **Coverage**: Lock operations, event publishing, health monitoring
- **Framework**: JUnit 5 + Mockito

### Integration Tests
- **Setup**: Embedded Redis or test containers
- **Scenarios**: Concurrent access, failover, pub/sub messaging
- **Performance**: Load testing with multiple clients

### Manual Testing

```bash
# Start test Redis instance
redis-server --port 6380 --requirepass testpass

# Test lock acquisition
curl -X POST http://localhost:8080/api/locks/acquire \
  -H "Content-Type: application/json" \
  -d '{"recordId":"NC001","userId":"testuser","sessionId":"testsession"}'

# Test lock release
curl -X POST http://localhost:8080/api/locks/release \
  -H "Content-Type: application/json" \
  -d '{"recordId":"NC001","userId":"testuser","sessionId":"testsession"}'
```

## Maintenance

### Regular Tasks
- **Daily**: Check backup completion
- **Weekly**: Review slow query logs
- **Monthly**: Analyze memory usage trends
- **Quarterly**: Performance tuning review

### Scaling Considerations
- **Vertical**: Increase memory/CPU for existing nodes
- **Horizontal**: Add more cluster nodes or read replicas
- **Geographic**: Multi-region cluster setup for global deployments

### Version Upgrades
1. Test new Redis version in staging
2. Backup all data
3. Upgrade replica nodes first
4. Perform failover to upgraded replica
5. Upgrade former master

## Support and Maintenance

### Monitoring Tools
- **Redis Insight**: GUI for Redis management
- **Grafana**: Metrics visualization
- **Prometheus**: Metrics collection
- **Custom Dashboards**: Application-specific metrics

### Performance Tuning
- Monitor key metrics: latency, memory usage, connection count
- Adjust pool sizes based on load patterns
- Optimize Lua scripts for lock operations
- Configure appropriate eviction policies

### Disaster Recovery
- **RTO**: Recovery Time Objective < 5 minutes
- **RPO**: Recovery Point Objective < 1 minute
- **Procedures**: Documented failover steps
- **Testing**: Monthly DR drills

This Redis infrastructure provides a robust, scalable, and secure solution for preventing concurrent editing conflicts in the TIP system. The modular design allows for easy deployment across different environments while maintaining high availability and performance.