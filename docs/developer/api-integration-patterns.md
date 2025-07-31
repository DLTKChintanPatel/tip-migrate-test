# NC Lock Management API Integration Patterns

## Overview

This guide provides developers with proven patterns and best practices for integrating with the NC Lock Management API. It includes code examples, error handling strategies, and performance optimization techniques.

## Integration Patterns

### 1. Basic Lock Acquisition Pattern

The fundamental pattern for acquiring and managing record locks:

```typescript
class RecordLockManager {
    private lockCache = new Map<string, LockInfo>();
    
    async acquireLock(moduleCode: string, recordSn: number, businessUnit: string): Promise<LockResult> {
        const lockKey = `${moduleCode}-${recordSn}-${businessUnit}`;
        
        try {
            // Check cache first to avoid unnecessary API calls
            const cachedLock = this.lockCache.get(lockKey);
            if (cachedLock && this.isLockValid(cachedLock)) {
                return { success: true, lockInfo: cachedLock };
            }

            // Request lock from server
            const request: RecordLockingRequestDTO = {
                moduleCode,
                lockSn: recordSn,
                businessUnit,
                sessionId: this.sessionService.getSessionId(),
                userId: this.userService.getCurrentUserId()
            };

            const response = await this.httpClient.post<RecordLockResponseDTO>(
                '/api/nonconformance/updateRecordLockWithNewSession',
                request
            ).toPromise();

            if (response.success) {
                // Cache successful lock
                const lockInfo = this.createLockInfo(response.recordLock);
                this.lockCache.set(lockKey, lockInfo);
                
                // Subscribe to real-time updates
                this.subscribeToLockUpdates(lockKey);
                
                return { success: true, lockInfo };
            } else {
                return { success: false, error: response.errorMessage };
            }

        } catch (error) {
            return this.handleLockError(error, lockKey);
        }
    }

    private isLockValid(lockInfo: LockInfo): boolean {
        const now = Date.now();
        const lockAge = now - lockInfo.acquiredAt;
        const maxAge = 5 * 60 * 1000; // 5 minutes
        
        return lockAge < maxAge && lockInfo.status === 'ACTIVE';
    }
}
```

### 2. Reactive Lock Status Pattern

Pattern for handling real-time lock status updates:

```typescript
class ReactiveLockService {
    private lockStatusSubject = new BehaviorSubject<Map<string, LockStatus>>(new Map());
    
    // Observable stream of lock status updates
    public lockStatus$ = this.lockStatusSubject.asObservable();
    
    constructor(private webSocketService: WebSocketService) {
        this.initializeLockSubscriptions();
    }

    private initializeLockSubscriptions(): void {
        // Subscribe to WebSocket lock events
        this.webSocketService.on('LOCK_STATUS_UPDATE')
            .pipe(
                map(event => this.parseLockEvent(event)),
                filter(lockUpdate => lockUpdate !== null),
                distinctUntilChanged((a, b) => a.lockKey === b.lockKey && a.status === b.status)
            )
            .subscribe(lockUpdate => {
                this.updateLockStatus(lockUpdate);
            });
    }

    // Watch lock status for specific record
    watchLockStatus(moduleCode: string, recordSn: number, businessUnit: string): Observable<LockStatus> {
        const lockKey = `${moduleCode}-${recordSn}-${businessUnit}`;
        
        return this.lockStatus$.pipe(
            map(statusMap => statusMap.get(lockKey)),
            filter(status => status !== undefined),
            distinctUntilChanged()
        );
    }

    // Reactive lock acquisition with automatic retry
    acquireLockReactive(moduleCode: string, recordSn: number, businessUnit: string): Observable<LockResult> {
        return defer(() => this.attemptLockAcquisition(moduleCode, recordSn, businessUnit))
            .pipe(
                retryWhen(errors => 
                    errors.pipe(
                        scan((retryCount, error) => {
                            if (retryCount >= 3 || !this.isRetryableError(error)) {
                                throw error;
                            }
                            return retryCount + 1;
                        }, 0),
                        delay(1000) // Wait 1 second between retries
                    )
                ),
                catchError(error => of({ success: false, error: error.message }))
            );
    }
}
```

