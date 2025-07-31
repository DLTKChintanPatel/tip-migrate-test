# NC Lock Management System Architecture

## Overview

The Non-Conformance (NC) Lock Management System implements a distributed record locking mechanism to prevent data loss when multiple users simultaneously edit the same NC record. This document describes the system architecture, components, and integration patterns.

## Problem Statement

The system addresses critical data integrity issues that occur when:
- Multiple users open the same NC record simultaneously
- Users have multiple browser sessions/tabs open for the same NC
- One user overwrites another user's changes during concurrent editing

**Example Scenario:**
1. User 1 opens NC-123, enters identification info, saves and advances to Discrepancy phase
2. User 2 opens NC-123 in Discrepancy phase, enters discrepancy details and saves
3. User 1 (still viewing outdated Discrepancy phase) makes changes and saves
4. **Result:** User 2's changes are completely lost

## Proposed Solution Architecture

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

## Component Architecture

### 1. Client-Side Components

#### Angular Client Structure
```
src/sm_client/app/
├── interfaces/
│   └── RecordLock.interface.ts          # Core record lock interface
├── components/
│   └── nonconformance/
│       ├── nonconformance.component.ts   # Main NC component
│       ├── nonconformanceCommon.controller.ts # Shared lock logic
│       └── [phase-components]/           # NC workflow phases
├── utils/
│   └── recordLockUtils.ts               # Lock utility functions
└── common/dataservice/dto/
    ├── recordLockingRequestDTO.model.ts  # Request DTOs
    └── recordLockStatusDTO.model.ts      # Status DTOs
```

#### Record Lock Interface
```typescript
export interface RecordLock {
    lockedSn: number;                    // Serial number of locked record
    recordLockStatusMessage: string;     // User-facing status message
    lockedByOther: boolean;              // True if locked by another user
    topicSubscribers: any[];             // WebSocket subscribers
    readonly recordLockModuleCode: string; // Module identifier (e.g., "NC")

    setScreenReadOnly(): void;           // Lock UI for editing
    resetEditFlags(): void;              // Clear edit state
    refreshSelectedRecord(): void;       // Reload data from server
}
```

### 2. Server-Side Architecture

#### WebSocket Server Components
- **Load Balancer**: Distributes client connections across multiple WebSocket servers
- **WebSocket Servers**: Handle real-time communication with clients
- **Redis Pub/Sub Broker**: Synchronizes lock events across all servers

#### Record Locking Flow
1. **Lock Request**: Client requests lock for NC record
2. **Lock Validation**: Server checks current lock status
3. **Lock Acquisition**: If available, lock is granted to requesting user
4. **Broadcast**: Lock event is published to Redis channel `lock_record`
5. **Notification**: All connected clients receive lock status updates
6. **UI Update**: Clients update interface based on lock status

### 3. Data Transfer Objects (DTOs)

#### RecordLockingRequestDTO
```typescript
{
    moduleCode: string;     // "NC" for Non-Conformance
    lockSn: number;         // Record serial number
    businessUnit: string;   // Business unit identifier
    sessionId: string;      // User session identifier
    userId: string;         // User identifier
}
```

#### RecordLockStatusDTO
```typescript
{
    lockedSn: number;           // Locked record SN
    lockedBy: string;           // User who holds the lock
    lockedByName: string;       // Display name of lock holder
    dateLocked: Date;           // When lock was acquired
    recordLockMessage: string;  // Localized status message
    isLocked: boolean;          // Lock status
    canOverride: boolean;       // Whether user can override lock
}
```

## Integration Points

### 1. WebSocket Integration
- **Connection Management**: Each client maintains persistent WebSocket connection
- **Topic Subscription**: Clients subscribe to record-specific topics using pattern:
  ```
  {moduleCode}{uniqueIdentifier}{businessUnit}
  ```
  Example: `NC123456MAIN` for NC record 123456 in MAIN business unit

### 2. Redis Pub/Sub Integration
- **Channel**: `lock_record`
- **Message Format**: JSON containing lock status and affected record information
- **Scalability**: Supports multiple WebSocket server instances

### 3. Database Integration
- **Lock Table**: Stores active lock information
- **Lock Timeout**: Automatic cleanup of expired locks
- **Audit Trail**: Tracks lock acquisition and release events

## API Endpoints

### Record Lock Management
```
POST /api/nonconformance/updateRecordLockWithNewSession
- Purpose: Acquire or update record lock
- Request: RecordLockingRequestDTO
- Response: RecordLockStatusDTO

POST /api/nonconformance/recordLockStatus  
- Purpose: Check current lock status
- Request: RecordLockingRequestDTO
- Response: RecordLockStatusDTO

POST /api/nonconformance/massLockRecords
- Purpose: Lock multiple records (bulk operation)
- Request: MassRecordLockRequestDTO
- Response: Array<RecordLockStatusDTO>
```

## Real-Time Synchronization

### Lock Event Broadcasting
1. **Event Types**:
   - `LOCK_ACQUIRED`: Record locked by user
   - `LOCK_RELEASED`: Record unlocked
   - `LOCK_EXPIRED`: Lock timeout occurred
   - `LOCK_OVERRIDE`: Administrative override

2. **Event Flow**:
   ```
   Client Action → WebSocket Server → Redis Pub/Sub → All WebSocket Servers → All Clients
   ```

3. **Client Handling**:
   - Receive lock status updates via WebSocket
   - Update UI to reflect current lock state
   - Show warning messages for lock conflicts
   - Prevent/allow editing based on lock status

## Security Considerations

### Authentication & Authorization
- Lock operations require valid user session
- Users can only release their own locks (unless administrative override)
- Business unit isolation prevents cross-unit lock conflicts

### Session Management
- Lock automatically released on session timeout
- Prevents zombie locks from disconnected clients
- Session validation on all lock operations

## Performance Considerations

### Scalability
- Redis Pub/Sub handles high-volume message distribution
- WebSocket connection pooling reduces resource usage
- Lock status caching minimizes database queries

### Optimization
- Lazy loading of lock status information
- Debounced lock status checks to prevent API flooding
- Efficient topic subscription management

## Error Handling

### Common Error Scenarios
1. **Lock Conflict**: Another user holds the lock
2. **Session Timeout**: User session expired during lock operation
3. **Network Issues**: WebSocket connection lost
4. **Server Unavailable**: Backend service temporarily down

### Recovery Mechanisms
- Automatic retry logic for transient failures
- Graceful degradation when real-time features unavailable
- User notification system for lock conflicts
- Manual lock override for administrators

## Monitoring & Observability

### Key Metrics
- Active lock count per module
- Lock acquisition/release rates
- Lock conflict frequency
- WebSocket connection health
- Redis Pub/Sub message volume

### Logging
- All lock operations logged with user/timestamp
- Lock conflict events tracked for analysis
- Performance metrics collected for optimization

## Technology Stack

### Frontend
- **Angular**: Client-side framework
- **TypeScript**: Type-safe development
- **WebSocket**: Real-time communication
- **RxJS**: Reactive programming for real-time updates

### Backend
- **Java**: Server-side business logic
- **WebSocket**: Real-time communication protocol
- **Redis**: Message broker and caching
- **Spring Framework**: Dependency injection and services

### Infrastructure
- **Load Balancer**: High availability and scaling
- **Redis Cluster**: Message broker redundancy
- **Database**: Persistent lock storage

This architecture ensures data integrity while providing a seamless user experience in multi-user environments.