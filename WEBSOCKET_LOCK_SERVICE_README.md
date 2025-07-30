# WebSocket Lock Service Implementation

## Overview

This implementation provides a comprehensive WebSocket-based lock management service to resolve the issue where multiple users editing the same Non-Conformance (NC) record can overwrite each other's changes. The solution integrates Redis Pub/Sub for cross-server synchronization and provides real-time conflict detection and resolution.

## Problem Statement

The original issue occurred when:
1. User 1 opens an NC and enters Identification info, saves to advance to Discrepancy
2. User 2 opens the NC to Discrepancy phase and starts entering info, then saves
3. User 1 exits the NC (still showing old state) and saves, overwriting User 2's changes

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
|WS Server| | WS Server| |WS Server|
|    1    | |    2     | |    3    |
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

### 1. Real-time Lock Acquisition and Release APIs
- WebSocket-based lock management with instant feedback
- Integration with existing RecordLockingController
- Automatic session-based cleanup

### 2. Redis Pub/Sub Cross-Server Synchronization
- Ensures all WebSocket servers are notified of lock events
- Uses `lock_record`, `lock_timeout`, and `lock_conflict` channels
- Handles server failover scenarios

### 3. WebSocket Event Handlers
- Real-time lock status broadcasts to all connected clients
- Conflict notifications when multiple users attempt to edit
- Refresh notifications to prompt users to get latest changes

### 4. Session-based Lock Tracking
- Automatic cleanup when sessions disconnect
- Idle session timeout handling
- Multi-tab support for same user

### 5. Conflict Detection and Resolution
- Detects when multiple users try to edit same record
- Provides user-friendly conflict resolution dialogs
- Automatic refresh prompts to prevent data loss

### 6. Lock Timeout Mechanisms
- Prevents orphaned locks from inactive sessions
- Configurable timeout periods (default: 30 minutes)
- Automatic cleanup and notification

### 7. Error Handling and Recovery
- Comprehensive error handling for all lock operations
- Connection recovery for WebSocket failures
- Fallback to traditional lock mechanisms

## Implementation Details

### Server-Side Components

#### 1. RedisConfig.java
- Configures Redis connection and Pub/Sub listeners
- Sets up connection pooling and serialization

#### 2. WebSocketLockSyncService.java
- Core service for lock synchronization across servers
- Handles Redis Pub/Sub messaging
- Manages active locks and timeouts

#### 3. WebSocketLockController.java
- WebSocket message handlers for lock operations
- Real-time communication with clients
- User authentication and authorization

#### 4. WebSocketSessionHandler.java
- Manages WebSocket session lifecycle
- Automatic cleanup on disconnect
- Session activity tracking

#### 5. Enhanced WebSocketConfig.java
- Configures WebSocket endpoints and message brokers
- Adds lock-specific channels and topics

#### 6. Enhanced RecordLockingController.java
- Integrates with existing REST endpoints
- Bridges traditional and WebSocket lock systems

### Client-Side Components

#### 1. webSocketLockService.ts
- Angular service for WebSocket lock management
- Handles connection management and message routing
- Provides Promise-based API for lock operations

#### 2. Enhanced recordLockUtils.ts
- Enhanced record lock manager with conflict handling
- Integration with existing utility functions
- User-friendly conflict resolution dialogs

## Configuration

### Redis Configuration (redis.properties)
```properties
redis.host=localhost
redis.port=6379
redis.password=
redis.database=0
redis.lock.default-timeout=30
```

### Maven Dependencies
- `spring-boot-starter-data-redis`
- `jedis` Redis client
- Existing Spring WebSocket dependencies

## Usage Examples

### Client-Side Usage
```typescript
// Acquire a lock
const success = await lockManager.acquireRecordLock(recordId, 'NC', businessUnit);
if (success) {
    // User can edit the record
    console.log('Lock acquired successfully');
} else {
    // Show conflict message and prompt for refresh
    console.log('Record is locked by another user');
}

// Release a lock
await lockManager.releaseRecordLock(recordId, 'NC', businessUnit);

// Check lock status
const isLocked = await lockManager.checkRecordLockStatus(recordId, 'NC', businessUnit);
```

