# NC Lock Management Code Architecture Guide

## Overview

This guide provides developers with comprehensive information about the codebase architecture, design patterns, and implementation details of the Non-Conformance (NC) Lock Management system.

## Project Structure

### Frontend Architecture (Angular)

```
src/sm_client/app/
├── interfaces/
│   └── RecordLock.interface.ts          # Core lock interface definition
├── components/
│   └── nonconformance/                  # NC-specific components
│       ├── nonconformance.component.ts  # Main NC component
│       ├── nonconformanceCommon.controller.ts # Shared lock logic
│       ├── nc[Phase]/                   # Phase-specific components
│       │   ├── ncIdentification/
│       │   ├── ncDiscrepancy/
│       │   ├── ncDisposition/
│       │   └── ncClosure/
│       └── nc-subscription/             # WebSocket subscription component
├── utils/
│   └── recordLockUtils.ts              # Lock utility functions
├── common/
│   └── dataservice/
│       └── dto/                        # Data Transfer Objects
│           ├── recordLockingRequestDTO.model.ts
│           ├── recordLockStatusDTO.model.ts
│           └── massRecordLockRequestDTO.model.ts
└── services/
    └── nonconformance.service.ts       # HTTP service layer
```

### Backend Architecture (Java)

```
src/main/java/com/tipqa/
├── recordlock/
│   ├── controller/
│   │   ├── RecordLockController.java   # REST endpoints
│   │   └── WebSocketController.java    # WebSocket endpoints
│   ├── service/
│   │   ├── RecordLockService.java      # Business logic
│   │   ├── RedisService.java           # Redis operations
│   │   └── NotificationService.java    # Push notifications
│   ├── model/
│   │   ├── RecordLock.java             # Entity model
│   │   ├── RecordLockStatus.java       # Status enumeration
│   │   └── LockSubscription.java       # WebSocket subscription
│   ├── dto/
│   │   ├── RecordLockRequestDTO.java   # Request DTOs
│   │   └── RecordLockResponseDTO.java  # Response DTOs
│   ├── repository/
│   │   └── RecordLockRepository.java   # Data access layer
│   └── config/
│       ├── WebSocketConfig.java        # WebSocket configuration
│       └── RedisConfig.java            # Redis configuration
```

## Core Components

### 1. RecordLock Interface (TypeScript)

The central interface that defines the contract for all record locking operations:

```typescript
export interface RecordLock {
    lockedSn: number;                    // Serial number of locked record
    recordLockStatusMessage: string;     // User-facing status message
    lockedByOther: boolean;              // True if locked by another user
    topicSubscribers: any[];             // WebSocket subscribers array
    readonly recordLockModuleCode: string; // Module identifier (e.g., "NC")

    // Core methods that must be implemented
    setScreenReadOnly(): void;           // Lock UI for editing
    resetEditFlags(): void;              // Clear edit state flags
    refreshSelectedRecord(): void;       // Reload data from server
}
```

**Implementation Notes:**
- Implemented by main component classes (e.g., `NonconformanceComponent`)
- Provides standardized interface for lock management across modules
- Read-only `recordLockModuleCode` ensures module identity consistency

### 2. NonconformanceCommon Controller

Shared logic for lock management across all NC phases:

```typescript
export class NonconformanceCommonController implements RecordLock {
    // Lock state management
    recordLockIsProcessing: boolean = false;
    
    constructor(
        protected nonconformanceService: NonconformanceService,
        protected vari: any,
        protected domain: NonconformanceDomain
    ) {}

    // Automatic lock acquisition when record changes
    public lockNcIfNeeded(ncRecord: ExtendedNonconformanceDTO): void {
        if (this.domain.lockedNcsn != ncRecord.ncsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            this.lockNc(ncRecord.ncsn).finally(() => {
                this.recordLockIsProcessing = false;
            });
        }
    }

    // Core lock acquisition method
    public lockNc(ncsn: number): Promise<RecordLockStatusDTO> {
        return this.checkRecordLockStatus(ncsn).then(data => {
            if (data.isLocked && !data.lockedByCurrentUser) {
                // Record locked by another user
                this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                this.handleLockConflict(data);
                return data;
            } else if (data.canRefreshLock) {
                // Update existing lock with new session
                return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                    this.updateLockStatus(ncsn, false);
                    return data;
                });
            } else {
                // Can acquire new lock
                this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                this.updateLockStatus(ncsn, data.isLocked && !data.lockedByCurrentUser);
                return data;
            }
        });
    }

    // WebSocket notification handling
    public handleRecordLockForSameUserOnNotificationArrived(
        data: RecordLockStatusDTO, 
        moduleCode: string, 
        options: any
    ): void {
        let message = generateRecordLockInfoMessage(this.vari, data);
        this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
        
        if (data.requiresUserAction) {
            this.showLockConflictDialog(data, options);
        }
        
        this.updateLockStatus(data.lockedSn, data.lockedByOther);
    }
}
```

