# TIP WebSocket Load Balancer Implementation

## Overview

This implementation provides a comprehensive WebSocket load balancing solution for the TIP system to handle distributed lock management and prevent data overwrite conflicts when multiple users are editing the same records simultaneously.

## Architecture

The solution implements the proposed architecture from ticket 2224393:

```
+-----------------------------+
|       Client Devices        |
|    (Web, Mobile, etc.)      |
+-------------+---------------+
              |
              v
+-----------------------------+
|        Load Balancer        |
|     (NGINX/HAProxy)         |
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

## Components

### 1. Load Balancer Configurations

#### NGINX Configuration (`load-balancer/websocket-load-balancer.conf`)
- WebSocket-aware load balancing with `ip_hash` for sticky sessions
- Proper WebSocket upgrade handling
- Health check endpoints
- SSL/TLS support for secure WebSocket connections (WSS)
- Extended timeouts for WebSocket connections
- Session affinity through IP-based routing and cookie backup

#### HAProxy Configuration (`load-balancer/haproxy-websocket.cfg`)
- Alternative to NGINX with source IP-based load balancing
- Cookie-based session persistence as backup
- Built-in statistics interface
- Advanced health checking capabilities
- Load balancing with weighted servers

#### Failover Configuration (`failover/websocket-failover.conf`)
- Multi-tier failover with primary and backup servers
- Automatic retry mechanisms
- Custom error pages for maintenance scenarios
- Lua-based health checking for advanced logic
- Real-time failover status monitoring

### 2. Backend Services

#### WebSocket Health Controller (`code/server/WebSocketHealthController.java`)
- Comprehensive health check endpoints for load balancer monitoring
- Detailed system metrics (memory, threads, WebSocket status)
- Readiness and liveness probes for container orchestration
- Server instance identification for debugging

#### Distributed Lock Service (`code/server/DistributedLockService.java`)
- Redis-based distributed locking mechanism
- Pub/Sub integration for cross-server lock synchronization
- Automatic lock expiration and extension
- Thread-safe lock operations with proper error handling
- Lock acquisition, release, and status checking

#### WebSocket Lock Controller (`code/server/WebSocketLockController.java`)
- STOMP-based WebSocket endpoints for lock operations
- Real-time lock status notifications
- User-specific lock response routing
- Record-specific lock subscriptions

#### Redis Configuration (`code/server/RedisWebSocketConfig.java`)
- Redis connection factory with connection pooling
- Pub/Sub message listener container
- JSON serialization for complex lock objects
- Transaction support for atomic operations

### 3. Frontend Services

#### Distributed Lock Service (`code/client/distributed-lock.service.ts`)
- Angular service for client-side lock management
- WebSocket communication with automatic reconnection
- Lock heartbeat mechanism to prevent expiration
- Observable-based lock status monitoring
- Memory leak prevention with proper subscription cleanup

### 4. Health Monitoring

#### Health Check Script (`health-checks/websocket-health-check.sh`)
- Comprehensive server health monitoring
- WebSocket connectivity testing
- Performance monitoring with response time checks
- Continuous monitoring mode
- Alert integration capabilities

### 5. Deployment

#### Docker Compose (`deployment/docker-compose.yml`)
- Complete multi-container setup
- Redis instance for pub/sub messaging
- Multiple WebSocket server instances
- NGINX load balancer with health checks
- Optional monitoring with Prometheus and Grafana
- Proper networking and volume management

## Key Features

### Sticky Sessions
- **IP Hash**: Primary method using client IP for consistent server routing
- **Cookie-based**: Backup method using JSESSIONID for session affinity
- **WebSocket Preservation**: Ensures WebSocket connections stay on the same server

### Distributed Lock Management
- **Redis Pub/Sub**: Cross-server lock synchronization using `lock_record` channel
- **Automatic Expiration**: Prevents orphaned locks with TTL mechanism
- **Lock Extension**: Heartbeat system to maintain active user locks
- **Conflict Resolution**: Prevents multiple users from overwriting each other's changes

### High Availability
- **Failover Mechanisms**: Automatic failover to backup servers
- **Health Monitoring**: Continuous server health assessment
- **Graceful Degradation**: Service continues with reduced capacity during failures
- **Load Distribution**: Weighted load balancing for optimal resource utilization

### Security
- **SSL/TLS Support**: Secure WebSocket connections (WSS)
- **Origin Validation**: Configurable allowed origins for CORS
- **Session Validation**: User authentication integration
- **Rate Limiting**: Protection against abuse (configurable)

## Installation and Configuration

### Prerequisites
- Java 8+ with Spring Boot
- Node.js with Angular
- Redis 6+
- NGINX or HAProxy
- Docker and Docker Compose (for containerized deployment)

### Configuration Steps

1. **Backend Configuration**
   ```properties
   # application.properties
   redis.host=localhost
   redis.port=6379
   server.instance.id=${INSTANCE_ID:server-1}
   distributed.lock.ttl=300
   ```

2. **Load Balancer Setup**
   ```bash
   # For NGINX
   sudo cp load-balancer/websocket-load-balancer.conf /etc/nginx/sites-available/
   sudo ln -s /etc/nginx/sites-available/websocket-load-balancer.conf /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   
   # For HAProxy
   sudo cp load-balancer/haproxy-websocket.cfg /etc/haproxy/haproxy.cfg
   sudo systemctl reload haproxy
   ```

3. **Redis Configuration**
   ```bash
   sudo cp deployment/redis/redis.conf /etc/redis/redis.conf
   sudo systemctl restart redis
   ```

4. **Frontend Integration**
   ```typescript
   // Import and use in Angular components
   import { DistributedLockService } from './distributed-lock.service';
   
   constructor(private lockService: DistributedLockService) {}
   
   // Acquire lock before editing
   this.lockService.acquireLock(recordId, userId).subscribe(result => {
     if (result.success) {
       // Allow editing
     } else {
       // Show conflict message
     }
   });
   ```

5. **Docker Deployment**
   ```bash
   cd deployment
   docker-compose up -d
   
   # With monitoring
   docker-compose --profile monitoring up -d
   ```

## Usage Examples

### Client-Side Lock Management

```typescript
// Acquire lock when user starts editing
await this.lockService.acquireLock('NC-12345', 'user123').toPromise();

