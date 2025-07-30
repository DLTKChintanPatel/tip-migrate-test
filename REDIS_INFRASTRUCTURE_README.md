# Redis Infrastructure for Distributed Lock Synchronization

## Overview

This Redis infrastructure provides distributed lock synchronization across multiple WebSocket servers to prevent concurrent modification conflicts in the TIP QA system. The solution ensures that when multiple users access the same record (NC - Non-Conformance), they receive real-time notifications about lock status and conflicts.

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

## Core Components

### 1. Message Models

**LockRecordEvent** (`com.tiptech.tipqaservices.redis.model.LockRecordEvent`)
- Represents lock/unlock/heartbeat events
- Event types: `LOCK_ACQUIRED`, `LOCK_RELEASED`, `LOCK_CONFLICT`, `LOCK_HEARTBEAT`
- Contains record ID, user ID, session ID, server instance, timestamp, and version info

**LockConflictEvent** (`com.tiptech.tipqaservices.redis.model.LockConflictEvent`)
- Represents lock conflict scenarios
- Conflict types: `ATTEMPT_ON_LOCKED_RECORD`, `STALE_VERSION_DETECTED`, `SESSION_TIMEOUT_OVERRIDE`, `CONCURRENT_MODIFICATION`
- Contains detailed conflict information for resolution

### 2. Redis Configuration

**RedisConfig** (`com.tiptech.tipqaservices.redis.config.RedisConfig`)
- Supports both standalone and cluster configurations
- Connection pooling with configurable pool settings
- Automatic failover and retry mechanisms
- JSON serialization with Jackson for complex objects
- Exponential backoff for connection timeouts

**Key Features:**
- Connection pooling (max: 20, idle: 10, min-idle: 2)
- Cluster topology refresh (30-minute intervals)
- Command timeout: 5 seconds, Socket timeout: 3 seconds
- Auto-reconnection enabled

### 3. Lock Event Service

**RedisLockEventService** (`com.tiptech.tipqaservices.redis.service.RedisLockEventService`)
- Central service for publishing and subscribing to lock events
- Automatic heartbeat mechanism (30-second intervals)
- Event listener registration for custom handling
- Retry logic with exponential backoff

**Channels:**
- `lock_record` - Primary lock/unlock events
- `lock_conflict` - Conflict notifications
- `lock_heartbeat` - Keep-alive signals

### 4. WebSocket Integration

**WebSocketLockIntegrationService** (`com.tiptech.tipqaservices.redis.service.WebSocketLockIntegrationService`)
- Bridges Redis events to WebSocket clients
- Real-time notifications to affected users
- Direct user messaging for conflict resolution
- Session and user tracking

**WebSocket Topics:**
- `/topic/lock/{recordId}` - Record-specific lock events
- `/topic/conflict/{recordId}` - Conflict notifications
- `/user/topic/lock/warning` - Direct user warnings

### 5. Health Monitoring

**RedisHealthService** (`com.tiptech.tipqaservices.redis.service.RedisHealthService`)
- Comprehensive health checks (connection, pub/sub, cache operations)
- Metrics collection and storage
- Connection pool monitoring
- Status reporting: UP, DOWN, DEGRADED

**Health Endpoints:**
- `GET /api/redis/health` - Full health status
- `GET /api/redis/health/simple` - Simplified status
- `GET /api/redis/connection/test` - Connection test
- `GET /api/redis/locks/active` - Active locks count

## Configuration

### Environment Variables

```properties
# Basic Connection
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your-password
REDIS_DATABASE=0

# Cluster Configuration
REDIS_CLUSTER_ENABLED=true
REDIS_CLUSTER_NODES=redis1:6379,redis2:6379,redis3:6379

# Connection Pool
REDIS_POOL_MAX_TOTAL=20
REDIS_POOL_MAX_IDLE=10
REDIS_POOL_MIN_IDLE=2

# Timeouts (milliseconds)
REDIS_TIMEOUT_COMMAND=5000
REDIS_TIMEOUT_SOCKET=3000

# Server Instance
REDIS_SERVER_INSTANCE_ID=ws-server-1
REDIS_LOCK_HEARTBEAT_INTERVAL=30
```

### Spring Properties

Add to `application.properties`:

```properties
# Load Redis configuration
spring.config.import=classpath:redis.properties

# Enable retry
spring.retry.enabled=true
```

## Usage Examples

### 1. Publishing Lock Events