### 3. Bulk Lock Operation Pattern

Efficient pattern for managing multiple locks simultaneously:

```typescript
class BulkLockManager {
    private readonly MAX_CONCURRENT_REQUESTS = 5;
    
    async acquireMultipleLocks(requests: LockRequest[]): Promise<BulkLockResult> {
        const results: LockResult[] = [];
        const errors: LockError[] = [];
        
        // Process requests in batches to avoid overwhelming the server
        const batches = this.createBatches(requests, this.MAX_CONCURRENT_REQUESTS);
        
        for (const batch of batches) {
            const batchPromises = batch.map(request => 
                this.acquireSingleLock(request)
                    .catch(error => ({ success: false, error, request }))
            );
            
            const batchResults = await Promise.all(batchPromises);
            
            batchResults.forEach(result => {
                if (result.success) {
                    results.push(result);
                } else {
                    errors.push(result.error);
                }
            });
        }
        
        return {
            successful: results,
            failed: errors,
            totalRequested: requests.length,
            successCount: results.length,
            failureCount: errors.length
        };
    }

    // Use the mass lock API for better performance
    async acquireMassLocks(moduleCode: string, recordIds: number[], businessUnit: string): Promise<MassLockResult> {
        const request: MassRecordLockRequestDTO = {
            moduleCode,
            businessUnit,
            sessionId: this.sessionService.getSessionId(),
            userId: this.userService.getCurrentUserId(),
            recordIds
        };

        try {
            const response = await this.httpClient.post<MassLockResponseDTO>(
                '/api/nonconformance/massLockRecords',
                request
            ).toPromise();

            return this.processMassLockResponse(response);
        } catch (error) {
            throw new MassLockError('Failed to acquire mass locks', error);
        }
    }

    private createBatches<T>(items: T[], batchSize: number): T[][] {
        const batches: T[][] = [];
        for (let i = 0; i < items.length; i += batchSize) {
            batches.push(items.slice(i, i + batchSize));
        }
        return batches;
    }
}
```

### 4. Lock Conflict Resolution Pattern

Comprehensive pattern for handling lock conflicts:

```typescript
class LockConflictResolver {
    
    async resolveLockConflict(conflictInfo: LockConflictInfo): Promise<ConflictResolution> {
        // Present resolution options to user
        const resolutionChoice = await this.presentConflictDialog(conflictInfo);
        
        switch (resolutionChoice.strategy) {
            case ConflictStrategy.WAIT_FOR_RELEASE:
                return this.waitForLockRelease(conflictInfo);
                
            case ConflictStrategy.REQUEST_NOTIFICATION:
                return this.requestReleaseNotification(conflictInfo);
                
            case ConflictStrategy.FORCE_OVERRIDE:
                return this.forceOverrideLock(conflictInfo);
                
            case ConflictStrategy.VIEW_READONLY:
                return this.switchToReadOnlyMode(conflictInfo);
                
            default:
                return { success: false, action: 'CANCELLED' };
        }
    }

    private async waitForLockRelease(conflictInfo: LockConflictInfo): Promise<ConflictResolution> {
        return new Promise((resolve) => {
            // Set up polling or WebSocket listening for lock release
            const subscription = this.lockService.watchLockStatus(
                conflictInfo.moduleCode,
                conflictInfo.recordSn,
                conflictInfo.businessUnit
            ).subscribe(status => {
                if (!status.isLocked || status.lockedBy === this.userService.getCurrentUserId()) {
                    subscription.unsubscribe();
                    resolve({ success: true, action: 'LOCK_RELEASED' });
                }
            });

            // Set timeout to avoid waiting indefinitely
            setTimeout(() => {
                subscription.unsubscribe();
                resolve({ success: false, action: 'TIMEOUT' });
            }, 300000); // 5 minutes timeout
        });
    }

    private async presentConflictDialog(conflictInfo: LockConflictInfo): Promise<ConflictChoice> {
        const dialogData: ConflictDialogData = {
            recordId: `${conflictInfo.moduleCode}-${conflictInfo.recordSn}`,
            lockedBy: conflictInfo.lockedByName,
            lockedSince: conflictInfo.dateLocked,
            estimatedReleaseTime: this.estimateReleaseTime(conflictInfo),
            availableStrategies: this.getAvailableStrategies(conflictInfo)
        };

        const dialogRef = this.dialog.open(LockConflictDialogComponent, {
            data: dialogData,
            disableClose: true,
            width: '500px'
        });

        return dialogRef.afterClosed().toPromise();
    }
}
```

