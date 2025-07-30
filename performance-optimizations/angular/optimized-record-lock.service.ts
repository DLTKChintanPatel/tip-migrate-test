/**
 * Optimized Record Lock Service for Angular
 * Provides high-performance record locking with intelligent caching and change detection
 */
import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, Subject, timer, combineLatest, of } from 'rxjs';
import { map, catchError, debounceTime, distinctUntilChanged, shareReplay, retry, timeout, switchMap, takeUntil } from 'rxjs/operators';
import { OptimizedNotificationService } from './optimized-notification.service';

@Injectable({
    providedIn: 'root',
})
export class OptimizedRecordLockService implements OnDestroy {
    
    private readonly CACHE_TIMEOUT = 5 * 60 * 1000; // 5 minutes
    private readonly BATCH_REQUEST_DELAY = 100; // milliseconds
    private readonly MAX_BATCH_SIZE = 20;
    private readonly HEARTBEAT_INTERVAL = 30000; // 30 seconds
    
    // Lock status cache with timestamp
    private lockCache = new Map<string, CachedLockStatus>();
    
    // Batch request queue
    private batchQueue: BatchLockRequest[] = [];
    private batchTimer: any;
    
    // Active lock monitoring
    private activeLocks = new Map<string, ActiveLockInfo>();
    private lockHeartbeat: any;
    
    // Change detection optimization
    private lockStatusSubjects = new Map<string, BehaviorSubject<RecordLockStatus>>();
    
    // Performance monitoring
    private stats = {
        cacheHits: 0,
        cacheMisses: 0,
        batchRequests: 0,
        individualRequests: 0,
        lockConflicts: 0,
        avgResponseTime: 0
    };
    
    private destroy$ = new Subject<void>();
    
    constructor(
        private http: HttpClient,
        private notificationService: OptimizedNotificationService,
        private ngZone: NgZone
    ) {
        this.initializeLockMonitoring();
        this.setupBatchProcessing();
        this.setupLockHeartbeat();
    }
    
    /**
     * Check record lock status with intelligent caching
     */
    checkRecordLock(moduleName: string, recordId: number, businessUnit: string): Observable<RecordLockStatus> {
        const cacheKey = this.buildCacheKey(moduleName, recordId, businessUnit);
        const cached = this.getCachedLockStatus(cacheKey);
        
        if (cached && !this.isCacheExpired(cached.timestamp)) {
            this.stats.cacheHits++;
            return of(cached.status);
        }
        
        this.stats.cacheMisses++;
        
        // Use existing subject or create new one
        if (!this.lockStatusSubjects.has(cacheKey)) {
            this.lockStatusSubjects.set(cacheKey, new BehaviorSubject<RecordLockStatus>(new RecordLockStatus()));
        }
        
        // Add to batch queue for efficient processing
        this.queueLockRequest({
            moduleName,
            recordId,
            businessUnit,
            cacheKey,
            timestamp: Date.now()
        });
        
        return this.lockStatusSubjects.get(cacheKey)!.asObservable().pipe(
            distinctUntilChanged((a, b) => this.compareRecordLockStatus(a, b)),
            shareReplay(1)
        );
    }
    