```java
@Autowired
private WebSocketLockIntegrationService lockService;

// Notify lock acquisition
lockService.notifyLockAcquisition("NC-12345", "user123", "session456", "NC", 1L);

// Notify lock release
lockService.notifyLockRelease("NC-12345", "user123", "session456", "NC", 2L);

// Notify conflict
lockService.notifyLockConflict(
    "NC-12345", "user789", "session999",
    "user123", "session456", 
    LockConflictEvent.ConflictType.ATTEMPT_ON_LOCKED_RECORD,
    "NC", 1L, 2L, "Record is locked by another user"
);
```

### 2. Listening to Events

```java
@Autowired
private RedisLockEventService lockEventService;

@PostConstruct
public void setupListeners() {
    lockEventService.addLockEventListener(event -> {
        System.out.println("Lock event: " + event.getEventType() + 
                          " for record: " + event.getRecordId());
    });
    
    lockEventService.addConflictEventListener(event -> {
        System.out.println("Conflict: " + event.getConflictType() + 
                          " for record: " + event.getRecordId());
    });
}
```

### 3. Health Monitoring

```java
@Autowired
private RedisHealthService healthService;

public void checkRedisHealth() {
    RedisHealthService.RedisHealthStatus status = healthService.getHealthStatus();
    
    if (status.getOverallStatus() == RedisHealthService.HealthStatus.UP) {
        System.out.println("Redis is healthy with " + status.getActiveLocks() + " active locks");
    } else {
        System.err.println("Redis issues detected: " + status.getErrorMessage());
    }
}
```

## Deployment

### 1. Standalone Redis

```bash
# Docker deployment
docker run -d --name redis \
  -p 6379:6379 \
  -v redis_data:/data \
  redis:7-alpine redis-server --appendonly yes

# Set environment variables
export REDIS_HOST=localhost
export REDIS_PORT=6379
export REDIS_CLUSTER_ENABLED=false
```

### 2. Redis Cluster

```bash
# Deploy 3-node cluster
docker-compose up -d redis-cluster

# Set environment variables
export REDIS_CLUSTER_ENABLED=true
export REDIS_CLUSTER_NODES=redis1:6379,redis2:6379,redis3:6379
```

### 3. Production Considerations

- Enable Redis persistence (AOF + RDB)
- Configure Redis memory policies
- Set up monitoring (Redis Sentinel or cluster monitoring)
- Implement backup strategies
- Use Redis AUTH in production
- Configure firewall rules
- Monitor connection pool metrics

## Monitoring and Troubleshooting

### Key Metrics to Monitor

1. **Connection Pool Usage**
   - Active connections
   - Pool exhaustion events
   - Connection creation/destruction rates

2. **Pub/Sub Performance**
   - Message publish rates
   - Subscriber counts
   - Message processing latency

3. **Lock Management**
   - Active lock counts
   - Lock acquisition/release rates
   - Conflict event frequency

4. **Health Status**
   - Overall system health
   - Component-specific status
   - Error rates and patterns

### Common Issues

1. **Connection Pool Exhaustion**
   - Increase `max-total` pool size
   - Check for connection leaks
   - Monitor connection lifecycle

2. **Pub/Sub Message Loss**
   - Verify subscriber connections
   - Check message serialization
   - Monitor Redis memory usage

3. **Lock Conflicts**
   - Review lock timeout settings
   - Implement proper conflict resolution
   - Monitor concurrent user patterns

4. **Performance Degradation**
   - Check Redis memory usage
   - Monitor network latency
   - Review connection pool settings

## Security Considerations

1. **Authentication**
   - Use Redis AUTH in production
   - Rotate passwords regularly
   - Implement least-privilege access

2. **Network Security**
   - Use TLS for Redis connections
   - Implement network segmentation
   - Configure firewall rules

3. **Data Protection**
   - Encrypt sensitive data before storing
   - Implement data retention policies
   - Monitor data access patterns

## Testing

Run the test suite:

```bash
mvn test -Dtest=*Redis*Test
```

Key test classes:
- `RedisLockEventServiceTest` - Core event functionality
- `RedisHealthServiceTest` - Health monitoring
- Integration tests for end-to-end scenarios

## Future Enhancements

1. **Distributed Locking**
   - Implement Redlock algorithm
   - Add lock expiration handling
   - Support hierarchical locking

2. **Advanced Monitoring**
   - Grafana dashboards
   - Prometheus metrics export
   - Real-time alerting

3. **Performance Optimization**
   - Connection multiplexing
   - Message batching
   - Adaptive timeouts

4. **High Availability**
   - Multi-region replication
   - Automatic failover
   - Split-brain protection