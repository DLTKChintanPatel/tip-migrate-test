# WebSocket STOMP Messaging Foundation Implementation

## Executive Summary

This implementation establishes a comprehensive WebSocket/STOMP messaging foundation to resolve multi-user record locking issues in TIP. The solution implements Redis Pub/Sub for cross-server synchronization while maintaining backward compatibility with the existing database-based approach.

## Problem Statement

The original issue: Multiple users viewing and updating the same NC simultaneously results in data overwrites. User 1's save would completely wipe out User 2's updates due to lack of real-time synchronization across WebSocket servers.

## Architecture Overview

```
+-----------------------------+
|       Client Devices        |
|    (Web, Mobile, etc.)      |
+-------------+---------------+
              |
              v
+-----------------------------+
|        Load Balancer        |
|     (MOD_PROXY_WSTUNNEL)    |
+-------------+---------------+
     |           |            |
+----+----+ +----+----+ +----+----+
|WS Server1| |WS Server2| |WS Server3|
+----+----+ +----+----+ +----+----+
     \         |         /
      \        |        /
       \       |       /
     +-----------------------------+
     |     Redis Pub/Sub Broker    |
     | (Channel: `lock_record`)    |
     +-----------------------------+
```

## Key Components Implemented

### 1. Enhanced WebSocket Configuration (`WebSocketConfig.java`)

**Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/config/WebSocketConfig.java`

**Key Features**:
- Cross-origin support for load balancer configurations
- Session-aware WebSocket connections  
- SockJS fallback for older browsers and proxy configurations
- Optimized for MOD_PROXY_WSTUNNEL compatibility
- Heartbeat configuration for connection persistence

**Configuration Options**:
```properties
websocket.allowed.origins=*
websocket.heartbeat.client=25000
websocket.heartbeat.server=25000
websocket.sockjs.enabled=true
```

### 2. Redis Configuration (`RedisConfig.java`)

**Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/config/RedisConfig.java`

**Key Features**:
- Redis connection factory with failover support
- JSON serialization for complex objects
- Message listener container for Pub/Sub
- Health checking and error handling

**Configuration Options**:
```properties
redis.host=localhost
redis.port=6379
redis.enabled=true
redis.database=0
```

### 3. Redis Message Broker Service (`RedisMessageBrokerService.java`)

**Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/service/RedisMessageBrokerService.java`

**Key Features**:
- Cross-server WebSocket message synchronization
- Message deduplication to prevent loops
- Health monitoring and automatic reconnection
- Configurable message TTL and cleanup

**Core Functionality**:
- Publishes lock/unlock events to Redis `lock_record` channel
- Receives events from other servers and forwards to local WebSocket clients
- Implements exponential backoff for connection failures
- Provides health status monitoring

### 4. Enhanced Push Notification Service (`PushNotificationService.java`)

**Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/service/PushNotificationService.java`

**Enhancements**:
- Integrated Redis Pub/Sub with fallback to database
- New `publishLockEvent()` method for optimized lock synchronization
- Health monitoring and status reporting
- Automatic failover between Redis and database

### 5. Enhanced Client-Side Notification Service (`notification.service.ts`)

**Location**: `code/client/src/sm_client/app/common/notification/notification.service.ts`

**Key Improvements**:
- Enhanced connection persistence and reconnection logic
- Exponential backoff with jitter for reconnection attempts
- Connection health monitoring with heartbeat detection
- Support for SockJS fallback
- Comprehensive cleanup and memory leak prevention

**Features**:
- Unique connection ID tracking
- Connection status events for UI feedback
- Force reconnection capability
- Enhanced error handling and logging

### 6. WebSocket Health Monitoring (`WebSocketHealthController.java`)

**Location**: `code/server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/controller/WebSocketHealthController.java`

**Endpoints**:
- `/api/websocket/health` - Overall health status
- `/api/websocket/diagnostics` - Detailed diagnostic information
- `/api/websocket/test-message` - Test message publishing
- `/api/websocket/migration-analysis` - MOD_JK migration analysis

### 7. Configuration Files

**Redis Properties**: `code/server/TipQAWeb/src/main/resources/redis.properties`
- Complete Redis configuration options
- WebSocket settings for load balancer compatibility
- Logging configuration for debugging

**POM Dependencies**: Enhanced `pom.xml` with Redis support:
```xml
<dependency>
    <groupId>org.springframework.data</groupId>
    <artifactId>spring-data-redis</artifactId>
    <version>3.1.5</version>
</dependency>
<dependency>
    <groupId>redis.clients</groupId>
    <artifactId>jedis</artifactId>
    <version>5.0.2</version>
</dependency>
```

## MOD_JK to MOD_PROXY_WSTUNNEL Migration Analysis

### MOD_JK Limitations
- **AJP Protocol**: Does not support WebSocket upgrade headers
- **HTTP Upgrade**: Strips or blocks WebSocket upgrade headers
- **Bidirectional Communication**: AJP lacks persistent bidirectional support
- **Result**: WebSocket connections fail or silently drop

### MOD_PROXY_WSTUNNEL Benefits
- **Native WebSocket Support**: Full WebSocket protocol compatibility
- **Upgrade Headers**: Properly handles HTTP upgrade headers
- **Persistent Connections**: Maintains TCP connections for WebSockets
- **Load Balancing**: Supports sticky sessions for multi-server deployments