### 3. Record Lock Utilities

Utility functions for lock message generation and topic management:

```typescript
// recordLockUtils.ts

export type RecordLockInfo = { 
    recordLockMessage?: string; 
    lockedBy?: string; 
    lockedByName?: string; 
    dateLocked?: string|Date; 
}

// Generate user-friendly lock status messages
export function generateRecordLockInfoMessage<T extends RecordLockInfo>(
    vari: any, 
    recordLockInfoObj: T
): string {
    let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) 
        ? getVariMessage(vari, recordLockInfoObj.recordLockMessage) 
        : vari[0].RECORD_LOCK_INFO_MESSAGE;
    
    // Replace placeholders with actual values
    message = message.replace('%1%', recordLockInfoObj.lockedBy);
    message = message.replace('%2%', recordLockInfoObj.lockedByName);
    message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

    return message;
}

// Create Redis pub/sub topic names
export function createRecordLockSubscriptionTopic(
    moduleName: string, 
    uniqueIdentifier: number, 
    businessUnit: string
): string {
    return moduleName + uniqueIdentifier + businessUnit;
}
```

### 4. Backend Service Layer (Java)

#### RecordLockService.java
```java
@Service
@Transactional
public class RecordLockService {
    
    @Autowired
    private RecordLockRepository recordLockRepository;
    
    @Autowired
    private RedisService redisService;
    
    @Autowired
    private NotificationService notificationService;

    // Acquire or update record lock
    public RecordLockResponseDTO acquireLock(RecordLockRequestDTO request) {
        try {
            // Check for existing lock
            Optional<RecordLock> existingLock = recordLockRepository
                .findByModuleCodeAndRecordSnAndBusinessUnit(
                    request.getModuleCode(), 
                    request.getRecordSn(), 
                    request.getBusinessUnit()
                );

            if (existingLock.isPresent()) {
                return handleExistingLock(existingLock.get(), request);
            } else {
                return createNewLock(request);
            }
        } catch (Exception e) {
            logger.error("Error acquiring lock for record {}: {}", request.getRecordSn(), e.getMessage());
            throw new RecordLockException("Failed to acquire lock", e);
        }
    }

    // Handle existing lock scenarios
    private RecordLockResponseDTO handleExistingLock(RecordLock existingLock, RecordLockRequestDTO request) {
        if (existingLock.isExpired()) {
            // Clean up expired lock
            recordLockRepository.delete(existingLock);
            redisService.removeLock(existingLock);
            return createNewLock(request);
        }
        
        if (existingLock.getLockedBy().equals(request.getUserId())) {
            // Same user, update session
            existingLock.updateSession(request.getSessionId());
            existingLock.extendExpiration();
            recordLockRepository.save(existingLock);
            redisService.updateLock(existingLock);
            return RecordLockResponseDTO.success(existingLock);
        } else {
            // Locked by different user
            return RecordLockResponseDTO.conflict(existingLock);
        }
    }

    // Create new lock
    private RecordLockResponseDTO createNewLock(RecordLockRequestDTO request) {
        RecordLock newLock = RecordLock.builder()
            .moduleCode(request.getModuleCode())
            .recordSn(request.getRecordSn())
            .businessUnit(request.getBusinessUnit())
            .lockedBy(request.getUserId())
            .lockedByName(request.getUserName())
            .sessionId(request.getSessionId())
            .dateLocked(LocalDateTime.now())
            .expirationTime(calculateExpiration())
            .lockStatus(LockStatus.ACTIVE)
            .build();

        recordLockRepository.save(newLock);
        redisService.storeLock(newLock);
        
        // Notify other users
        notificationService.broadcastLockAcquired(newLock);
        
        return RecordLockResponseDTO.success(newLock);
    }
}
```