    /**
     * Check multiple record locks in batch for better performance
     */
    checkMultipleRecordLocks(requests: LockCheckRequest[]): Observable<Map<string, RecordLockStatus>> {
        const startTime = performance.now();
        
        // Separate cached from non-cached requests
        const cachedResults = new Map<string, RecordLockStatus>();
        const uncachedRequests: LockCheckRequest[] = [];
        
        requests.forEach(request => {
            const cacheKey = this.buildCacheKey(request.moduleName, request.recordId, request.businessUnit);
            const cached = this.getCachedLockStatus(cacheKey);
            
            if (cached && !this.isCacheExpired(cached.timestamp)) {
                cachedResults.set(cacheKey, cached.status);
                this.stats.cacheHits++;
            } else {
                uncachedRequests.push(request);
                this.stats.cacheMisses++;
            }
        });
        
        if (uncachedRequests.length === 0) {
            return of(cachedResults);
        }
        
        // Make batch API call for uncached requests
        return this.makeBatchLockRequest(uncachedRequests).pipe(
            map(response => {
                const allResults = new Map(cachedResults);
                
                // Cache and merge results
                response.forEach((lockStatus, key) => {
                    this.updateCache(key, lockStatus);
                    allResults.set(key, lockStatus);
                });
                
                // Update performance stats
                const responseTime = performance.now() - startTime;
                this.updateResponseTimeStats(responseTime);
                
                return allResults;
            }),
            catchError(error => {
                console.error('Error checking multiple record locks:', error);
                return of(cachedResults);
            })
        );
    }
    
    /**
     * Acquire record lock with conflict detection
     */
    acquireRecordLock(moduleName: string, recordId: number, businessUnit: string, 
                     lockTimeoutMinutes: number = 15): Observable<LockAcquisitionResult> {
        const startTime = performance.now();
        
        const requestBody = {
            moduleName,
            recordId,
            businessUnit,
            lockTimeoutMinutes
        };
        
        return this.http.post<LockAcquisitionResult>('/api/record-lock/acquire', requestBody).pipe(
            timeout(10000),
            retry(2),
            map(result => {
                if (result.success) {
                    // Update cache and active locks
                    const cacheKey = this.buildCacheKey(moduleName, recordId, businessUnit);
                    const lockStatus = new RecordLockStatus();
                    lockStatus.locked = true;
                    lockStatus.lockedBy = result.userId;
                    lockStatus.lockedByName = result.userName;
                    lockStatus.dateLocked = new Date();
                    lockStatus.lockExpiry = new Date(Date.now() + (lockTimeoutMinutes * 60 * 1000));
                    
                    this.updateCache(cacheKey, lockStatus);
                    this.addActiveLock(cacheKey, {
                        moduleName,
                        recordId,
                        businessUnit,
                        acquiredAt: Date.now(),
                        expiresAt: Date.now() + (lockTimeoutMinutes * 60 * 1000)
                    });
                    
                    // Subscribe to lock notifications
                    this.subscribeToLockNotifications(moduleName, recordId, businessUnit);
                }
                
                const responseTime = performance.now() - startTime;
                this.updateResponseTimeStats(responseTime);
                
                return result;
            }),
            catchError(error => {
                console.error('Error acquiring record lock:', error);
                return of({
                    success: false,
                    error: 'Failed to acquire lock',
                    conflictInfo: error.error?.conflictInfo
                } as LockAcquisitionResult);
            })
        );
    }
    
    /**
     * Release record lock with cleanup
     */
    releaseRecordLock(moduleName: string, recordId: number, businessUnit: string): Observable<boolean> {
        const requestBody = {
            moduleName,
            recordId,
            businessUnit
        };
        
        return this.http.post<{ success: boolean }>('/api/record-lock/release', requestBody).pipe(
            timeout(5000),
            retry(2),
            map(response => {
                if (response.success) {
                    // Update cache and cleanup
                    const cacheKey = this.buildCacheKey(moduleName, recordId, businessUnit);
                    const lockStatus = new RecordLockStatus();
                    lockStatus.locked = false;
                    
                    this.updateCache(cacheKey, lockStatus);
                    this.removeActiveLock(cacheKey);
                    
                    // Unsubscribe from notifications
                    this.unsubscribeFromLockNotifications(moduleName, recordId, businessUnit);
                }
                
                return response.success;
            }),
            catchError(error => {
                console.error('Error releasing record lock:', error);
                return of(false);
            })
        );
    }
    
    /**
     * Initialize lock monitoring and notifications
     */
    private initializeLockMonitoring(): void {
        // Listen for connection state changes
        this.notificationService.getConnectionState().pipe(
            takeUntil(this.destroy$)
        ).subscribe(state => {
            if (state === 'CONNECTED') {
                this.resubscribeToActiveLocks();
            }
        });
    }
    
