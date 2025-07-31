# WebSocket Infrastructure for Record Locking

## Overview

This implementation provides a comprehensive WebSocket infrastructure to solve the record locking issue where multiple users can overwrite each other's changes when working on the same Non-Conformance (NC) records simultaneously.

## Problem Statement

The original issue occurs when:
1. User 1 opens an NC and enters Identification info, saves to advance it to Discrepancy
2. User 1 reopens the NC and has it open
3. User 2 opens the NC to the Discrepancy phase and enters Discrepancy info, then saves
4. User 1 exits and saves, completely overwriting User 2's changes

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

## Implementation Components

### 1. Server-Side Components

#### WebSocket Configuration (`WebSocketConfig.java`)
- Enhanced Spring WebSocket configuration with SockJS support
- Heartbeat mechanism (25-second intervals)
- Connection management with automatic cleanup
- Message broker configuration for topics and queues

#### Redis Integration (`RedisConfig.java`, `RedisLockNotificationService.java`)
- Redis pub/sub for cross-server synchronization
- Message deduplication to prevent duplicate notifications
- Channels: `lock_record`, `websocket_heartbeat`, `websocket_connection`
- Automatic failover handling

#### Connection Management (`WebSocketConnectionManager.java`)
- Connection lifecycle tracking
- Authentication integration with existing TIP security
- Automatic reconnection support
- Heartbeat monitoring and stale connection cleanup

#### Lock Controller (`WebSocketLockController.java`)
- `/app/lock.acquire` - Acquire record lock
- `/app/lock.release` - Release record lock
- `/topics/lock.{module}.{id}.{bu}` - Subscribe to lock status
- Integration with existing `RecordLockingService`

#### Message Queuing (`OfflineMessageQueueService.java`)
- Queue messages for offline clients
- 24-hour message retention
- Automatic delivery when clients reconnect
- Redis-based persistence

#### Monitoring (`WebSocketMonitoringService.java`)
- Connection metrics and health monitoring
- Error rate tracking
- Performance metrics
- Scheduled cleanup tasks

#### Security (`WebSocketSecurityConfig.java`)
- Authentication validation for WebSocket connections
- Authorization checks for lock operations
- Session-based security integration

### 2. Client-Side Components

#### JavaScript Client Library (`websocket-lock-client.js`)
- Easy-to-use WebSocket client for lock operations
- Automatic reconnection with exponential backoff
- Heartbeat mechanism
- Promise-based API for lock operations

### 3. Configuration Files

#### Maven Dependencies (`pom.xml`)
- Spring Data Redis 3.1.10
- Jedis 5.0.2  
- Spring WebSocket and Messaging support

#### Properties (`websocket.properties`)
- Redis connection settings
- WebSocket timeouts and limits
- Monitoring and security configuration

#### Load Balancer Config (`websocket-load-balancer.conf`)
- Apache HTTP Server configuration
- Nginx alternative configuration
- HAProxy configuration examples

## Key Features

### ✅ Real-Time Lock Notifications
- Instant notifications when records are locked/unlocked
- Cross-server synchronization via Redis pub/sub
- Automatic UI updates to prevent conflicts

### ✅ Connection Management
- Automatic reconnection on connection loss
- Heartbeat monitoring for connection health
- Graceful handling of network interruptions

### ✅ Message Delivery Guarantees
- Message queuing for offline clients
- Guaranteed delivery when clients reconnect
- Message deduplication to prevent duplicates

### ✅ Authentication & Authorization
- Integration with existing TIP security model
- Session-based authentication
- Menu access validation for lock operations

### ✅ Load Balancer Support
- Sticky sessions for WebSocket connections
- Health check endpoints
- Multiple server configurations (Apache, Nginx, HAProxy)

### ✅ Monitoring & Logging
- Comprehensive connection metrics
- Error tracking and alerting
- Performance monitoring
- Health status endpoints

### ✅ Security
- Input validation and sanitization  
- Rate limiting (configurable)
- Secure WebSocket connections
- Authentication required for all operations

## Usage Examples

### Server-Side Usage

The existing `RecordLockingController` has been enhanced to automatically publish WebSocket notifications:

```java
@RequestMapping(value = "/lockRecord", method = RequestMethod.PUT)
public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req) {
    // ... existing logic ...
    if (response.isSuccess()) {
        // This now automatically publishes to WebSocket clients
        pushNotificationService.publish(
            req.getModuleCode() + req.getLockSN() + req.getBusinessUnit(), 
            response.getLockStatus()
        );
    }
    return response;
}
```

### Client-Side Usage