#### RedisService.java
```java
@Service
public class RedisService {
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    private static final String LOCK_PREFIX = "lock:";
    private static final String PUBSUB_CHANNEL = "lock_record";

    // Store lock in Redis for fast access
    public void storeLock(RecordLock lock) {
        String key = buildLockKey(lock);
        Map<String, Object> lockData = Map.of(
            "lockedBy", lock.getLockedBy(),
            "lockedByName", lock.getLockedByName(),
            "dateLocked", lock.getDateLocked().toString(),
            "expirationTime", lock.getExpirationTime().toString(),
            "sessionId", lock.getSessionId()
        );
        
        redisTemplate.opsForHash().putAll(key, lockData);
        redisTemplate.expire(key, Duration.ofMinutes(lock.getTimeoutMinutes()));
    }

    // Publish lock event to all WebSocket servers
    public void publishLockEvent(RecordLock lock, LockEventType eventType) {
        LockEvent event = LockEvent.builder()
            .eventType(eventType)
            .moduleCode(lock.getModuleCode())
            .recordSn(lock.getRecordSn())
            .businessUnit(lock.getBusinessUnit())
            .lockedBy(lock.getLockedBy())
            .lockedByName(lock.getLockedByName())
            .timestamp(LocalDateTime.now())
            .build();

        redisTemplate.convertAndSend(PUBSUB_CHANNEL, event);
    }

    // Build Redis key for lock
    private String buildLockKey(RecordLock lock) {
        return LOCK_PREFIX + lock.getModuleCode() + ":" + 
               lock.getRecordSn() + ":" + lock.getBusinessUnit();
    }
}
```

## Design Patterns

### 1. Observer Pattern (WebSocket Notifications)

The system uses the Observer pattern for real-time lock status updates:

```typescript
// WebSocket subscription management
export class NcSubscriptionComponent {
    private subscriptions: Map<string, Subscription> = new Map();

    // Subscribe to lock updates for specific record
    subscribeToRecordLock(moduleCode: string, recordSn: number, businessUnit: string): void {
        const topic = createRecordLockSubscriptionTopic(moduleCode, recordSn, businessUnit);
        
        const subscription = this.webSocketService.subscribe(topic)
            .subscribe((lockEvent: LockEvent) => {
                this.handleLockUpdate(lockEvent);
            });

        this.subscriptions.set(topic, subscription);
    }

    // Handle incoming lock status updates
    private handleLockUpdate(lockEvent: LockEvent): void {
        // Notify all observers (UI components) of lock status change
        this.lockUpdateSubject.next(lockEvent);
    }
}
```

### 2. Strategy Pattern (Conflict Resolution)

Different strategies for handling lock conflicts:

```typescript
// Conflict resolution strategies
interface ConflictResolutionStrategy {
    resolve(conflictData: LockConflictData): Promise<ConflictResolution>;
}

class MergeChangesStrategy implements ConflictResolutionStrategy {
    async resolve(conflictData: LockConflictData): Promise<ConflictResolution> {
        // Merge user's changes with current data
        const mergedData = await this.mergeChanges(
            conflictData.userChanges, 
            conflictData.currentData
        );
        return { action: 'MERGE', data: mergedData };
    }
}

class TakeLatestStrategy implements ConflictResolutionStrategy {
    async resolve(conflictData: LockConflictData): Promise<ConflictResolution> {
        // Use the latest version from server
        return { action: 'ACCEPT_LATEST', data: conflictData.currentData };
    }
}

class KeepUserChangesStrategy implements ConflictResolutionStrategy {
    async resolve(conflictData: LockConflictData): Promise<ConflictResolution> {
        // Keep user's changes, overwrite server data
        return { action: 'KEEP_MINE', data: conflictData.userChanges };
    }
}
```

### 3. Factory Pattern (Lock Message Generation)

Factory for creating localized lock messages:

```typescript
export class LockMessageFactory {
    
    static createLockMessage(
        messageType: LockMessageType, 
        lockInfo: RecordLockInfo, 
        locale: string = 'en'
    ): string {
        switch (messageType) {
            case LockMessageType.LOCKED_BY_OTHER:
                return this.createLockedByOtherMessage(lockInfo, locale);
            case LockMessageType.LOCK_ACQUIRED:
                return this.createLockAcquiredMessage(lockInfo, locale);
            case LockMessageType.LOCK_CONFLICT:
                return this.createLockConflictMessage(lockInfo, locale);
            default:
                return this.createGenericMessage(lockInfo, locale);
        }
    }

    private static createLockedByOtherMessage(lockInfo: RecordLockInfo, locale: string): string {
        const template = this.getMessageTemplate('LOCKED_BY_OTHER', locale);
        return template
            .replace('{userName}', lockInfo.lockedByName)
            .replace('{dateTime}', this.formatDateTime(lockInfo.dateLocked, locale));
    }
}
```

## Data Flow Architecture

### Lock Acquisition Flow

