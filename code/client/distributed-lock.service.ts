import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject, interval, of } from 'rxjs';
import { catchError, filter, takeUntil, tap } from 'rxjs/operators';
import { NotificationService } from '../common/notification/notification.service';

/**
 * Distributed lock service for managing record locks across WebSocket connections
 * Prevents data overwrite conflicts when multiple users edit the same record
 */
@Injectable({
    providedIn: 'root'
})
export class DistributedLockService implements OnDestroy {
    
    private readonly destroy$ = new Subject<void>();
    private readonly lockStatusSubject = new BehaviorSubject<Map<string, LockInfo>>(new Map());
    private readonly lockEventsSubject = new Subject<LockEvent>();
    
    // Track locks held by this client
    private heldLocks = new Map<string, LockInfo>();
    
    // Heartbeat interval for extending locks
    private readonly HEARTBEAT_INTERVAL = 30000; // 30 seconds
    private readonly LOCK_WARNING_THRESHOLD = 60000; // 1 minute before expiration
    
    constructor(private notificationService: NotificationService) {
        this.initializeLockService();
        this.startHeartbeat();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
        
        // Release all held locks
        this.releaseAllLocks();
    }

    /**
     * Initialize the lock service by subscribing to WebSocket notifications
     */
    private initializeLockService(): void {
        // Subscribe to lock response messages
        this.notificationService.subscribe('lock-responses', this);
        this.notificationService.subscribe('lock-notifications', this);
        
        // Handle incoming lock events
        this.lockEventsSubject.pipe(
            takeUntil(this.destroy$)
        ).subscribe(event => {
            this.handleLockEvent(event);
        });
    }

    /**
     * Start heartbeat to extend held locks
     */
    private startHeartbeat(): void {
        interval(this.HEARTBEAT_INTERVAL).pipe(
            takeUntil(this.destroy$)
        ).subscribe(() => {
            this.extendHeldLocks();
        });
    }

    /**
     * Attempt to acquire a lock on a record
     * @param recordId The ID of the record to lock
     * @param userId The current user ID
     * @returns Observable<LockResult>
     */
    acquireLock(recordId: string, userId: string): Observable<LockResult> {
        return new Observable(observer => {
            const lockRequest = {
                recordId: recordId,
                userId: userId,
                timestamp: new Date().toISOString()
            };

            // Send lock acquisition request
            this.sendLockMessage('/app/lock/acquire', lockRequest);

            // Wait for response
            const timeout = setTimeout(() => {
                observer.error(new Error('Lock acquisition timeout'));
            }, 10000); // 10 second timeout

            const subscription = this.lockEventsSubject.pipe(
                filter(event => 
                    event.operation === 'ACQUIRE' && 
                    event.recordId === recordId &&
                    event.userId === userId
                ),
                takeUntil(this.destroy$)
            ).subscribe(event => {
                clearTimeout(timeout);
                subscription.unsubscribe();

                const result: LockResult = {
                    success: event.success,
                    recordId: recordId,
                    message: event.message,
                    lockInfo: event.lockInfo
                };

                if (event.success) {
                    // Store the lock locally
                    this.heldLocks.set(recordId, event.lockInfo);
                    this.updateLockStatus(recordId, event.lockInfo);
                }

                observer.next(result);
                observer.complete();
            });
        });
    }

    /**
     * Release a lock on a record
     * @param recordId The ID of the record to unlock
     * @param userId The current user ID
     * @returns Observable<LockResult>
     */
    releaseLock(recordId: string, userId: string): Observable<LockResult> {
        return new Observable(observer => {
            const lockRequest = {
                recordId: recordId,
                userId: userId,
                timestamp: new Date().toISOString()
            };

            // Send lock release request
            this.sendLockMessage('/app/lock/release', lockRequest);

            // Wait for response
            const timeout = setTimeout(() => {
                observer.error(new Error('Lock release timeout'));
            }, 10000); // 10 second timeout

            const subscription = this.lockEventsSubject.pipe(
                filter(event => 
                    event.operation === 'RELEASE' && 
                    event.recordId === recordId &&
                    event.userId === userId
                ),
                takeUntil(this.destroy$)
            ).subscribe(event => {
                clearTimeout(timeout);
                subscription.unsubscribe();

                const result: LockResult = {
                    success: event.success,
                    recordId: recordId,
                    message: event.message,
                    lockInfo: event.lockInfo
                };

                if (event.success) {
                    // Remove the lock locally
                    this.heldLocks.delete(recordId);
                    this.removeLockStatus(recordId);
                }

                observer.next(result);
                observer.complete();
            });
        });
    }