// Subscribe to lock status changes
this.lockService.subscribeToRecordLock('NC-12345').subscribe(event => {
  if (event.operation === 'LOCKED' && event.userId !== currentUser) {
    this.showConflictWarning(event.userId);
  }
});

// Release lock when done editing
await this.lockService.releaseLock('NC-12345', 'user123').toPromise();
```

### Server-Side Lock Operations

```java
// Acquire lock
LockResult result = distributedLockService.acquireLock("NC-12345", "user123", sessionId);
if (result.isSuccess()) {
    // Allow save operation
} else {
    // Reject with conflict message
}

// Check lock status
LockResult status = distributedLockService.checkLock("NC-12345");
```

## Monitoring and Troubleshooting

### Health Check Endpoints
- `/health` - Basic health check
- `/health/detailed` - Comprehensive system metrics
- `/health/websocket` - WebSocket-specific health
- `/health/ready` - Readiness probe
- `/health/live` - Liveness probe

### Monitoring Commands
```bash
# Check WebSocket server health
./health-checks/websocket-health-check.sh

# Monitor continuously
./health-checks/websocket-health-check.sh monitor

# Check load balancer status
curl http://localhost/health

# View server metrics (if Prometheus enabled)
curl http://localhost:9090/metrics
```

### Common Issues and Solutions

1. **WebSocket Connection Failures**
   - Check load balancer upstream configuration
   - Verify WebSocket upgrade headers
   - Ensure proper SSL certificate configuration

2. **Lock Synchronization Issues**
   - Verify Redis connectivity
   - Check pub/sub channel configuration
   - Monitor Redis memory usage

3. **Session Affinity Problems**
   - Validate IP hash configuration
   - Check cookie-based backup mechanism
   - Verify client IP forwarding

4. **Performance Issues**
   - Monitor server response times
   - Check Redis performance metrics
   - Analyze load balancer distribution

## Testing

### Load Testing
```bash
# Use Artillery.io or similar tools
npm install -g artillery
artillery quick --count 100 --num 10 http://localhost/TipQAWeb/connect
```

### WebSocket Testing
```javascript
// Browser console testing
const ws = new WebSocket('ws://localhost/TipQAWeb/connect');
ws.onopen = () => console.log('Connected');
ws.send(JSON.stringify({action: 'acquire_lock', recordId: 'test-123'}));
```

## Security Considerations

1. **Authentication**: Integrate with existing TIP authentication system
2. **Authorization**: Implement role-based lock permissions
3. **Rate Limiting**: Prevent lock flooding attacks
4. **Audit Logging**: Track all lock operations for compliance
5. **Encryption**: Use TLS for all WebSocket communications

## Performance Optimization

1. **Connection Pooling**: Configure appropriate Redis connection pools
2. **Message Batching**: Group lock operations where possible
3. **Caching**: Cache lock status for frequently accessed records
4. **Monitoring**: Use APM tools for performance insights

## Maintenance

### Regular Tasks
- Monitor Redis memory usage and clean up expired keys
- Review load balancer logs for errors
- Update SSL certificates before expiration
- Monitor WebSocket connection counts
- Review lock acquisition patterns for optimization

### Backup and Recovery
- Redis data backup for lock state persistence
- Load balancer configuration backups
- SSL certificate management
- Log rotation and archival

## Support and Contact

For issues or questions regarding this WebSocket load balancer implementation:
1. Check the troubleshooting section above
2. Review server logs for error details
3. Contact the TIP development team
4. Reference ticket 2224393 for original requirements