```mermaid
sequenceDiagram
    participant UI as User Interface
    participant AC as Angular Component
    participant AS as Angular Service
    participant BE as Backend Service
    participant DB as Database
    participant RD as Redis
    participant WS as WebSocket

    UI->>AC: User opens NC record
    AC->>AC: Check if lock needed
    AC->>AS: Request lock acquisition
    AS->>BE: POST /recordLock/acquire
    BE->>DB: Check existing locks
    alt No existing lock
        BE->>DB: Create new lock
        BE->>RD: Store lock in Redis
        BE->>WS: Publish lock event
        BE->>AS: Return success
    else Lock exists
        BE->>AS: Return conflict
    end
    AS->>AC: Return lock status
    AC->>UI: Update UI state
    WS->>AC: Broadcast to other users
```

### Real-time Update Flow

```mermaid
sequenceDiagram
    participant U1 as User 1 Browser
    participant U2 as User 2 Browser
    participant WS1 as WebSocket Server 1
    participant WS2 as WebSocket Server 2
    participant RD as Redis Pub/Sub
    participant BE as Backend Service

    U1->>WS1: Acquire lock for NC-123
    WS1->>BE: Process lock request
    BE->>RD: Publish lock event
    RD->>WS1: Receive lock event
    RD->>WS2: Receive lock event
    WS1->>U1: Confirm lock acquired
    WS2->>U2: Notify lock unavailable
```

## Error Handling Architecture

### Hierarchical Error Handling

```typescript
// Error hierarchy for lock management
export abstract class LockError extends Error {
    abstract readonly errorCode: string;
    abstract readonly userMessage: string;
    abstract readonly severity: ErrorSeverity;
}

export class LockConflictError extends LockError {
    readonly errorCode = 'LOCK_CONFLICT';
    readonly userMessage = 'This record is being edited by another user';
    readonly severity = ErrorSeverity.WARNING;
    
    constructor(public readonly conflictDetails: LockConflictDetails) {
        super('Lock conflict detected');
    }
}

export class LockExpiredError extends LockError {
    readonly errorCode = 'LOCK_EXPIRED';
    readonly userMessage = 'Your editing session has expired';
    readonly severity = ErrorSeverity.INFO;
}

export class LockSystemError extends LockError {
    readonly errorCode = 'LOCK_SYSTEM_ERROR';
    readonly userMessage = 'Unable to process lock request. Please try again.';
    readonly severity = ErrorSeverity.ERROR;
}
```

### Error Recovery Mechanisms

```typescript
export class LockErrorHandler {
    
    static handleLockError(error: LockError, context: LockContext): Promise<LockRecoveryResult> {
        switch (error.errorCode) {
            case 'LOCK_CONFLICT':
                return this.handleLockConflict(error as LockConflictError, context);
            case 'LOCK_EXPIRED':
                return this.handleLockExpired(error as LockExpiredError, context);
            case 'LOCK_SYSTEM_ERROR':
                return this.handleSystemError(error as LockSystemError, context);
            default:
                return this.handleGenericError(error, context);
        }
    }

    private static async handleLockConflict(
        error: LockConflictError, 
        context: LockContext
    ): Promise<LockRecoveryResult> {
        // Show conflict resolution dialog
        const resolution = await this.showConflictDialog(error.conflictDetails);
        
        switch (resolution.action) {
            case 'WAIT':
                return this.waitForLockRelease(context);
            case 'FORCE_OVERRIDE':
                return this.forceOverrideLock(context);
            case 'VIEW_READONLY':
                return this.switchToReadOnlyMode(context);
            default:
                return { success: false, action: 'CANCEL' };
        }
    }
}
```

## Performance Optimization

### Caching Strategy

```typescript
export class LockCacheService {
    private lockStatusCache = new Map<string, CachedLockStatus>();
    private readonly CACHE_TTL = 30000; // 30 seconds

    // Get lock status with caching
    async getLockStatus(moduleCode: string, recordSn: number, businessUnit: string): Promise<RecordLockStatusDTO> {
        const cacheKey = `${moduleCode}-${recordSn}-${businessUnit}`;
        const cached = this.lockStatusCache.get(cacheKey);

        if (cached && !this.isCacheExpired(cached)) {
            return cached.status;
        }

        // Fetch from server and cache result
        const status = await this.fetchLockStatusFromServer(moduleCode, recordSn, businessUnit);
        this.lockStatusCache.set(cacheKey, {
            status,
            timestamp: Date.now()
        });

        return status;
    }

    private isCacheExpired(cached: CachedLockStatus): boolean {
        return Date.now() - cached.timestamp > this.CACHE_TTL;
    }
}
```

