# Server-Side Lock Management Implementation Guide

**Agent 3 - Server-Side Lock Management Implementation**  
**Version:** 10.19  
**Issue:** 2224393  
**Date:** July 30, 2025

## Overview

This implementation provides comprehensive server-side record locking to prevent concurrent user overwrites in the TIP Quality Assurance system. The solution addresses the critical issue where multiple users editing the same NC (Non-Conformance) record simultaneously can result in data loss.

## Problem Statement

The original issue described:
- User 1 opens an NC, enters data, saves, then reopens and keeps it open
- User 2 opens the same NC, enters different data, and saves
- User 1 then saves again, completely overwriting User 2's changes

This implementation prevents such scenarios through distributed locking with Redis Pub/Sub synchronization.

## Architecture Components

### 1. Database Layer
- **G_LOCK_RECORD**: Main lock table storing active locks
- **G_LOCK_RECORD_HIST**: Audit trail for all lock operations
- **Database scripts**: Oracle and SQL Server compatible schema creation

### 2. Data Model Layer (TipQADataModel)
- **GLockRecord**: Main lock entity with audit fields and utility methods
- **GLockRecordHist**: History entity for audit trail
- **GLockRecordDAO**: Data access with optimized queries for lock operations
- **GLockRecordHistDAO**: History data access for reporting and debugging

### 3. Service Layer (TipQAServices)
- **LockManagementService**: Core lock management with scheduling and cleanup
- **RedisLockNotificationService**: Multi-server synchronization via Redis Pub/Sub
- **NCLockIntegrationService**: Seamless NC workflow integration
- **LockRequestDTO/LockResponseDTO**: Data transfer objects for API operations

### 4. Web Layer (TipQAWeb)
- **LockManagementController**: REST API endpoints for lock operations
- **LockSessionListener**: Automatic lock release on session expiry
- **LockWebSocketHandler**: Real-time notifications to clients

### 5. Client Layer
- **lock-management.js**: JavaScript library for client-side lock management
- **WebSocket integration**: Real-time conflict notifications
- **Automatic heartbeat**: Keeps locks alive during editing

## Key Features

### Multi-Server Support
- Redis Pub/Sub for cross-server lock synchronization
- Node identification for distributed deployments
- Failover handling when Redis is unavailable

### Session Management
- Automatic lock release on session expiry
- Session-based lock tracking
- HTTP session integration

### Conflict Resolution
- Real-time conflict detection
- User-friendly conflict resolution dialogs
- Force release capabilities for administrators

### Lock Lifecycle Management
- Automatic timeout and cleanup
- Heartbeat mechanism to keep locks alive
- Comprehensive audit trail

### Performance Optimization
- Local caching for frequently accessed locks
- Optimized database queries with proper indexing
- Asynchronous processing for notifications

## Database Schema

### G_LOCK_RECORD Table
```sql
LOCK_PK (PRIMARY KEY)          - Unique lock identifier
MODULE_CODE                    - Module (NC, CA, IP, RI)
RECORD_SN                      - Record serial number being locked
BUSINESS_UNIT                  - Multi-tenant business unit
LOCK_STATUS                    - LOCKED, UNLOCKED, EXPIRED
LOGIN_ID                       - User who owns the lock
NODE_ID                        - Server node identifier
SESSION_ID                     - HTTP session identifier
LOCK_TIMESTAMP                 - When lock was acquired
LAST_HEARTBEAT                 - Last activity timestamp
LOCK_TIMEOUT_MINUTES          - Lock expiration timeout
LOCK_TYPE                      - EXCLUSIVE, SHARED
LOCK_ACQUIRED_COUNT           - Reentrancy counter
CLIENT_INFO                    - Client IP and connection details
USER_AGENT                     - Browser/client information
WHO_MODIFIED/DATE_MODIFIED     - Audit fields
```

### Indexes for Performance
- Unique index on (MODULE_CODE, RECORD_SN, BUSINESS_UNIT)
- Index on LOCK_STATUS for active lock queries
- Index on LOGIN_ID and BUSINESS_UNIT for user queries
- Index on LOCK_TIMESTAMP and TIMEOUT for cleanup operations

## API Endpoints

### REST API (/api/locks)
- `POST /acquire` - Acquire a lock
- `POST /release` - Release a lock
- `POST /heartbeat` - Update lock heartbeat
- `GET /status` - Check lock status
- `POST /force-release` - Force release (admin)
- `GET /my-locks` - Get user's active locks
- `POST /release-all` - Release all user locks
- `POST /resolve-conflict` - Handle lock conflicts
- `GET /system-status` - System health check

