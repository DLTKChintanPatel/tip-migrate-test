import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { NotificationService } from '../notification/notification.service';

export interface RecordLock {
    recordId: string;
    recordType: string;
    userId: string;
    userName: string;
    lockedAt: Date;
    sessionId: string;
    businessUnit?: string;
}

export interface LockConflict {
    recordId: string;
    recordType: string;
    currentUser: string;
    lockingUser: string;
    lockedAt: Date;
    conflictType: 'LOCK_EXISTS' | 'VERSION_CONFLICT' | 'SAVE_CONFLICT';
}

@Injectable({
    providedIn: 'root',
})
export class LockStateService implements OnDestroy {
    private lockedRecords = new BehaviorSubject<Map<string, RecordLock>>(new Map());
    private lockConflicts = new Subject<LockConflict>();
    private refreshPrompts = new Subject<{recordId: string, recordType: string}>();
    
    // Track subscription state
    private isSubscribed = false;
    private currentUserId: string;
    private sessionId: string;

    constructor(private notificationService: NotificationService) {
        this.sessionId = this.generateSessionId();
        this.currentUserId = window.localStorage.getItem('loginId') || 'unknown';
        this.initializeLockStateSubscription();
    }

    private generateSessionId(): string {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    private initializeLockStateSubscription(): void {
        if (!this.isSubscribed) {
            this.notificationService.subscribe('lock_record', this);
            this.isSubscribed = true;
        }
    }

    // Callback method for notification service
    onNotificationArrived(data: any, topic: string): void {
        if (topic === 'lock_record') {
            this.handleLockNotification(data);
        }
    }

    private handleLockNotification(data: any): void {
        switch (data.action) {
            case 'RECORD_LOCKED':
                this.handleRecordLocked(data);
                break;
            case 'RECORD_UNLOCKED':
                this.handleRecordUnlocked(data);
                break;
            case 'LOCK_CONFLICT':
                this.handleLockConflict(data);
                break;
            case 'REFRESH_REQUIRED':
                this.handleRefreshRequired(data);
                break;
        }
    }

    private handleRecordLocked(data: any): void {
        const lock: RecordLock = {
            recordId: data.recordId,
            recordType: data.recordType,
            userId: data.userId,
            userName: data.userName,
            lockedAt: new Date(data.lockedAt),
            sessionId: data.sessionId,
            businessUnit: data.businessUnit
        };

        const currentLocks = this.lockedRecords.value;
        const lockKey = `${data.recordType}_${data.recordId}`;
        currentLocks.set(lockKey, lock);
        this.lockedRecords.next(new Map(currentLocks));
    }

    private handleRecordUnlocked(data: any): void {
        const currentLocks = this.lockedRecords.value;
        const lockKey = `${data.recordType}_${data.recordId}`;
        currentLocks.delete(lockKey);
        this.lockedRecords.next(new Map(currentLocks));
    }

    private handleLockConflict(data: any): void {
        const conflict: LockConflict = {
            recordId: data.recordId,
            recordType: data.recordType,
            currentUser: data.currentUser,
            lockingUser: data.lockingUser,
            lockedAt: new Date(data.lockedAt),
            conflictType: data.conflictType
        };
        this.lockConflicts.next(conflict);
    }

    private handleRefreshRequired(data: any): void {
        this.refreshPrompts.next({
            recordId: data.recordId,
            recordType: data.recordType
        });
    }

    // Public API methods
    public acquireLock(recordId: string, recordType: string): Promise<boolean> {
        return new Promise((resolve, reject) => {
            const lockRequest = {
                action: 'ACQUIRE_LOCK',
                recordId: recordId,
                recordType: recordType,
                userId: this.currentUserId,
                sessionId: this.sessionId,
                timestamp: new Date().toISOString()
            };

            // Send lock request via WebSocket
            if (this.notificationService.isOpen()) {
                this.notificationService.ws.send(`/app/lock_record`, {}, JSON.stringify(lockRequest));
                
                // Set up timeout for lock acquisition
                const timeout = setTimeout(() => {
                    reject(new Error('Lock acquisition timeout'));
                }, 5000);

                // Listen for lock confirmation
                const lockKey = `${recordType}_${recordId}`;
                const subscription = this.lockedRecords.subscribe(locks => {
                    const lock = locks.get(lockKey);
                    if (lock && lock.userId === this.currentUserId && lock.sessionId === this.sessionId) {
                        clearTimeout(timeout);
                        subscription.unsubscribe();
                        resolve(true);
                    }
                });
            } else {
                reject(new Error('WebSocket connection not available'));
            }
        });
    }

    public releaseLock(recordId: string, recordType: string): void {
        const unlockRequest = {
            action: 'RELEASE_LOCK',
            recordId: recordId,
            recordType: recordType,
            userId: this.currentUserId,
            sessionId: this.sessionId,
            timestamp: new Date().toISOString()
        };

        if (this.notificationService.isOpen()) {
            this.notificationService.ws.send(`/app/lock_record`, {}, JSON.stringify(unlockRequest));
        }
    }

    public isRecordLocked(recordId: string, recordType: string): boolean {
        const lockKey = `${recordType}_${recordId}`;
        return this.lockedRecords.value.has(lockKey);
    }

    public getRecordLock(recordId: string, recordType: string): RecordLock | null {
        const lockKey = `${recordType}_${recordId}`;
        return this.lockedRecords.value.get(lockKey) || null;
    }

    public isLockedByCurrentUser(recordId: string, recordType: string): boolean {
        const lock = this.getRecordLock(recordId, recordType);
        return lock ? (lock.userId === this.currentUserId && lock.sessionId === this.sessionId) : false;
    }

    public isLockedByOtherUser(recordId: string, recordType: string): boolean {
        const lock = this.getRecordLock(recordId, recordType);
        return lock ? (lock.userId !== this.currentUserId || lock.sessionId !== this.sessionId) : false;
    }

    public getAllLockedRecords(): Observable<Map<string, RecordLock>> {
        return this.lockedRecords.asObservable();
    }

    public getLockConflicts(): Observable<LockConflict> {
        return this.lockConflicts.asObservable();
    }

    public getRefreshPrompts(): Observable<{recordId: string, recordType: string}> {
        return this.refreshPrompts.asObservable();
    }

    public validateBeforeSave(recordId: string, recordType: string): Promise<boolean> {
        return new Promise((resolve, reject) => {
            const validationRequest = {
                action: 'VALIDATE_BEFORE_SAVE',
                recordId: recordId,
                recordType: recordType,
                userId: this.currentUserId,
                sessionId: this.sessionId,
                timestamp: new Date().toISOString()
            };

            if (this.notificationService.isOpen()) {
                this.notificationService.ws.send(`/app/lock_record`, {}, JSON.stringify(validationRequest));
                
                const timeout = setTimeout(() => {
                    reject(new Error('Save validation timeout'));
                }, 3000);

                // Listen for validation response
                const conflictSubscription = this.lockConflicts.subscribe(conflict => {
                    if (conflict.recordId === recordId && conflict.recordType === recordType) {
                        clearTimeout(timeout);
                        conflictSubscription.unsubscribe();
                        resolve(false); // Conflict detected
                    }
                });

                // If no conflict within timeout, assume validation passed
                setTimeout(() => {
                    clearTimeout(timeout);
                    conflictSubscription.unsubscribe();
                    resolve(true);
                }, 1000);
            } else {
                reject(new Error('WebSocket connection not available'));
            }
        });
    }

    public cleanupSessionLocks(): void {
        const cleanupRequest = {
            action: 'CLEANUP_SESSION_LOCKS',
            userId: this.currentUserId,
            sessionId: this.sessionId,
            timestamp: new Date().toISOString()
        };

        if (this.notificationService.isOpen()) {
            this.notificationService.ws.send(`/app/lock_record`, {}, JSON.stringify(cleanupRequest));
        }
    }

    ngOnDestroy(): void {
        if (this.isSubscribed) {
            this.notificationService.unsubscribe('lock_record', this);
            this.isSubscribed = false;
        }
        
        // Cleanup session locks on service destruction
        this.cleanupSessionLocks();
        
        // Complete observables
        this.lockConflicts.complete();
        this.refreshPrompts.complete();
        this.lockedRecords.complete();
    }
}