### Connection Pooling

```java
// Redis connection pool configuration
@Configuration
public class RedisPoolConfig {
    
    @Bean
    public JedisPoolConfig jedisPoolConfig() {
        JedisPoolConfig poolConfig = new JedisPoolConfig();
        poolConfig.setMaxTotal(50);        // Maximum connections
        poolConfig.setMaxIdle(20);         // Maximum idle connections
        poolConfig.setMinIdle(5);          // Minimum idle connections
        poolConfig.setMaxWaitMillis(5000); // Maximum wait time
        poolConfig.setTestOnBorrow(true);  // Validate connections
        poolConfig.setTestOnReturn(true);
        return poolConfig;
    }

    @Bean
    public JedisConnectionFactory jedisConnectionFactory() {
        RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
        config.setHostName("redis-server");
        config.setPort(6379);
        config.setPassword("password");
        
        return new JedisConnectionFactory(config);
    }
}
```

## Testing Architecture

### Unit Testing Patterns

```typescript
// Lock service unit tests
describe('RecordLockService', () => {
    let service: RecordLockService;
    let mockRedisService: jasmine.SpyObj<RedisService>;
    let mockNotificationService: jasmine.SpyObj<NotificationService>;

    beforeEach(() => {
        const redisSpy = jasmine.createSpyObj('RedisService', ['storeLock', 'removeLock', 'publishEvent']);
        const notificationSpy = jasmine.createSpyObj('NotificationService', ['broadcastLockAcquired']);

        TestBed.configureTestingModule({
            providers: [
                RecordLockService,
                { provide: RedisService, useValue: redisSpy },
                { provide: NotificationService, useValue: notificationSpy }
            ]
        });

        service = TestBed.inject(RecordLockService);
        mockRedisService = TestBed.inject(RedisService) as jasmine.SpyObj<RedisService>;
        mockNotificationService = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;
    });

    describe('acquireLock', () => {
        it('should acquire lock when record is available', async () => {
            // Arrange
            const request = createMockLockRequest();
            mockRedisService.storeLock.and.returnValue(Promise.resolve());
            mockNotificationService.broadcastLockAcquired.and.returnValue(Promise.resolve());

            // Act
            const result = await service.acquireLock(request);

            // Assert
            expect(result.success).toBe(true);
            expect(mockRedisService.storeLock).toHaveBeenCalledWith(jasmine.any(RecordLock));
            expect(mockNotificationService.broadcastLockAcquired).toHaveBeenCalled();
        });

        it('should return conflict when record is locked by another user', async () => {
            // Arrange
            const request = createMockLockRequest();
            const existingLock = createMockExistingLock('other_user');
            spyOn(service, 'findExistingLock').and.returnValue(Promise.resolve(existingLock));

            // Act
            const result = await service.acquireLock(request);

            // Assert
            expect(result.success).toBe(false);
            expect(result.errorCode).toBe('LOCK_CONFLICT');
            expect(result.conflictDetails).toBeDefined();
        });
    });
});
```

### Integration Testing

```java
// Integration test for lock system
@SpringBootTest
@TestPropertySource(locations = "classpath:test.properties")
public class RecordLockIntegrationTest {
    
    @Autowired
    private RecordLockService recordLockService;
    
    @Autowired
    private TestRedisTemplate redisTemplate;
    
    @Test
    @Transactional
    public void testConcurrentLockAcquisition() throws InterruptedException {
        // Test concurrent lock attempts
        CountDownLatch latch = new CountDownLatch(2);
        AtomicInteger successCount = new AtomicInteger(0);
        AtomicInteger conflictCount = new AtomicInteger(0);

        // Create two threads trying to lock the same record
        Runnable lockAttempt = () -> {
            try {
                RecordLockRequestDTO request = createTestRequest();
                RecordLockResponseDTO response = recordLockService.acquireLock(request);
                
                if (response.isSuccess()) {
                    successCount.incrementAndGet();
                } else {
                    conflictCount.incrementAndGet();
                }
            } finally {
                latch.countDown();
            }
        };

        new Thread(lockAttempt).start();
        new Thread(lockAttempt).start();

        latch.await(5, TimeUnit.SECONDS);

        // Verify only one lock succeeded, one failed
        assertEquals(1, successCount.get());
        assertEquals(1, conflictCount.get());
    }
}
```

This architecture guide provides developers with the knowledge needed to understand, maintain, and extend the NC Lock Management system effectively.