    /**
     * Setup batch processing for lock requests
     */
    private setupBatchProcessing(): void {
        // Process batch queue periodically
        timer(0, this.BATCH_REQUEST_DELAY).pipe(
            takeUntil(this.destroy$)
        ).subscribe(() => {
            if (this.batchQueue.length > 0) {
                this.processBatchQueue();
            }
        });
    }
    
    /**
     * Setup heartbeat for active locks
     */
    private setupLockHeartbeat(): void {
        this.lockHeartbeat = setInterval(() => {
            this.sendLockHeartbeat();
        }, this.HEARTBEAT_INTERVAL);
    }
    
    /**
     * Queue lock request for batch processing
     */
    private queueLockRequest(request: BatchLockRequest): void {
        this.batchQueue.push(request);
        
        // Process immediately if queue is full
        if (this.batchQueue.length >= this.MAX_BATCH_SIZE) {
            this.processBatchQueue();
        }
    }
    
    /**
     * Process batch queue of lock requests
     */
    private processBatchQueue(): void {
        if (this.batchQueue.length === 0) return;
        
        const requests = this.batchQueue.splice(0, this.MAX_BATCH_SIZE);
        const apiRequests: LockCheckRequest[] = requests.map(req => ({
            moduleName: req.moduleName,
            recordId: req.recordId,
            businessUnit: req.businessUnit
        }));
        
        this.stats.batchRequests++;
        
        this.makeBatchLockRequest(apiRequests).subscribe(
            response => {
                // Update cache and subjects
                requests.forEach(req => {
                    const lockStatus = response.get(req.cacheKey) || new RecordLockStatus();
                    this.updateCache(req.cacheKey, lockStatus);
                    
                    const subject = this.lockStatusSubjects.get(req.cacheKey);
                    if (subject) {
                        subject.next(lockStatus);
                    }
                });
            },
            error => {
                console.error('Batch lock request failed:', error);
                // Update subjects with error state
                requests.forEach(req => {
                    const subject = this.lockStatusSubjects.get(req.cacheKey);
                    if (subject) {
                        subject.next(new RecordLockStatus());
                    }
                });
            }
        );
    }
    
    /**
     * Make batch API request for lock statuses
     */
    private makeBatchLockRequest(requests: LockCheckRequest[]): Observable<Map<string, RecordLockStatus>> {
        if (requests.length === 0) {
            return of(new Map());
        }
        
        return this.http.post<BatchLockResponse>('/api/record-lock/check-batch', { requests }).pipe(
            timeout(10000),
            retry(2),
            map(response => {
                const resultMap = new Map<string, RecordLockStatus>();
                
                response.results.forEach(result => {
                    const cacheKey = this.buildCacheKey(result.moduleName, result.recordId, result.businessUnit);
                    const lockStatus = new RecordLockStatus();
                    
                    lockStatus.locked = result.locked;
                    lockStatus.lockedBy = result.lockedBy;
                    lockStatus.lockedByName = result.lockedByName;
                    lockStatus.dateLocked = result.dateLocked ? new Date(result.dateLocked) : null;
                    lockStatus.lockExpiry = result.lockExpiry ? new Date(result.lockExpiry) : null;
                    
                    resultMap.set(cacheKey, lockStatus);
                });
                
                return resultMap;
            })
        );
    }
    
    /**
     * Subscribe to lock notifications for a specific record
     */
    private subscribeToLockNotifications(moduleName: string, recordId: number, businessUnit: string): void {
        const topic = `${moduleName}_${recordId}_${businessUnit}`;
        
        this.notificationService.subscribe(topic, {
            onNotificationArrived: (data: any, receivedTopic: string) => {
                this.handleLockNotification(data, moduleName, recordId, businessUnit);
            }
        }, {
            priority: 'HIGH',
            changeDetectionStrategy: 'OnPush'
        });
    }
    
