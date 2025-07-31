# TIP Lock Coordination System

A comprehensive state management solution for preventing data overwrites in multi-user scenarios within the TIP (Total Inspection Platform) application.

## Overview

This system solves the critical issue where multiple users editing the same record simultaneously can overwrite each other's changes. It provides:

- **Real-time lock coordination** between multiple users
- **Cross-browser tab synchronization** 
- **Optimistic updates with conflict resolution**
- **Offline persistence and recovery**
- **State-based routing guards**
- **Automatic debugging and monitoring**

## Architecture

### Core Components

#### Services
- `LockStateService` - Main state management using RxJS patterns
- `LockWebSocketService` - Real-time communication via WebSocket/STOMP
- `LockPersistenceService` - IndexedDB/localStorage persistence with migration
- `LockDebugService` - Comprehensive debugging and monitoring
- `TipLockIntegrationService` - Integration with existing TIP application

#### Components
- `ConflictResolutionComponent` - UI for resolving data conflicts
- `LockStatusComponent` - Display lock status and controls
- `LockDebugPanelComponent` - Development debugging interface

#### Directives
- `LockAwareDirective` - Makes form elements lock-aware
- `AutoSaveDirective` - Automatic saving with lock validation

#### Guards
- `LockGuardService` - Route protection based on lock status

### Data Flow

```
User Action → Lock Request → WebSocket → Server → Redis Pub/Sub → Other Clients
     ↓             ↓                              ↓
State Update → Persistence → Browser Tabs → UI Updates
```

## Usage

### Basic Lock Management

```typescript
// Acquire a lock
const response = await lockStateService.acquireLock('NC001', 'NC');
if (response.success) {
  // User can now edit the record
}

// Release a lock
await lockStateService.releaseLock('NC001', 'NC');
```

### Angular Component Integration

```typescript
@Component({
  template: `
    <app-lock-status [recordId]="recordId" [recordType]="recordType"></app-lock-status>
    <input appLockAware [recordId]="recordId" [recordType]="recordType" 
           (lockConflict)="handleConflict($event)">
  `
})
export class MyComponent {
  handleConflict(conflictData: any) {
    // Handle lock conflicts
  }
}
```

### Route Guards

```typescript
// In route configuration
{
  path: 'nc/:id',
  component: NonconformanceComponent,
  canActivate: [LockGuardService],
  canDeactivate: [LockGuardService]
}
```

### Auto-Save Integration

```typescript
<input appAutoSave 
       [recordId]="recordId" 
       [recordType]="recordType"
       [autoSaveInterval]="5000"
       (autoSaveTriggered)="handleAutoSave($event)">
```

## Configuration

### WebSocket Configuration

The system connects to `/ws/lock-coordination` endpoint and subscribes to:
- `/topic/lock-events` - Broadcast lock events
- `/queue/lock-responses` - Personal lock responses

### Lock Timeout

Default lock timeout is 5 minutes (300,000ms). Locks are automatically extended or expired based on user activity.

### Storage Limits

- **localStorage**: Used for small state data (< 100KB)
- **IndexedDB**: Used for larger datasets with 5MB limit
- **Automatic cleanup**: Removes data older than 7 days

## State Management

### Lock States

- `AVAILABLE` - Record can be locked
- `LOCKED` - Record is locked by a user
- `PENDING` - Lock acquisition in progress
- `CONFLICT` - Conflicting changes detected
- `EXPIRED` - Lock has timed out

### Conflict Resolution Strategies

- `MERGE` - Automatic merge of non-conflicting changes
- `OVERWRITE` - User's changes override server changes
- `DISCARD` - Discard user changes, keep server version
- `MANUAL` - User manually resolves conflicts

## Browser Tab Synchronization

The system automatically synchronizes lock state across browser tabs using:
- `localStorage` events for communication
- Broadcast channels (where supported) 
- Session-based lock tracking

## Error Handling & Recovery

