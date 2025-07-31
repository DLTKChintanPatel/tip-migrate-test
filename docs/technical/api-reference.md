# NC Lock Management API Reference

## Overview

This document provides comprehensive API documentation for the Non-Conformance (NC) Lock Management System. All endpoints require valid authentication and follow RESTful principles.

## Base URL
```
https://your-domain.com/api
```

## Authentication

All API requests require a valid session token or authentication header:
```http
Authorization: Bearer <session-token>
```

## Record Lock Management APIs

### 1. Update Record Lock with New Session

Updates or acquires a record lock for the current user session.

**Endpoint:** `POST /nonconformance/updateRecordLockWithNewSession`

**Request Body:**
```typescript
{
    moduleCode: string;     // Module identifier (e.g., "NC")
    lockSn: number;         // Record serial number to lock
    businessUnit: string;   // Business unit code
    sessionId: string;      // Current session identifier
    userId: string;         // User identifier
}
```

**Response:**
```typescript
{
    success: boolean;
    recordLock?: {
        lockSn: number;
        lockedBy: string;
        lockedByName: string;
        dateLocked: string;
        sessionId: string;
    };
    errorMessage?: string;
    lockStatus?: RecordLockStatusDTO;
}
```

**Example Request:**
```bash
curl -X POST \
  https://your-domain.com/api/nonconformance/updateRecordLockWithNewSession \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "moduleCode": "NC",
    "lockSn": 123456,
    "businessUnit": "MAIN",
    "sessionId": "sess_abc123",
    "userId": "user_001"
  }'
```

**Response Codes:**
- `200 OK`: Lock successfully acquired or updated
- `409 Conflict`: Record locked by another user
- `401 Unauthorized`: Invalid session or authentication
- `400 Bad Request`: Invalid request parameters

### 2. Check Record Lock Status

Retrieves the current lock status for a specific record.

**Endpoint:** `POST /nonconformance/recordLockStatus`

**Request Body:**
```typescript
{
    moduleCode: string;     // Module identifier
    lockSn: number;         // Record serial number
    businessUnit: string;   // Business unit code
    sessionId: string;      // Session identifier
    userId: string;         // User identifier
}
```

**Response:**
```typescript
{
    lockedSn: number;
    lockedBy: string;
    lockedByName: string;
    dateLocked: string;
    recordLockMessage: string;
    isLocked: boolean;
    canOverride: boolean;
    lockExpiration?: string;
}
```

**Example Request:**
```bash
curl -X POST \
  https://your-domain.com/api/nonconformance/recordLockStatus \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "moduleCode": "NC",
    "lockSn": 123456,
    "businessUnit": "MAIN",
    "sessionId": "sess_abc123",
    "userId": "user_001"
  }'
```

### 3. Mass Lock Records

Locks multiple records in a single operation (bulk locking).

**Endpoint:** `POST /nonconformance/massLockRecords`

**Request Body:**
```typescript
{
    moduleCode: string;
    businessUnit: string;
    sessionId: string;
    userId: string;
    recordIds: number[];    // Array of record serial numbers
}
```

**Response:**
```typescript
{
    results: Array<{
        lockSn: number;
        success: boolean;
        lockStatus?: RecordLockStatusDTO;
        errorMessage?: string;
    }>;
    overallSuccess: boolean;
    successCount: number;
    failureCount: number;
}
```

### 4. Release Record Lock

Releases a lock held by the current user.

**Endpoint:** `POST /nonconformance/releaseRecordLock`

**Request Body:**
```typescript
{
    moduleCode: string;
    lockSn: number;
    businessUnit: string;
    sessionId: string;
    userId: string;
}
```

**Response:**
```typescript
{
    success: boolean;
    message: string;
    releasedAt: string;
}
```

## WebSocket API

### Connection Endpoint
```
wss://your-domain.com/ws/recordlock
```

### Authentication
WebSocket connections require authentication via query parameter:
```
wss://your-domain.com/ws/recordlock?token=<session-token>
```

### Message Types

#### 1. Subscribe to Record Lock Updates
```json
{
    "action": "SUBSCRIBE",
    "topic": "NC123456MAIN",
    "moduleCode": "NC",
    "recordId": 123456,
    "businessUnit": "MAIN"
}
```

#### 2. Unsubscribe from Updates
```json
{
    "action": "UNSUBSCRIBE", 
    "topic": "NC123456MAIN"
}
```

#### 3. Lock Status Update (Received)
```json
{
    "type": "LOCK_STATUS_UPDATE",
    "topic": "NC123456MAIN",
    "data": {
        "lockedSn": 123456,
        "lockedBy": "user_002",
        "lockedByName": "John Doe",
        "dateLocked": "2025-07-31T08:45:00Z",
        "eventType": "LOCK_ACQUIRED",
        "recordLockMessage": "Record locked by John Doe on 07/31/2025 08:45:00"
    }
}
```