    /**
     * Unsubscribe from lock notifications
     */
    private unsubscribeFromLockNotifications(moduleName: string, recordId: number, businessUnit: string): void {
        const topic = `${moduleName}_${recordId}_${businessUnit}`;
        this.notificationService.unsubscribe(topic, this);
    }
    
    /**
     * Handle incoming lock notifications
     */
    private handleLockNotification(data: any, moduleName: string, recordId: number, businessUnit: string): void {
        const cacheKey = this.buildCacheKey(moduleName, recordId, businessUnit);
        
        switch (data.eventType) {
            case 'LOCK_ACQUIRED':
                this.handleLockAcquiredNotification(data, cacheKey);
                break;
            case 'LOCK_RELEASED':
                this.handleLockReleasedNotification(data, cacheKey);
                break;
            case 'LOCK_EXPIRED':
                this.handleLockExpiredNotification(data, cacheKey);
                break;
            case 'LOCK_CONFLICT':
                this.handleLockConflictNotification(data, cacheKey);
                break;
        }
    }
    
    /**
     * Handle lock acquired notification
     */
    private handleLockAcquiredNotification(data: any, cacheKey: string): void {
        const lockStatus = new RecordLockStatus();
        lockStatus.locked = true;
        lockStatus.lockedBy = data.lockedBy;
        lockStatus.lockedByName = data.lockedByName;
        lockStatus.dateLocked = new Date(data.timestamp);
        
        this.updateCache(cacheKey, lockStatus);
        this.updateLockStatusSubject(cacheKey, lockStatus);
    }
    
    /**
     * Handle lock released notification
     */
    private handleLockReleasedNotification(data: any, cacheKey: string): void {
        const lockStatus = new RecordLockStatus();
        lockStatus.locked = false;
        
        this.updateCache(cacheKey, lockStatus);
        this.updateLockStatusSubject(cacheKey, lockStatus);
        this.removeActiveLock(cacheKey);
    }
    
    /**
     * Handle lock expired notification
     */
    private handleLockExpiredNotification(data: any, cacheKey: string): void {
        const lockStatus = new RecordLockStatus();
        lockStatus.locked = false;
        
        this.updateCache(cacheKey, lockStatus);
        this.updateLockStatusSubject(cacheKey, lockStatus);
        this.removeActiveLock(cacheKey);
    }
    
    /**
     * Handle lock conflict notification
     */
    private handleLockConflictNotification(data: any, cacheKey: string): void {
        this.stats.lockConflicts++;
        
        // Invalidate cache to force refresh
        this.lockCache.delete(cacheKey);
        
        // Emit conflict event
        const subject = this.lockStatusSubjects.get(cacheKey);
        if (subject) {
            const conflictStatus = new RecordLockStatus();
            conflictStatus.locked = true;
            conflictStatus.conflict = true;
            conflictStatus.conflictMessage = data.message;
            
            subject.next(conflictStatus);
        }
    }
    
    /**
     * Send heartbeat for active locks
     */
    private sendLockHeartbeat(): void {
        if (this.activeLocks.size === 0) return;
        
        const activeLockKeys = Array.from(this.activeLocks.keys());
        const heartbeatData = activeLockKeys.map(key => {
            const lockInfo = this.activeLocks.get(key)!;
            return {
                moduleName: lockInfo.moduleName,
                recordId: lockInfo.recordId,
                businessUnit: lockInfo.businessUnit
            };
        });
        
        this.http.post('/api/record-lock/heartbeat', { locks: heartbeatData }).pipe(
            catchError(error => {
                console.error('Lock heartbeat failed:', error);
                return of(null);
            })
        ).subscribe();
    }
    