    /**
     * Check the current lock status of a record
     * @param recordId The ID of the record to check
     * @returns Observable<LockResult>
     */
    checkLock(recordId: string): Observable<LockResult> {
        return new Observable(observer => {
            const lockRequest = {
                recordId: recordId,
                timestamp: new Date().toISOString()
            };

            // Send lock check request
            this.sendLockMessage('/app/lock/check', lockRequest);

            // Wait for response
            const timeout = setTimeout(() => {
                observer.error(new Error('Lock check timeout'));
            }, 5000); // 5 second timeout

            const subscription = this.lockEventsSubject.pipe(
                filter(event => 
                    event.operation === 'CHECK' && 
                    event.recordId === recordId
                ),
                takeUntil(this.destroy$)
            ).subscribe(event => {
                clearTimeout(timeout);
                subscription.unsubscribe();

                const result: LockResult = {
                    success: event.success,
                    recordId: recordId,
                    message: event.message,
                    lockInfo: event.lockInfo
                };

                observer.next(result);
                observer.complete();
            });
        });
    }

    /**
     * Subscribe to lock status changes for a specific record
     * @param recordId The ID of the record to monitor
     * @returns Observable<LockEvent>
     */
    subscribeToRecordLock(recordId: string): Observable<LockEvent> {
        // Subscribe to record-specific lock notifications
        this.notificationService.subscribe(`record-lock-${recordId}`, this);
        
        return this.lockEventsSubject.pipe(
            filter(event => event.recordId === recordId),
            takeUntil(this.destroy$)
        );
    }

    /**
     * Get the current lock status for all tracked records
     * @returns Observable<Map<string, LockInfo>>
     */
    getLockStatus(): Observable<Map<string, LockInfo>> {
        return this.lockStatusSubject.asObservable();
    }

    /**
     * Check if the current user holds a lock on a record
     * @param recordId The record ID to check
     * @param userId The current user ID
     * @returns boolean
     */
    hasLock(recordId: string, userId: string): boolean {
        const lockInfo = this.heldLocks.get(recordId);
        return lockInfo && lockInfo.userId === userId;
    }

    /**
     * Check if a record is locked by any user
     * @param recordId The record ID to check
     * @returns boolean
     */
    isLocked(recordId: string): boolean {
        return this.lockStatusSubject.value.has(recordId);
    }

    /**
     * Get lock information for a specific record
     * @param recordId The record ID
     * @returns LockInfo | null
     */
    getLockInfo(recordId: string): LockInfo | null {
        return this.lockStatusSubject.value.get(recordId) || null;
    }

    /**
     * Force refresh lock status for a record
     * @param recordId The record ID to refresh
     */
    refreshLockStatus(recordId: string): void {
        this.checkLock(recordId).subscribe(
            result => {
                if (result.success && result.lockInfo) {
                    this.updateLockStatus(recordId, result.lockInfo);
                } else {
                    this.removeLockStatus(recordId);
                }
            },
            error => {
                console.error('Error refreshing lock status:', error);
            }
        );
    }

    /**
     * Handle incoming lock events from WebSocket
     * Called by NotificationService
     */
    onNotificationArrived(data: any, topic: string): void {
        try {
            let lockEvent: LockEvent;

            if (topic === 'lock-responses') {
                // Direct response to lock operation
                lockEvent = {
                    type: 'LOCK_RESPONSE',
                    operation: data.operation,
                    success: data.success,
                    message: data.message,
                    recordId: data.recordId,
                    userId: data.userId,
                    lockInfo: data.lockInfo,
                    timestamp: data.timestamp
                };
            } else if (topic === 'lock-notifications' || topic.startsWith('record-lock-')) {
                // Lock status change notification
                lockEvent = {
                    type: data.type || 'LOCK_NOTIFICATION',
                    operation: data.eventType || data.lockStatus,
                    success: true,
                    message: `Lock ${data.lockStatus || data.eventType} for record`,
                    recordId: data.recordId,
                    userId: data.lockedBy || data.userId,
                    lockInfo: data.lockInfo || this.createLockInfoFromNotification(data),
                    timestamp: data.timestamp
                };
            } else {
                console.warn('Unknown lock notification topic:', topic);
                return;
            }

            this.lockEventsSubject.next(lockEvent);

        } catch (error) {
            console.error('Error processing lock notification:', error);
        }
    }

