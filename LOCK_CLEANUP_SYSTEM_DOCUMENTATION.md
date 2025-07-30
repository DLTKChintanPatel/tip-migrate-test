# Lock Cleanup Service System Documentation

## Overview

The Lock Cleanup Service is a comprehensive solution to address concurrent user editing issues in the TIP QA system. It prevents data loss from users overwriting each other's changes by implementing robust lock management, cleanup, and monitoring capabilities.

## Problem Statement

The original issue involved multiple users accessing the same NC (Nonconformance) record simultaneously:
- User 1 opens NC, enters Identification info, saves to advance to Discrepancy phase
- User 2 opens same NC at Discrepancy phase, enters data, and saves
- User 1 exits their session and saves, completely overwriting User 2's changes

## Solution Architecture

### Core Components

1. **LockCleanupService** - Main service handling all cleanup operations
2. **RedisLockSynchronizationService** - Multi-server lock coordination via Redis Pub/Sub
3. **EnhancedSessionEndedListener** - Improved session cleanup with lock management
4. **LockCleanupController** - REST API for manual operations and monitoring
5. **Database enhancements** - Indexes, stored procedures, and views for performance

### Key Features

#### 1. Scheduled Lock Cleanup Jobs

- **Orphaned Lock Detection**: Runs every 15 minutes, removes locks where sessions no longer exist
- **Session Timeout Cleanup**: Runs every 10 minutes, removes locks for timed-out sessions  
- **Redis Key Cleanup**: Runs every 5 minutes, maintains Redis lock synchronization

#### 2. Session Timeout-Based Lock Release

- Automatic lock release when sessions expire
- Integration with existing `SessionEndedListener`
- Cleanup of both database and Redis lock entries
- Notification system for session timeouts

#### 3. Database Cleanup Procedures

**SQL Server & Oracle stored procedures:**
- `sp_cleanup_orphaned_locks` - Batch cleanup of orphaned locks
- `sp_cleanup_session_locks` - Session-specific cleanup
- Performance indexes for efficient cleanup operations
- Health metrics functions and views

#### 4. Redis Key Expiration and Cleanup

- Distributed lock state management across WebSocket servers
- Pub/Sub messaging for real-time lock event coordination
- TTL-based automatic key expiration
- Session-based lock tracking for cleanup

#### 5. Lock Health Monitoring and Reporting

**Health Metrics:**
- Total active locks
- Orphaned lock count
- Stale lock detection
- Lock distribution by module/user
- Health score calculation (0-100)

**Lock Statistics:**
- Usage analytics by module, user, business unit
- Average lock duration
- Historical trends
- Redis operation statistics

#### 6. Manual Lock Override Capabilities

**Admin Functions:**
- Force unlock specific records
- Disaster recovery procedures
- Bulk cleanup operations
- Audit logging of admin actions

#### 7. Disaster Recovery Procedures

- Session-based bulk cleanup
- User-based lock removal
- Business unit wide cleanup
- Automatic recovery triggers

## Configuration

### Application Properties

```properties
# Lock Cleanup Configuration
lock.cleanup.enabled=true
lock.cleanup.orphaned.threshold.minutes=30
lock.cleanup.session.timeout.minutes=120
lock.cleanup.batch.size=100

# Redis Configuration
lock.redis.enabled=false
lock.redis.ttl.hours=4
redis.host=localhost
redis.port=6379

# Monitoring
lock.health.stale.threshold.hours=1
lock.notification.threshold.critical=50
```

### Spring Configuration

```xml
<!-- Enable scheduling -->
<task:annotation-driven scheduler="lockCleanupScheduler"/>
<task:scheduler id="lockCleanupScheduler" pool-size="5"/>

<!-- Redis setup (optional) -->
<bean id="redisTemplate" class="org.springframework.data.redis.core.RedisTemplate">
    <!-- Redis configuration -->
</bean>
```

## API Endpoints

### Health and Monitoring

- `GET /api/lock-cleanup/health-metrics` - Get lock health status
- `GET /api/lock-cleanup/statistics` - Get usage statistics

### Manual Operations (Admin Access Required)

- `POST /api/lock-cleanup/orphaned-cleanup` - Trigger orphaned lock cleanup
- `POST /api/lock-cleanup/session-timeout-cleanup` - Trigger session timeout cleanup
- `POST /api/lock-cleanup/redis-cleanup` - Trigger Redis cleanup
- `POST /api/lock-cleanup/force-unlock` - Force unlock specific record
- `POST /api/lock-cleanup/disaster-recovery` - Disaster recovery cleanup