### 5. Session Management Integration Pattern

Pattern for integrating lock management with session lifecycle:

```typescript
class SessionAwareLockManager {
    private activeLocks = new Set<string>();
    private sessionExpirationWarning$ = new Subject<number>();
    
    constructor(
        private lockService: RecordLockService,
        private sessionService: SessionService
    ) {
        this.initializeSessionMonitoring();
    }

    private initializeSessionMonitoring(): void {
        // Monitor session expiration
        this.sessionService.sessionExpiration$
            .pipe(
                filter(timeLeft => timeLeft <= 300000), // 5 minutes warning
                distinctUntilChanged()
            )
            .subscribe(timeLeft => {
                this.handleSessionExpiration(timeLeft);
            });

        // Handle session renewal
        this.sessionService.sessionRenewed$
            .subscribe(() => {
                this.refreshAllLocks();
            });

        // Clean up locks on session end
        this.sessionService.sessionEnded$
            .subscribe(() => {
                this.releaseAllLocks();
            });
    }

    async acquireLockWithSessionCheck(
        moduleCode: string, 
        recordSn: number, 
        businessUnit: string
    ): Promise<LockResult> {
        // Check session validity before acquiring lock
        if (!this.sessionService.isSessionValid()) {
            throw new SessionExpiredError('Session expired, cannot acquire lock');
        }

        const lockResult = await this.lockService.acquireLock(moduleCode, recordSn, businessUnit);
        
        if (lockResult.success) {
            const lockKey = `${moduleCode}-${recordSn}-${businessUnit}`;
            this.activeLocks.add(lockKey);
            
            // Set up automatic lock refresh
            this.scheduleLockRefresh(lockKey);
        }

        return lockResult;
    }

    private scheduleLockRefresh(lockKey: string): void {
        const refreshInterval = 15 * 60 * 1000; // 15 minutes
        
        const interval = setInterval(async () => {
            if (!this.activeLocks.has(lockKey)) {
                clearInterval(interval);
                return;
            }

            try {
                await this.refreshLock(lockKey);
            } catch (error) {
                console.error(`Failed to refresh lock ${lockKey}:`, error);
                this.activeLocks.delete(lockKey);
                clearInterval(interval);
            }
        }, refreshInterval);
    }

    private async handleSessionExpiration(timeLeft: number): void {
        this.sessionExpirationWarning$.next(timeLeft);
        
        // Show warning to user
        const shouldExtend = await this.showSessionExpirationWarning(timeLeft);
        
        if (shouldExtend) {
            await this.sessionService.extendSession();
        } else {
            // User chose not to extend, prepare for session end
            this.prepareForSessionEnd();
        }
    }
}
```

### 6. Error Handling and Retry Pattern

Robust error handling with intelligent retry logic:

```typescript
class ResilientLockService {
    private readonly retryConfig = {
        maxRetries: 3,
        baseDelay: 1000,
        maxDelay: 10000,
        backoffMultiplier: 2
    };

    async acquireLockWithRetry(
        moduleCode: string, 
        recordSn: number, 
        businessUnit: string
    ): Promise<LockResult> {
        let lastError: Error;
        
        for (let attempt = 1; attempt <= this.retryConfig.maxRetries; attempt++) {
            try {
                const result = await this.attemptLockAcquisition(moduleCode, recordSn, businessUnit);
                
                // Log successful acquisition after retries
                if (attempt > 1) {
                    console.log(`Lock acquired on attempt ${attempt} for ${moduleCode}-${recordSn}`);
                }
                
                return result;
                
            } catch (error) {
                lastError = error;
                
                // Don't retry for certain error types
                if (this.isNonRetryableError(error)) {
                    throw error;
                }
                
                // Don't retry on last attempt
                if (attempt === this.retryConfig.maxRetries) {
                    break;
                }
                
                // Calculate delay for next attempt
                const delay = this.calculateRetryDelay(attempt);
                await this.delay(delay);
                
                console.warn(`Lock acquisition attempt ${attempt} failed, retrying in ${delay}ms:`, error.message);
            }
        }
        
        throw new MaxRetriesExceededError(
            `Failed to acquire lock after ${this.retryConfig.maxRetries} attempts`, 
            lastError
        );
    }

    private isNonRetryableError(error: any): boolean {
        const nonRetryableErrors = [
            'INVALID_SESSION',
            'PERMISSION_DENIED',
            'RECORD_NOT_FOUND',
            'INVALID_REQUEST'
        ];
        
        return nonRetryableErrors.includes(error.errorCode) || 
               error.status === 401 || 
               error.status === 403 || 
               error.status === 404;
    }

    private calculateRetryDelay(attempt: number): number {
        const exponentialDelay = this.retryConfig.baseDelay * 
            Math.pow(this.retryConfig.backoffMultiplier, attempt - 1);
        
        // Add jitter to prevent thundering herd
        const jitter = Math.random() * 0.1 * exponentialDelay;
        
        return Math.min(exponentialDelay + jitter, this.retryConfig.maxDelay);
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
```

### 7. Performance Optimization Patterns

Patterns for optimizing lock management performance:

```typescript
class OptimizedLockService {
    private lockStatusCache = new LRUCache<string, CachedLockStatus>({
        max: 500,
        ttl: 30000 // 30 seconds
    });
    
    private requestQueue = new RequestQueue();
    private batchProcessor = new BatchProcessor(100); // Process in batches of 100

    // Debounced lock status checks to prevent API flooding
    private debouncedStatusCheck = debounce(
        (requests: StatusCheckRequest[]) => this.processBatchedStatusChecks(requests),
        100 // 100ms debounce
    );

    async getLockStatusOptimized(
        moduleCode: string, 
        recordSn: number, 
        businessUnit: string
    ): Promise<RecordLockStatusDTO> {
        const cacheKey = `${moduleCode}-${recordSn}-${businessUnit}`;
        
        // Check cache first
        const cached = this.lockStatusCache.get(cacheKey);
        if (cached && this.isCacheValid(cached)) {
            return cached.status;
        }

        // Add to batch processing queue
        return new Promise((resolve, reject) => {
            this.debouncedStatusCheck([{
                moduleCode,
                recordSn,
                businessUnit,
                resolve,
                reject
            }]);
        });
    }

    private async processBatchedStatusChecks(requests: StatusCheckRequest[]): Promise<void> {
        // Group requests by module and business unit for efficiency
        const groupedRequests = this.groupRequestsByModule(requests);
        
        for (const [moduleKey, moduleRequests] of groupedRequests) {
            try {
                const batchResponse = await this.fetchBatchLockStatus(moduleRequests);
                this.processBatchResponse(batchResponse, moduleRequests);
            } catch (error) {
                // Reject all requests in this batch
                moduleRequests.forEach(req => req.reject(error));
            }
        }
    }

    // Prefetch lock status for likely-to-be-accessed records
    async prefetchLockStatus(recordIdentifiers: RecordIdentifier[]): Promise<void> {
        const uncachedRecords = recordIdentifiers.filter(record => {
            const cacheKey = `${record.moduleCode}-${record.recordSn}-${record.businessUnit}`;
            const cached = this.lockStatusCache.get(cacheKey);
            return !cached || !this.isCacheValid(cached);
        });

        if (uncachedRecords.length === 0) {
            return;
        }

        // Fetch in parallel batches
        const batches = this.createBatches(uncachedRecords, 50);
        await Promise.all(batches.map(batch => this.fetchBatchLockStatus(batch)));
    }

    // Connection pooling for WebSocket subscriptions
    manageWebSocketSubscriptions(subscriptions: string[]): void {
        const maxConcurrentSubscriptions = 100;
        
        if (subscriptions.length <= maxConcurrentSubscriptions) {
            // Subscribe to all
            subscriptions.forEach(topic => this.webSocketService.subscribe(topic));
        } else {
            // Implement priority-based subscription management
            this.prioritizeSubscriptions(subscriptions, maxConcurrentSubscriptions);
        }
    }
}
```