#### 4. Connection Status
```json
{
    "type": "CONNECTION_STATUS",
    "status": "CONNECTED",
    "timestamp": "2025-07-31T08:45:00Z"
}
```

## Data Transfer Objects (DTOs)

### RecordLockingRequestDTO
```typescript
interface RecordLockingRequestDTO {
    moduleCode: string;         // Module identifier
    lockSn: number;             // Record serial number
    businessUnit: string;       // Business unit code
    sessionId: string;          // Session identifier
    userId: string;             // User identifier
    action?: string;            // Optional action type
    override?: boolean;         // Administrative override flag
}
```

### RecordLockStatusDTO
```typescript
interface RecordLockStatusDTO {
    lockedSn: number;           // Locked record serial number
    lockedBy: string;           // User ID who holds the lock
    lockedByName: string;       // Display name of lock holder
    dateLocked: string;         // ISO timestamp when locked
    recordLockMessage: string;  // Localized message for UI
    isLocked: boolean;          // Current lock status
    canOverride: boolean;       // Whether current user can override
    lockExpiration?: string;    // When lock will expire
    moduleCode: string;         // Module that owns the lock
    businessUnit: string;       // Business unit context
}
```

### MassRecordLockRequestDTO
```typescript
interface MassRecordLockRequestDTO {
    moduleCode: string;
    businessUnit: string;
    sessionId: string;
    userId: string;
    recordIds: number[];        // Array of records to lock
    timeout?: number;           // Lock timeout in seconds
}
```

## Error Handling

### Standard Error Response Format
```typescript
{
    success: false;
    errorCode: string;
    errorMessage: string;
    details?: any;
    timestamp: string;
}
```

### Common Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| `LOCK_CONFLICT` | Record locked by another user | 409 |
| `INVALID_SESSION` | Session expired or invalid | 401 |
| `RECORD_NOT_FOUND` | Specified record doesn't exist | 404 |
| `PERMISSION_DENIED` | User lacks required permissions | 403 |
| `INVALID_REQUEST` | Malformed request data | 400 |
| `SERVER_ERROR` | Internal server error | 500 |
| `LOCK_EXPIRED` | Lock has expired | 410 |
| `MAX_LOCKS_EXCEEDED` | User has too many active locks | 429 |

## Rate Limiting

API endpoints are rate-limited to prevent abuse:
- **Lock Operations**: 60 requests per minute per user
- **Status Checks**: 120 requests per minute per user
- **WebSocket Connections**: 5 concurrent connections per user

Rate limit headers are included in responses:
```http
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1627785600
```

## Monitoring Endpoints

### Health Check
**Endpoint:** `GET /health/recordlock`

**Response:**
```json
{
    "status": "healthy",
    "version": "1.0.0",
    "uptime": 86400,
    "checks": {
        "database": "healthy",
        "redis": "healthy",
        "websocket": "healthy"
    }
}
```

### Metrics
**Endpoint:** `GET /metrics/recordlock`

**Response:**
```json
{
    "activeLocks": 150,
    "locksAcquiredToday": 1200,
    "lockConflicts": 25,
    "averageResponseTime": 120,
    "websocketConnections": 45
}
```

## Testing

### Test Endpoints (Development Only)

#### Create Test Lock
```
POST /test/recordlock/create
```

#### Clear All Locks
```
POST /test/recordlock/clear
```

#### Simulate Lock Conflict
```
POST /test/recordlock/conflict/{recordId}
```

## SDK Examples

### JavaScript/TypeScript
```typescript
import { RecordLockClient } from '@tipqa/recordlock-client';

const client = new RecordLockClient({
    baseUrl: 'https://your-domain.com/api',
    authToken: 'your-session-token'
});

// Acquire lock
const lockResult = await client.acquireLock({
    moduleCode: 'NC',
    lockSn: 123456,
    businessUnit: 'MAIN'
});

// Check status
const status = await client.checkLockStatus({
    moduleCode: 'NC', 
    lockSn: 123456,
    businessUnit: 'MAIN'
});

// Subscribe to updates
client.onLockUpdate((update) => {
    console.log('Lock status changed:', update);
});
```

### Java
```java
RecordLockService lockService = new RecordLockService(baseUrl, authToken);

RecordLockingRequestDTO request = new RecordLockingRequestDTO();
request.setModuleCode("NC");
request.setLockSn(123456);
request.setBusinessUnit("MAIN");

RecordLockStatusDTO status = lockService.acquireLock(request);
```

## Changelog

### Version 1.0.0
- Initial API release
- Basic lock acquire/release functionality
- WebSocket real-time updates

### Version 1.1.0
- Added mass lock operations
- Improved error handling
- Rate limiting implementation

### Version 1.2.0
- Enhanced monitoring endpoints
- SDK client libraries
- Lock expiration features