## Database Schema Changes

### New Indexes

```sql
-- SQL Server
CREATE INDEX IX_G_LOCK_FILE_CLEANUP_ORPHANED ON G_LOCK_FILE (LOCK_DATE, RECORD_LOCKED, SESSION_ID);
CREATE INDEX IX_G_LOCK_FILE_SESSION_CLEANUP ON G_LOCK_FILE (SESSION_ID, RECORD_LOCKED, LOCK_DATE);
CREATE INDEX IX_G_LOCK_FILE_MODULE_BUSINESS_UNIT ON G_LOCK_FILE (MODULE_CODE, BUSINESS_UNIT, RECORD_LOCKED);
```

### Stored Procedures

- `sp_cleanup_orphaned_locks` - Efficient batch cleanup
- `sp_cleanup_session_locks` - Session-specific cleanup
- `fn_get_lock_health_metrics` - Health metrics function

### Views

- `v_lock_statistics` - Aggregated lock statistics

## Redis Integration

### Key Patterns

- `lock_record_<moduleCode>_<lockSn>_<businessUnit>` - Individual lock state
- `session_locks_<sessionId>` - Session lock tracking
- `server_locks_<serverId>` - Server instance lock tracking

### Pub/Sub Channels

- `lock_record` - Lock/unlock events
- `session_events` - Session lifecycle events

## Monitoring and Alerting

### Health Metrics

The system provides comprehensive health monitoring:

```json
{
  "totalActiveLocks": 45,
  "orphanedLocks": 2,
  "staleLocks": 8,
  "healthScore": 87.5,
  "healthStatus": "GOOD",
  "locksByModule": {
    "NC": 25,
    "IP": 15,
    "CA": 5
  }
}
```

### Statistics Dashboard

Usage analytics include:
- Lock count trends over time
- Most active modules and users
- Average lock durations
- Business unit distribution

## Deployment Considerations

### Single Server Deployment

- Database cleanup procedures only
- Scheduled jobs via Spring scheduling
- No Redis requirements

### Multi-Server Deployment

- Redis required for lock synchronization
- WebSocket server coordination
- Load balancer configuration
- Session affinity considerations

### Performance Impact

- Minimal impact on normal operations
- Background cleanup jobs run during low usage
- Efficient database indexes
- Configurable batch sizes

## Testing

### Unit Tests

- `LockCleanupServiceTest` - Comprehensive service testing
- Mock-based testing for all major scenarios
- Edge case coverage

### Integration Testing

- Database cleanup verification
- Redis synchronization testing
- Multi-server coordination testing

## Troubleshooting

### Common Issues

1. **High orphaned lock count**
   - Check session management configuration
   - Verify cleanup job execution
   - Review application server logs

2. **Redis connectivity issues**
   - Verify Redis server status
   - Check network connectivity
   - Review Redis configuration

3. **Performance degradation**
   - Monitor database index usage
   - Adjust batch sizes
   - Review cleanup frequency

### Logging

The system provides detailed logging at various levels:
- INFO: Normal operations and metrics
- WARN: Potential issues and admin actions
- ERROR: Failures and exceptions
- DEBUG: Detailed operation traces

## Security Considerations

### Access Control

- Admin-only access for manual operations
- Role-based permissions for different functions
- Audit logging of all admin actions

### Data Protection

- No sensitive data in Redis keys
- Secure session handling
- Encrypted communications (if configured)

## Future Enhancements

### Planned Features

1. **Real-time Dashboard** - Web-based monitoring interface
2. **Advanced Analytics** - Machine learning for usage patterns
3. **Mobile Notifications** - Push notifications for admins
4. **Auto-scaling** - Dynamic cleanup frequency based on load

### Integration Opportunities

1. **External Monitoring** - Integration with monitoring tools
2. **Business Intelligence** - Data warehouse integration
3. **Workflow Integration** - Business process automation

## Support and Maintenance

### Regular Maintenance

- Weekly health metrics review
- Monthly statistics analysis
- Quarterly configuration review
- Annual performance optimization

### Escalation Procedures

1. **Level 1**: Automated alerts and basic troubleshooting
2. **Level 2**: Admin manual intervention
3. **Level 3**: Development team involvement
4. **Level 4**: Architecture review and system changes

## Conclusion

The Lock Cleanup Service provides a comprehensive solution to the concurrent editing problem while adding robust monitoring, analytics, and maintenance capabilities. The system is designed to be scalable, maintainable, and secure, with minimal impact on existing operations.

For questions or support, refer to the development team or system administrators.