### 8. Testing Integration Pattern

Pattern for testing lock management integrations:

```typescript
describe('LockService Integration', () => {
    let lockService: RecordLockService;
    let mockWebSocketService: jasmine.SpyObj<WebSocketService>;
    let mockHttpClient: jasmine.SpyObj<HttpClient>;

    beforeEach(() => {
        const webSocketSpy = jasmine.createSpyObj('WebSocketService', ['subscribe', 'send']);
        const httpSpy = jasmine.createSpyObj('HttpClient', ['post', 'get']);

        TestBed.configureTestingModule({
            providers: [
                RecordLockService,
                { provide: WebSocketService, useValue: webSocketSpy },
                { provide: HttpClient, useValue: httpSpy }
            ]
        });

        lockService = TestBed.inject(RecordLockService);
        mockWebSocketService = TestBed.inject(WebSocketService) as jasmine.SpyObj<WebSocketService>;
        mockHttpClient = TestBed.inject(HttpClient) as jasmine.SpyObj<HttpClient>;
    });

    describe('Lock Acquisition', () => {
        it('should handle successful lock acquisition', fakeAsync(() => {
            // Arrange
            const mockResponse = createMockLockResponse(true);
            mockHttpClient.post.and.returnValue(of(mockResponse));

            let result: LockResult;
            
            // Act
            lockService.acquireLock('NC', 123, 'MAIN').then(r => result = r);
            tick();

            // Assert
            expect(result.success).toBe(true);
            expect(mockHttpClient.post).toHaveBeenCalledWith(
                '/api/nonconformance/updateRecordLockWithNewSession',
                jasmine.objectContaining({
                    moduleCode: 'NC',
                    lockSn: 123,
                    businessUnit: 'MAIN'
                })
            );
        }));

        it('should handle lock conflicts gracefully', fakeAsync(() => {
            // Arrange
            const conflictResponse = createMockConflictResponse();
            mockHttpClient.post.and.returnValue(throwError(conflictResponse));

            let result: LockResult;
            
            // Act
            lockService.acquireLock('NC', 123, 'MAIN').catch(r => result = r);
            tick();

            // Assert
            expect(result.success).toBe(false);
            expect(result.errorCode).toBe('LOCK_CONFLICT');
        }));
    });

    describe('Real-time Updates', () => {
        it('should handle WebSocket lock status updates', () => {
            // Arrange
            const mockLockUpdate = createMockLockUpdate();
            const updateSubject = new Subject();
            mockWebSocketService.subscribe.and.returnValue(updateSubject);

            let receivedUpdate: LockUpdate;
            lockService.lockUpdates$.subscribe(update => receivedUpdate = update);

            // Act
            updateSubject.next(mockLockUpdate);

            // Assert
            expect(receivedUpdate).toEqual(jasmine.objectContaining({
                moduleCode: 'NC',
                recordSn: 123,
                eventType: 'LOCK_ACQUIRED'
            }));
        });
    });
});

// Helper functions for creating mock data
function createMockLockResponse(success: boolean): any {
    return {
        success,
        recordLock: success ? {
            lockSn: 123,
            lockedBy: 'test_user',
            lockedByName: 'Test User',
            dateLocked: new Date().toISOString()
        } : null,
        errorMessage: success ? null : 'Lock acquisition failed'
    };
}
```

These integration patterns provide a solid foundation for building robust, performant, and maintainable integrations with the NC Lock Management system.