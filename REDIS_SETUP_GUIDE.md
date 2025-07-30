# Redis Infrastructure Setup Guide

## Overview
This document describes the Redis Pub/Sub infrastructure implemented for distributed lock management in the TIP QA system. The implementation provides real-time synchronization of record lock events across multiple WebSocket servers to prevent concurrent user conflicts.

## Architecture

### Components
1. **RedisConfig** - Redis connection and configuration management
2. **RedisLockMessageBroker** - Pub/Sub message handling and server coordination  
3. **Enhanced PushNotificationService** - Integration with existing WebSocket notifications
4. **RedisHealthController** - Monitoring and health checks

### Message Flow
```
WebSocket Server 1 → Redis Pub/Sub → WebSocket Server 2/3/N
       ↓                                        ↓
   Local Clients                         Remote Clients
```

## Redis Server Setup

### Installation
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install redis-server

# CentOS/RHEL
sudo yum install redis

# Docker
docker run -d --name redis-tipqa -p 6379:6379 redis:7-alpine
```

### Configuration (/etc/redis/redis.conf)
```
# Network
bind 0.0.0.0
port 6379
protected-mode yes
requirepass your_secure_password

# Memory
maxmemory 512mb
maxmemory-policy allkeys-lru

# Persistence for reliability
save 900 1
save 300 10
save 60 10000

# Pub/Sub
client-output-buffer-limit pubsub 32mb 8mb 60
```

### Security Recommendations
1. Set a strong password using `requirepass`
2. Restrict network access with `bind` directive
3. Enable TLS encryption in production
4. Use Redis ACLs for fine-grained permissions

## Application Configuration

### Properties File (redis.properties)
The system uses the included `redis.properties` file for configuration. Key settings:

```properties
# Connection
redis.host=your-redis-server
redis.port=6379
redis.password=your_secure_password
redis.enabled=true

# Connection Pool
redis.pool.max-total=20
redis.pool.max-idle=10
redis.pool.min-idle=2

# Performance
redis.timeout=3000
redis.pool.max-wait-millis=5000
```

### Environment Variables
Production deployments should use environment variables:
- `REDIS_HOST`
- `REDIS_PORT` 
- `REDIS_PASSWORD`
- `REDIS_DATABASE`

## Channel Structure

### Primary Channel: `lock_record`
Handles all record lock/unlock events with message format:
```json
{
  "moduleCode": "NC",
  "lockSN": 12345,
  "businessUnit": "MAIN",
  "lockStatus": {
    "isLocked": true,
    "lockedBy": "user123",
    "lockDate": "2025-07-30T14:30:00Z",
    "sessionId": "ABC123"
  },
  "serverInstanceId": "server-01",
  "timestamp": "2025-07-30T14:30:00Z"
}
```

### Heartbeat Channel: `server_heartbeat`
Maintains server availability with message format:
```json
{
  "serverInstanceId": "server-01",
  "timestamp": "2025-07-30T14:30:00Z",
  "status": "ACTIVE"
}
```

## Integration Points

### Existing WebSocket Integration
The system enhances the existing `PushNotificationService` while maintaining backward compatibility:

```java
// Enhanced method with Redis support
pushNotificationService.publish(moduleCode, lockSN, businessUnit, lockStatus);

// Fallback to existing database queue if Redis unavailable
```

### Record Locking Service Integration
The `RecordLockingController` automatically publishes lock events through Redis when enabled.

## Monitoring and Health Checks

### Health Check Endpoints
- `GET /api/redis/health` - Redis connectivity and status
- `GET /api/redis/metrics` - Performance metrics and statistics  
- `GET /api/redis/test` - Connection validation test

### Health Check Response Example
```json
{
  "status": "UP",
  "ping": "PONG",
  "responseTimeMs": 5,
  "activeServers": 3,
  "lockBrokerHealthy": true,
  "connectionPool": {
    "maxConnections": 20,
    "activeConnections": 3
  }
}
```

### Key Metrics
- **lock_events_published** - Number of lock events sent to Redis
- **lock_events_received** - Number of lock events received from Redis
- **active_servers** - Count of active WebSocket servers
- **response_time** - Average Redis response time

## Performance Optimization

### Connection Pooling
- Configured with optimal pool sizes for high-frequency operations
- Connection validation and cleanup for reliability
- Adaptive pool management based on load

### Message Optimization
- JSON serialization with efficient field mapping
- Channel-specific message routing
- Automatic message deduplication

### Failover Mechanisms
1. **Primary**: Redis Pub/Sub for real-time communication
2. **Fallback**: Database message queue (existing system)
3. **Graceful Degradation**: Local WebSocket notifications only

## Deployment Considerations

### High Availability
- Redis Sentinel for automatic failover
- Redis Cluster for horizontal scaling
- Multiple Redis instances with load balancing

### Load Balancing
The system automatically distributes load across available Redis connections and gracefully handles server failures.

### Monitoring
Implement monitoring for:
- Redis server availability
- Connection pool utilization  
- Message throughput rates
- Lock event processing latency

## Troubleshooting

### Common Issues

**Redis Connection Failures**
- Verify Redis server is running and accessible
- Check firewall rules and network connectivity
- Validate credentials and authentication

**Message Delivery Issues**  
- Monitor Redis logs for subscription errors
- Check channel names match between publishers/subscribers
- Verify JSON serialization compatibility

**Performance Problems**
- Monitor connection pool utilization
- Check Redis memory usage and eviction policies
- Review network latency between servers

### Diagnostic Commands
```bash
# Redis server status
redis-cli info

# Monitor commands in real-time
redis-cli monitor

# Check active connections
redis-cli client list

# Test pub/sub functionality
redis-cli psubscribe lock_record
```

## Security Considerations

### Access Control
- Use Redis AUTH for password authentication
- Implement Redis ACLs for command restrictions
- Network isolation with VPNs or private networks

### Data Protection
- Enable TLS/SSL for encrypted communication
- Regular security updates for Redis server
- Monitor for unusual access patterns

### Audit Trail
All lock events are logged with:
- User identification
- Timestamp information  
- Server instance tracking
- Message payload validation

## Migration and Rollback

### Enabling Redis
The system supports gradual rollout:
1. Set `redis.enabled=false` initially
2. Deploy Redis infrastructure
3. Enable Redis with `redis.enabled=true`
4. Monitor for issues and performance

### Rollback Plan
If issues occur:
1. Set `redis.enabled=false`
2. System automatically falls back to database queue
3. No data loss or functionality impact
4. Investigate and resolve Redis issues offline

This design ensures zero-downtime deployment and safe rollback capabilities.