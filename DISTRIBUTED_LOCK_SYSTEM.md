# Distributed WebSocket Lock Management System

## Overview
This system provides distributed record lock management across multiple WebSocket servers using Redis pub/sub for cross-server synchronization. It prevents concurrent access conflicts when multiple users are viewing and updating the same records across different server instances.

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

## Components

### 1. DistributedLockService
- **Purpose**: Core distributed lock management with Redis integration
- **Location**: `com.tiptech.tipqaweb.service.DistributedLockService`
- **Key Features**:
  - Distributed lock acquisition/release via Redis
  - Cross-server lock synchronization using pub/sub
  - Automatic lock timeout and cleanup
  - Local lock state management for performance

### 2. WebSocketConnectionHandler
- **Purpose**: Manages WebSocket connection lifecycle
- **Location**: `com.tiptech.tipqaweb.service.WebSocketConnectionHandler`
- **Key Features**:
  - Track active WebSocket sessions
  - Cleanup locks on connection disconnect
  - Session state management

### 3. LockTimeoutProcessor
- **Purpose**: Scheduled cleanup of expired locks
- **Location**: `com.tiptech.tipqaweb.service.LockTimeoutProcessor`
- **Key Features**:
  - Periodic expired lock cleanup (configurable interval)
  - System status monitoring
  - Manual cleanup trigger capability

### 4. DistributedLockController
- **Purpose**: Enhanced REST API for distributed lock operations
- **Location**: `com.tiptech.tipqaweb.controller.DistributedLockController`
- **Endpoints**:
  - `PUT /api/distributed-lock/lockRecord` - Acquire distributed lock
  - `PUT /api/distributed-lock/unLockRecord` - Release distributed lock
  - `PUT /api/distributed-lock/distributedLockStatus` - Check lock status
  - `GET /api/distributed-lock/connectionStatus` - Get connection stats

### 5. Redis Configuration
- **Purpose**: Redis connection and pub/sub setup
- **Location**: `com.tiptech.tipqaweb.config.RedisConfig`
- **Features**:
  - Redis connection factory configuration
  - Pub/sub channel setup (`lock_record`)
  - Message listener configuration

## Configuration

### Redis Settings (`distributed-lock.properties`)
```properties
# Redis Configuration
redis.host=localhost
redis.port=6379
redis.password=
redis.database=0

# Lock Management
lock.timeout.default.minutes=30
lock.timeout.cleanup.enabled=true
lock.timeout.cleanup.interval.minutes=5

# Notifications
notifications.use.redis=true
notifications.fallback.to.database=true
```

## Key Features

### 1. Cross-Server Synchronization
- Uses Redis pub/sub to notify all server instances of lock events
- Ensures consistent lock state across distributed servers
- Fallback to database messaging if Redis is unavailable

### 2. Graceful Connection Handling
- Automatic cleanup of locks when WebSocket connections are lost
- Session-based lock tracking for proper cleanup
- Connection state monitoring and reporting

### 3. Lock Timeout Management
- Configurable lock timeout (default: 30 minutes)
- Scheduled cleanup of expired locks (default: every 5 minutes)
- Prevents indefinite lock holding due to crashed clients

### 4. Performance Optimization
- Local lock caching for quick status checks
- Efficient Redis operations using proper data structures
- Batched cleanup operations

## Usage Examples

### Acquiring a Distributed Lock
```javascript
// Client-side WebSocket message
const lockRequest = {
    lockSN: 12345,
    moduleCode: "NC",
    loginId: "user123",
    businessUnit: "BU001"
};

// Send to: PUT /api/distributed-lock/lockRecord
```

### Lock Status Check
```javascript
// Check if record is locked
const statusRequest = {
    lockSN: 12345,
    moduleCode: "NC",
    businessUnit: "BU001"
};

// Send to: PUT /api/distributed-lock/distributedLockStatus
```

## Integration with Existing System

The distributed lock system enhances the existing `RecordLockingController` by:
1. Adding Redis-based cross-server synchronization
2. Maintaining backward compatibility with existing APIs
3. Providing new distributed-aware endpoints
4. Integrating with existing WebSocket infrastructure

## Testing

### Unit Tests
- `DistributedLockServiceTest.java` - Core service functionality
- Mocked Redis operations for isolated testing
- Comprehensive test coverage for lock scenarios

### Integration Tests
- `DistributedLockIntegrationTest.java` - End-to-end testing
- Requires Redis instance for full testing
- Tests complete lock lifecycle and cleanup

## Deployment Notes

1. **Redis Requirement**: Ensure Redis server is available and accessible from all WebSocket server instances
2. **Configuration**: Update `distributed-lock.properties` with your Redis connection details
3. **Monitoring**: Use the connection status endpoint to monitor system health
4. **Scaling**: The system automatically handles new server instances joining the cluster

## Security Considerations

1. **Redis Access**: Secure Redis instance with appropriate authentication
2. **Session Validation**: Lock operations validate user sessions and permissions
3. **Access Control**: Uses existing menu access validation from the base system
4. **Audit Trail**: All lock operations are logged for debugging and auditing

## Troubleshooting

### Common Issues
1. **Redis Connection**: Check Redis connectivity and configuration
2. **Lock Cleanup**: Monitor expired lock cleanup in logs
3. **Session Tracking**: Verify WebSocket session management
4. **Cross-Server Sync**: Check Redis pub/sub message flow

### Debug Information
- Enable DEBUG logging for `com.tiptech.tipqaweb.service` package
- Monitor Redis pub/sub channels: `lock_record`, `push_notifications`
- Check WebSocket connection counts via status endpoint