```javascript
// Initialize WebSocket client
const lockClient = new WebSocketLockClient({
    debug: true,
    onLockNotification: (notification) => {
        if (notification.lockStatus === 'LOCKED') {
            showLockWarning(notification);
        } else if (notification.lockStatus === 'UNLOCKED') {
            clearLockWarning(notification);
        }
    }
});

// Connect and subscribe to record
lockClient.connect().then(() => {
    // Subscribe to specific NC record
    lockClient.subscribeLockStatus('NC', 12345, 'MAIN', (status) => {
        updateUIBasedOnLockStatus(status);
    });
    
    // Acquire lock before editing
    lockClient.acquireLock('NC', 12345, 'MAIN')
        .then(response => {
            console.log('Lock acquired, safe to edit');
            enableEditing();
        })
        .catch(error => {
            console.error('Cannot acquire lock:', error);
            showReadOnlyMode();
        });
});
```

## Configuration

### Redis Configuration
```properties
redis.host=localhost
redis.port=6379
redis.password=
redis.database=0
```

### WebSocket Configuration
```properties
websocket.heartbeat.interval=30000
websocket.connection.timeout=300000
websocket.max.connections=1000
```

### Load Balancer Configuration
- Sticky sessions required for WebSocket connections
- Health check endpoint: `/TipQAWeb/health`
- Connection timeout: 300 seconds

## Deployment Considerations

### 1. Redis Requirements
- Redis server required for cross-server synchronization
- Redis cluster recommended for high availability
- Configure appropriate memory limits and persistence

### 2. Load Balancer Setup
- Enable sticky sessions for WebSocket connections
- Configure WebSocket protocol upgrade headers
- Set appropriate connection timeouts

### 3. Firewall Configuration
- Allow WebSocket connections (HTTP Upgrade to WebSocket)
- Redis port access between application servers
- Health check endpoint access for load balancer

### 4. Monitoring Setup
- Monitor WebSocket connection counts
- Track Redis pub/sub message rates
- Alert on high error rates or connection failures

## Testing

### Unit Tests
Run the WebSocket integration tests:
```bash
mvn test -Dtest=WebSocketLockIntegrationTest
```

### Manual Testing
1. Open multiple browser sessions with different users
2. Navigate to the same NC record
3. Verify lock notifications appear in real-time
4. Test automatic reconnection by temporarily disabling network

### Load Testing
- Test with multiple concurrent connections
- Verify cross-server synchronization under load
- Monitor memory usage and connection limits

## Troubleshooting

### Common Issues

#### WebSocket Connection Fails
- Check if load balancer supports WebSocket upgrades
- Verify CORS settings in WebSocket configuration
- Ensure proper authentication headers

#### Redis Connection Issues
- Verify Redis server is running and accessible
- Check network connectivity between application servers
- Validate Redis authentication credentials

#### Lock Notifications Not Received
- Check Redis pub/sub channels are working
- Verify client is properly subscribed to lock topics
- Check for message deduplication issues

### Debug Mode
Enable debug logging by setting:
```properties
websocket.logging.level=DEBUG
websocket.logging.connection.events=true
websocket.logging.message.events=true
```

## Performance Considerations

- **Connection Limits**: Default 1000 concurrent connections per server
- **Memory Usage**: ~1KB per active WebSocket connection
- **Redis Memory**: ~100 bytes per queued message
- **Network Bandwidth**: ~1KB/second per active connection (heartbeat)

## Security Considerations

- All WebSocket connections require valid TIP session
- Lock operations validate user permissions via existing menu access
- Message payloads are validated and sanitized
- Rate limiting available to prevent abuse

## Migration from Existing System

The implementation is designed to work alongside the existing record locking system:

1. **Backward Compatibility**: All existing REST endpoints continue to work
2. **Gradual Rollout**: WebSocket features can be enabled per module
3. **Fallback Support**: System works without Redis (local-only mode)
4. **No Database Changes**: Uses existing lock tables and logic

## Future Enhancements

- Browser notification support for background tabs
- Mobile app WebSocket integration  
- Advanced analytics and reporting
- Multi-tenant support for different business units
- Integration with external notification systems

## Support and Maintenance

### Monitoring Dashboards
- WebSocket connection health
- Redis pub/sub message rates
- Error rates and response times
- User activity patterns

### Log Files
- WebSocket connections: `websocket-connections.log`
- Lock operations: `websocket-locks.log`  
- Errors: `websocket-errors.log`
- Performance: `websocket-metrics.log`

### Regular Maintenance
- Clean up stale connections (automated)
- Monitor Redis memory usage
- Review error logs for patterns
- Update dependency versions

---

**Implementation completed by Agent 3: WebSocket Infrastructure Agent**
**Integration ready for multi-agent coordination**