### WebSocket Messages
```javascript
// Connect to WebSocket
const socket = new SockJS('/lock-service');
const stompClient = Stomp.over(socket);

// Subscribe to lock status updates
stompClient.subscribe('/topics/lock-status', function(message) {
    const status = JSON.parse(message.body);
    handleLockStatusUpdate(status);
});

// Send lock acquisition request
stompClient.send('/app/lock/acquire', {}, JSON.stringify({
    recordId: '12345',
    moduleCode: 'NC',
    businessUnit: 'BU001'
}));
```

## Testing

### Manual Testing Scenarios

#### 1. Basic Lock Acquisition
1. User A opens NC record
2. Verify lock is acquired in WebSocket service
3. User B attempts to open same record
4. Verify conflict notification is displayed

#### 2. Cross-Server Synchronization
1. Deploy on multiple servers behind load balancer
2. User A connects to Server 1, acquires lock
3. User B connects to Server 2, attempts same lock
4. Verify Redis Pub/Sub synchronizes lock state

#### 3. Session Timeout
1. User acquires lock
2. Close browser/disconnect WebSocket
3. Wait for timeout period
4. Verify lock is automatically released

#### 4. Conflict Resolution
1. User A has lock, editing record
2. User B attempts to edit, gets conflict dialog
3. User B chooses to refresh
4. Verify User B sees latest changes

### Automated Testing
- Unit tests for lock service components
- Integration tests for Redis Pub/Sub
- WebSocket connection tests
- Timeout and cleanup tests

## Monitoring and Troubleshooting

### Logs to Monitor
- Lock acquisition/release events
- Redis connection issues  
- WebSocket connection problems
- Timeout and cleanup operations

### Key Metrics
- Active lock count
- Lock acquisition success rate
- Average lock duration
- Conflict frequency
- Session cleanup rate

### Common Issues
1. **Redis Connection Failures**: Check Redis server status and network connectivity
2. **WebSocket Disconnections**: Monitor for network issues or server restarts
3. **Lock Timeouts**: Adjust timeout settings based on usage patterns
4. **Memory Usage**: Monitor Redis memory usage for active locks

## Deployment Considerations

### Redis Deployment
- Use Redis Cluster for high availability
- Configure appropriate memory limits
- Set up Redis monitoring and alerting
- Regular backup of Redis data

### Application Deployment
- Ensure all application servers can reach Redis
- Configure load balancer for WebSocket sticky sessions
- Set appropriate JVM memory for lock tracking
- Configure monitoring for WebSocket connections

### Security
- Secure Redis with authentication
- Use SSL/TLS for Redis connections in production
- Implement proper session validation
- Rate limiting for lock operations

## Future Enhancements

### Potential Improvements
1. **Database Persistence**: Store critical lock information in database
2. **Lock Analytics**: Track lock usage patterns and conflicts
3. **Advanced Conflict Resolution**: Merge capabilities for compatible changes
4. **Mobile Support**: Optimize for mobile WebSocket connections
5. **Lock Hierarchies**: Support for nested/dependent locks

### Performance Optimizations
1. **Connection Pooling**: Optimize Redis connection pooling
2. **Message Batching**: Batch lock status updates
3. **Caching**: Cache frequently accessed lock information
4. **Compression**: Compress WebSocket messages for large payloads

## Support

For issues or questions regarding the WebSocket Lock Service:
1. Check application logs for error messages
2. Verify Redis connectivity and status
3. Monitor WebSocket connection health
4. Review lock timeout configurations
5. Check for version compatibility issues

## Integration with Existing Workflows

This implementation seamlessly integrates with existing NC workflow endpoints and maintains backward compatibility with current lock mechanisms while providing enhanced real-time capabilities.