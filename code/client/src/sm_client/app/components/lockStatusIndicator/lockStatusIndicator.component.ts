import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockStateService, RecordLock } from '../../common/lockStateService/lockState.service';

@Component({
    selector: 'app-lock-status-indicator',
    templateUrl: './lockStatusIndicator.html'
})
export class LockStatusIndicatorComponent implements OnInit, OnDestroy {
    @Input() recordId: string;
    @Input() recordType: string;
    @Input() showDetails: boolean = true;
    @Input() position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' = 'top-right';

    lockStatus: 'unlocked' | 'locked-by-me' | 'locked-by-other' = 'unlocked';
    lockDetails: RecordLock | null = null;
    private subscription: Subscription;

    constructor(private lockStateService: LockStateService) {}

    ngOnInit(): void {
        if (!this.recordId || !this.recordType) {
            console.error('LockStatusIndicator: recordId and recordType are required');
            return;
        }

        this.subscription = this.lockStateService.getAllLockedRecords().subscribe(locks => {
            this.updateLockStatus(locks);
        });

        // Initial status check
        this.checkInitialLockStatus();
    }

    private checkInitialLockStatus(): void {
        const lock = this.lockStateService.getRecordLock(this.recordId, this.recordType);
        if (lock) {
            this.lockDetails = lock;
            this.lockStatus = this.lockStateService.isLockedByCurrentUser(this.recordId, this.recordType) 
                ? 'locked-by-me' 
                : 'locked-by-other';
        } else {
            this.lockStatus = 'unlocked';
            this.lockDetails = null;
        }
    }

    private updateLockStatus(locks: Map<string, RecordLock>): void {
        const lockKey = `${this.recordType}_${this.recordId}`;
        const lock = locks.get(lockKey);
        
        if (lock) {
            this.lockDetails = lock;
            this.lockStatus = this.lockStateService.isLockedByCurrentUser(this.recordId, this.recordType) 
                ? 'locked-by-me' 
                : 'locked-by-other';
        } else {
            this.lockStatus = 'unlocked';
            this.lockDetails = null;
        }
    }

    get statusIcon(): string {
        switch (this.lockStatus) {
            case 'locked-by-me':
                return 'fa fa-lock text-success';
            case 'locked-by-other':
                return 'fa fa-lock text-danger';
            default:
                return 'fa fa-unlock text-muted';
        }
    }

    get statusText(): string {
        switch (this.lockStatus) {
            case 'locked-by-me':
                return 'Locked by you';
            case 'locked-by-other':
                return `Locked by ${this.lockDetails?.userName || 'another user'}`;
            default:
                return 'Available';
        }
    }

    get statusClass(): string {
        const baseClass = `lock-status-indicator lock-status-${this.lockStatus} position-${this.position}`;
        return baseClass;
    }

    get lockDuration(): string {
        if (!this.lockDetails) return '';
        
        const now = new Date();
        const lockedAt = new Date(this.lockDetails.lockedAt);
        const diffMs = now.getTime() - lockedAt.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} min ago`;
        
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h ${diffMins % 60}m ago`;
        
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays}d ${diffHours % 24}h ago`;
    }

    onLockClick(): void {
        if (this.lockStatus === 'locked-by-me') {
            this.releaseLock();
        } else if (this.lockStatus === 'unlocked') {
            this.acquireLock();
        }
        // For 'locked-by-other', no action is allowed
    }

    private acquireLock(): void {
        this.lockStateService.acquireLock(this.recordId, this.recordType)
            .then(success => {
                if (success) {
                    console.log(`Lock acquired for ${this.recordType} ${this.recordId}`);
                }
            })
            .catch(error => {
                console.error('Failed to acquire lock:', error);
                // Could emit an event or show a notification here
            });
    }

    private releaseLock(): void {
        this.lockStateService.releaseLock(this.recordId, this.recordType);
        console.log(`Lock released for ${this.recordType} ${this.recordId}`);
    }

    ngOnDestroy(): void {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}