### Required Apache Configuration
```apache
# Enable mod_proxy_wstunnel
LoadModule proxy_wstunnel_module modules/mod_proxy_wstunnel.so

# WebSocket proxy configuration
ProxyPreserveHost On
ProxyPass /TipQAWeb/connect ws://backend1:8080/TipQAWeb/connect
ProxyPassReverse /TipQAWeb/connect ws://backend1:8080/TipQAWeb/connect

# For load balancing with sticky sessions
ProxyPass /TipQAWeb/connect balancer://websocket-cluster/TipQAWeb/connect
<Proxy balancer://websocket-cluster>
    BalancerMember ws://server1:8080 route=1
    BalancerMember ws://server2:8080 route=2
    ProxySet hcmethod=GET
    ProxySet hcuri=/TipQAWeb/api/websocket/health
</Proxy>
```

## Deployment Guide

### 1. Single Server Deployment
- Redis is optional but recommended for future scalability
- Configure `redis.enabled=false` to use database fallback
- All WebSocket connections handled by single server

### 2. Multi-Server Deployment
- Redis is required for cross-server synchronization
- Configure Redis connection in `redis.properties`
- Update Apache configuration to use MOD_PROXY_WSTUNNEL
- Enable sticky sessions for optimal performance

### 3. Health Monitoring
- Use `/api/websocket/health` endpoint for load balancer health checks
- Monitor Redis connectivity and WebSocket broker status
- Set up alerts for connection failures and high reconnection rates

## Testing and Validation

### Functional Testing
1. **Single User Lock**: Verify lock acquisition and release
2. **Multi-User Scenario**: Test concurrent access with lock conflicts
3. **Cross-Server Sync**: Verify lock events propagate across servers
4. **Connection Recovery**: Test WebSocket reconnection after failures
5. **Redis Failover**: Verify fallback to database when Redis unavailable

### Load Testing
- Test with multiple concurrent WebSocket connections
- Verify Redis performance under high message volume
- Monitor memory usage and connection pooling
- Test load balancer distribution and sticky sessions

### Browser Compatibility
- Test native WebSocket support in modern browsers
- Verify SockJS fallback in older browsers
- Test cross-origin requests in proxy configurations

## Monitoring and Troubleshooting

### Key Metrics to Monitor
- WebSocket connection count and duration
- Redis message publish/subscribe rates
- Connection failure and reconnection rates
- Memory usage for message deduplication cache
- Load balancer health check success rates

### Common Issues and Solutions

1. **WebSocket Connection Failures**
   - Check MOD_PROXY_WSTUNNEL configuration
   - Verify allowed origins settings
   - Check firewall and proxy settings

2. **Redis Connection Issues**
   - Verify Redis server availability
   - Check network connectivity
   - Review Redis authentication settings
   - Monitor Redis memory usage

3. **Message Delivery Issues**
   - Check Redis Pub/Sub channel subscriptions
   - Verify message deduplication logic
   - Review client-side reconnection handling

4. **Performance Issues**
   - Monitor Redis connection pool usage
   - Check WebSocket heartbeat configuration
   - Review message TTL and cleanup intervals

### Debugging Tools
- WebSocket Health Controller endpoints
- Redis CLI for message monitoring
- Browser developer tools for WebSocket inspection
- Application logs with enhanced logging levels

## Security Considerations

### Authentication and Authorization
- WebSocket connections inherit HTTP session authentication
- Redis connections should use authentication in production
- Cross-origin requests properly validated

### Network Security
- Use WSS (WebSocket Secure) for encrypted connections
- Configure Redis AUTH and network security groups
- Implement rate limiting for WebSocket connections

### Data Protection
- Lock events contain minimal sensitive data
- Message deduplication prevents replay attacks
- Redis data has configurable TTL for automatic cleanup

## Performance Optimization

### Redis Configuration
```properties
# Connection pooling
redis.pool.max-total=50
redis.pool.max-idle=10
redis.pool.min-idle=2

# Message optimization
redis.message.ttl=300
message.deduplication.window=300
```

### WebSocket Configuration
```properties
# Heartbeat optimization
websocket.heartbeat.client=25000
websocket.heartbeat.server=25000

# Connection timeouts
websocket.connection.timeout=30000
websocket.idle.timeout=300000
```

## Future Enhancements

### Planned Improvements
1. **Message Encryption**: Encrypt Redis messages for enhanced security
2. **Clustering Support**: Add support for Redis Cluster deployments
3. **Metrics Collection**: Integrate with monitoring systems (Prometheus/Grafana)
4. **Dynamic Configuration**: Support runtime configuration changes
5. **Advanced Routing**: Topic-based message routing for different modules

### Scalability Considerations
- Redis Sentinel for high availability
- Redis Cluster for horizontal scaling
- Connection pooling optimization
- Message batching for high throughput scenarios

## Conclusion

This WebSocket STOMP messaging foundation provides a robust solution for multi-user record locking issues while establishing a scalable architecture for future real-time features. The implementation includes comprehensive error handling, health monitoring, and backward compatibility to ensure smooth deployment in production environments.

The Redis-based cross-server synchronization eliminates data overwrites while the enhanced client-side reconnection logic ensures reliable WebSocket connections even in challenging network conditions. The MOD_PROXY_WSTUNNEL compatibility ensures proper load balancer support for multi-server deployments.