### Connection Loss
- Automatic reconnection with exponential backoff
- Queues operations during disconnection
- Falls back to HTTP polling if WebSocket fails

### Data Recovery
- Persists pending operations across browser sessions
- Validates and cleans corrupted state data
- Provides import/export for debugging

### Debugging Tools

```typescript
// Enable debug mode
lockDebugService.enableDebugging();

// Export debug data
const debugData = lockDebugService.exportDebugData();

// Validate state consistency
const validation = lockDebugService.validateState();
```

## Integration Points

### TIP Application Integration

The system integrates with existing TIP patterns:

- **State Routing**: Automatically detects record context from UIRouter states
- **Business Units**: Respects business unit permissions
- **User Sessions**: Uses existing authentication and session management
- **Notifications**: Integrates with TIP's toast notification system

### Supported Record Types

- `NC` - Non-Conformance
- `CA` - Corrective Action  
- `CH` - Change Control
- `IP` - In-Process Inspection
- `RI` - Receiving Inspection
- `GT` - Gage & Tool
- `DM` - Document Management

## Performance Considerations

### Optimizations

- **Debounced Updates**: State changes are debounced to prevent excessive updates
- **Memory Management**: Automatic cleanup of expired locks and old data
- **Lazy Initialization**: Services initialize only when needed
- **Efficient Serialization**: Optimized JSON serialization for storage

### Monitoring

- Performance metrics collection
- Memory usage tracking
- Operation timing analysis
- Error rate monitoring

## Security Considerations

### Data Protection
- No sensitive data stored in lock state
- Session-based lock ownership validation
- Business unit access control integration

### WebSocket Security
- Uses existing TIP authentication mechanisms
- Session validation on each operation
- Automatic cleanup on session expiry

## Development Guidelines

### Adding New Record Types

1. Update `TipLockIntegrationService.extractRecordContext()`
2. Add state pattern matching
3. Test lock acquisition/release flows

### Custom Conflict Resolution

```typescript
// Implement custom resolution strategy
lockStateService.resolveConflict(recordId, recordType, 'CUSTOM', customData);
```

### Testing

The system includes comprehensive logging and debugging tools:

```typescript
// Enable debug mode in development
if (!environment.production) {
  lockDebugService.enableDebugging();
}
```

## Browser Compatibility

- **Modern Browsers**: Full feature support
- **Legacy Browsers**: Graceful degradation with HTTP polling fallback
- **IndexedDB**: Falls back to localStorage if unavailable
- **WebSocket**: Falls back to HTTP polling if unavailable

## Deployment Considerations

### Server Requirements
- WebSocket support with STOMP protocol
- Redis Pub/Sub for multi-server synchronization
- Session state persistence

### Database Schema
No database changes required - uses existing TIP authentication and session management.

### Configuration
- WebSocket endpoint configuration
- Lock timeout settings
- Debug mode toggle
- Cleanup intervals

## Troubleshooting

### Common Issues

1. **Locks not releasing**: Check browser console for errors, verify WebSocket connection
2. **Cross-tab sync issues**: Verify localStorage permissions and browser settings  
3. **Performance issues**: Check debug metrics and memory usage
4. **Connection issues**: Verify WebSocket endpoint and network connectivity

### Debug Commands

```javascript
// In browser console
window.lockDebugService.enableDebugging();
window.lockDebugService.validateState();
window.lockDebugService.exportDebugData();
```

## Future Enhancements

### Planned Features
- Real-time collaborative editing indicators
- Advanced conflict resolution UI
- Mobile app synchronization
- Audit trail integration
- Performance analytics dashboard

### Extensibility Points
- Custom conflict resolution strategies
- Additional storage backends
- Alternative communication protocols
- Custom notification systems

## Support

For issues or questions:
1. Check browser console logs
2. Enable debug mode for detailed logging  
3. Export debug data for analysis
4. Review state validation results