    /**
     * Resubscribe to all active locks after reconnection
     */
    private resubscribeToActiveLocks(): void {
        this.activeLocks.forEach((lockInfo) => {
            this.subscribeToLockNotifications(lockInfo.moduleName, lockInfo.recordId, lockInfo.businessUnit);
        });
    }
    
    /**
     * Utility methods for cache management
     */
    private buildCacheKey(moduleName: string, recordId: number, businessUnit: string): string {
        return `${moduleName}_${recordId}_${businessUnit}`;
    }
    
    private getCachedLockStatus(cacheKey: string): CachedLockStatus | null {
        return this.lockCache.get(cacheKey) || null;
    }
    
    private isCacheExpired(timestamp: number): boolean {
        return (Date.now() - timestamp) > this.CACHE_TIMEOUT;
    }
    
    private updateCache(cacheKey: string, lockStatus: RecordLockStatus): void {
        this.lockCache.set(cacheKey, {
            status: lockStatus,
            timestamp: Date.now()
        });
    }
    
    private updateLockStatusSubject(cacheKey: string, lockStatus: RecordLockStatus): void {
        const subject = this.lockStatusSubjects.get(cacheKey);
        if (subject) {
            this.ngZone.run(() => {
                subject.next(lockStatus);
            });
        }
    }
    
    private addActiveLock(cacheKey: string, lockInfo: ActiveLockInfo): void {
        this.activeLocks.set(cacheKey, lockInfo);
    }
    
    private removeActiveLock(cacheKey: string): void {
        this.activeLocks.delete(cacheKey);
    }
    
    private compareRecordLockStatus(a: RecordLockStatus, b: RecordLockStatus): boolean {
        return a.locked === b.locked && 
               a.lockedBy === b.lockedBy && 
               a.conflict === b.conflict;
    }
    
    private updateResponseTimeStats(responseTime: number): void {
        this.stats.avgResponseTime = (this.stats.avgResponseTime + responseTime) / 2;
    }
    
    /**
     * Get performance statistics
     */
    getStats(): any {
        return {
            ...this.stats,
            cacheSize: this.lockCache.size,
            activeLocks: this.activeLocks.size,
            activeSubjects: this.lockStatusSubjects.size,
            queuedRequests: this.batchQueue.length
        };
    }
    
    /**
     * Clear cache
     */
    clearCache(): void {
        this.lockCache.clear();
    }
    
    /**
     * Cleanup on service destruction
     */
    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
        
        if (this.lockHeartbeat) {
            clearInterval(this.lockHeartbeat);
        }
        
        // Clean up subjects
        this.lockStatusSubjects.forEach(subject => {
            subject.complete();
        });
        
        this.lockStatusSubjects.clear();
        this.lockCache.clear();
        this.activeLocks.clear();
        this.batchQueue = [];
    }
}

// Supporting classes and interfaces
export class RecordLockStatus {
    locked: boolean = false;
    lockedBy?: string;
    lockedByName?: string;
    dateLocked?: Date | null;
    lockExpiry?: Date | null;
    conflict?: boolean = false;
    conflictMessage?: string;
}

interface CachedLockStatus {
    status: RecordLockStatus;
    timestamp: number;
}

interface LockCheckRequest {
    moduleName: string;
    recordId: number;
    businessUnit: string;
}

interface BatchLockRequest extends LockCheckRequest {
    cacheKey: string;
    timestamp: number;
}

interface BatchLockResponse {
    results: Array<{
        moduleName: string;
        recordId: number;
        businessUnit: string;
        locked: boolean;
        lockedBy?: string;
        lockedByName?: string;
        dateLocked?: string;
        lockExpiry?: string;
    }>;
}

interface LockAcquisitionResult {
    success: boolean;
    userId?: string;
    userName?: string;
    lockExpiry?: Date;
    error?: string;
    conflictInfo?: any;
}

interface ActiveLockInfo {
    moduleName: string;
    recordId: number;
    businessUnit: string;
    acquiredAt: number;
    expiresAt: number;
}