    /**
     * Send a lock message via WebSocket
     */
    private sendLockMessage(destination: string, message: any): void {
        if (this.notificationService.isOpen()) {
            this.notificationService.ws.send(destination, {}, JSON.stringify(message));
        } else {
            console.error('WebSocket connection is not open');
        }
    }

    /**
     * Handle lock events and update local state
     */
    private handleLockEvent(event: LockEvent): void {
        switch (event.type) {
            case 'LOCK_RESPONSE':
                // Already handled in acquire/release/check methods
                break;
            
            case 'RECORD_LOCK_CHANGE':
            case 'LOCK_STATUS_CHANGE':
                this.handleLockStatusChange(event);
                break;
                
            default:
                console.debug('Unhandled lock event type:', event.type);
        }
    }

    /**
     * Handle lock status change notifications
     */
    private handleLockStatusChange(event: LockEvent): void {
        if (event.operation === 'LOCKED' || event.operation === 'ACQUIRED') {
            if (event.lockInfo) {
                this.updateLockStatus(event.recordId, event.lockInfo);
            }
        } else if (event.operation === 'UNLOCKED' || event.operation === 'RELEASED') {
            this.removeLockStatus(event.recordId);
        }

        // Show user notification if this affects the current user
        this.showUserNotificationIfRelevant(event);
    }

    /**
     * Update lock status in the local state
     */
    private updateLockStatus(recordId: string, lockInfo: LockInfo): void {
        const currentStatus = this.lockStatusSubject.value;
        currentStatus.set(recordId, lockInfo);
        this.lockStatusSubject.next(new Map(currentStatus));
    }

    /**
     * Remove lock status from local state
     */
    private removeLockStatus(recordId: string): void {
        const currentStatus = this.lockStatusSubject.value;
        currentStatus.delete(recordId);
        this.lockStatusSubject.next(new Map(currentStatus));
    }

    /**
     * Extend all locks held by this client
     */
    private extendHeldLocks(): void {
        this.heldLocks.forEach((lockInfo, recordId) => {
            const expirationTime = new Date(lockInfo.expirationTime);
            const now = new Date();
            const timeToExpiration = expirationTime.getTime() - now.getTime();

            // Extend lock if it's close to expiration
            if (timeToExpiration < this.LOCK_WARNING_THRESHOLD) {
                this.extendLock(recordId, lockInfo.userId);
            }
        });
    }

    /**
     * Extend a specific lock
     */
    private extendLock(recordId: string, userId: string): void {
        const lockRequest = {
            recordId: recordId,
            userId: userId,
            timestamp: new Date().toISOString()
        };

        this.sendLockMessage('/app/lock/extend', lockRequest);
    }

    /**
     * Release all locks held by this client
     */
    private releaseAllLocks(): void {
        this.heldLocks.forEach((lockInfo, recordId) => {
            this.releaseLock(recordId, lockInfo.userId).subscribe(
                result => {
                    console.log(`Released lock for record ${recordId}`);
                },
                error => {
                    console.error(`Error releasing lock for record ${recordId}:`, error);
                }
            );
        });
    }

    /**
     * Create LockInfo from notification data
     */
    private createLockInfoFromNotification(data: any): LockInfo {
        return {
            recordId: data.recordId,
            userId: data.lockedBy || data.userId,
            serverId: data.serverId,
            lockTime: data.lockTime,
            expirationTime: data.expirationTime
        };
    }

    /**
     * Show user notification if the lock event is relevant
     */
    private showUserNotificationIfRelevant(event: LockEvent): void {
        // This can be customized based on UI requirements
        // For now, just log the event
        console.log('Lock status changed:', event);
    }
}

// Type definitions
export interface LockInfo {
    recordId: string;
    userId: string;
    serverId: string;
    lockTime: string;
    expirationTime: string;
}

export interface LockResult {
    success: boolean;
    recordId: string;
    message: string;
    lockInfo?: LockInfo;
}

export interface LockEvent {
    type: string;
    operation: string;
    success: boolean;
    message: string;
    recordId: string;
    userId: string;
    lockInfo?: LockInfo;
    timestamp: string;
}