### WebSocket API (/ws/locks)
- Real-time lock notifications
- Conflict alerts
- Lock expiration warnings
- Heartbeat monitoring

## Configuration

### Properties (lock-management.properties)
```properties
# Redis Configuration
redis.host=localhost
redis.port=6379

# Lock Settings
lock.default.timeout.minutes=30
lock.heartbeat.interval.minutes=5
lock.cleanup.interval.minutes=5

# Module-Specific Timeouts
lock.nc.timeout.minutes=45
lock.ca.timeout.minutes=60
```

### Spring Configuration
- Component scanning for lock services
- Task executor for scheduled operations
- Redis connection factory and templates
- Message listener container for Pub/Sub

## Integration Points

### NC Workflow Integration
```java
// Automatic lock acquisition when opening NC for editing
LockResponseDTO lockResponse = ncLockIntegrationService.acquireNCLock(
    ncsn, businessUnit, loginId, request, isEditMode);

// Validation before saving NC changes
boolean canSave = ncLockIntegrationService.validateNCSaveOperation(
    ncsn, businessUnit, loginId, request);
```

### Client-Side Integration
```javascript
// Initialize lock manager
const lockManager = new TipLockManager({
    businessUnit: 'PRD',
    heartbeatInterval: 300000 // 5 minutes
});

// Acquire lock before editing
const lockResponse = await lockManager.acquireLock('NC', recordId);
if (!lockResponse.success) {
    // Handle conflict
}

// Automatic heartbeat and cleanup
lockManager.on('lock-expiring-soon', (data) => {
    // Warn user about expiration
});
```

## Security Considerations

### Access Control
- Session-based authentication required
- Role-based force release authorization
- IP address and user agent logging

### Data Protection
- No sensitive data stored in lock records
- Audit trail for all lock operations
- Secure Redis communication

### Attack Prevention
- Rate limiting on lock acquisition
- Maximum locks per user/session
- Emergency cleanup procedures

## Monitoring and Debugging

### Health Checks
- Redis connectivity monitoring
- Lock system status endpoint
- Database connection health

### Logging
- Structured logging with correlation IDs
- Performance metrics collection
- Error alerting and notification

### Audit Trail
- Complete history of all lock operations
- User action tracking
- Conflict resolution decisions

## Deployment Considerations

### Single Server
- Works without Redis for single-server deployments
- Session-based cleanup sufficient
- WebSocket notifications still functional

### Multi-Server (Load Balanced)
- Redis required for cross-server synchronization
- Sticky sessions recommended but not required
- MOD_PROXY_WSTUNNEL for WebSocket support

### High Availability
- Redis clustering for fault tolerance
- Graceful degradation when Redis unavailable
- Emergency cleanup procedures

## Testing Strategy

### Unit Tests
- Core lock management operations
- Edge cases and error conditions
- Timeout and cleanup scenarios

### Integration Tests
- Multi-user conflict scenarios
- Redis Pub/Sub synchronization
- WebSocket notification delivery

### Load Testing
- Concurrent lock acquisition
- High-volume heartbeat processing
- Memory and performance under load

## Troubleshooting

### Common Issues
1. **Locks not releasing**: Check session timeout configuration
2. **Redis connection errors**: Verify Redis server status and network
3. **WebSocket failures**: Ensure MOD_PROXY_WSTUNNEL configuration
4. **Performance issues**: Review database indexes and query plans

### Debug Tools
- Lock status API for current state
- History queries for audit investigation
- Redis monitoring for Pub/Sub activity
- Database performance monitoring

## Future Enhancements

### Planned Features
- Advanced deadlock detection algorithms
- Lock escalation strategies
- Mobile client optimization
- Integration with other TIP modules (CA, IP, RI)

### Scalability Improvements
- Distributed lock management
- Partitioned Redis clusters
- Microservice architecture support

## Conclusion

This implementation provides a robust, scalable solution for preventing concurrent edit conflicts in the TIP system. The multi-layered approach ensures data integrity while maintaining excellent user experience through real-time notifications and intuitive conflict resolution.

The system is designed to be:
- **Reliable**: Comprehensive error handling and fallback mechanisms
- **Scalable**: Supports single-server to large distributed deployments
- **Maintainable**: Clean architecture with extensive documentation
- **Secure**: Proper authentication and audit trails
- **User-friendly**: Minimal disruption to existing workflows