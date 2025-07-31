import { Injectable, OnDestroy } from '@angular/core';
import { LockStateService } from './lockState.service';

@Injectable({
    providedIn: 'root',
})
export class LockStateHelperService implements OnDestroy {
    private activeLocks = new Set<string>();

    constructor(private lockStateService: LockStateService) {
        // Listen for page unload to cleanup locks
        window.addEventListener('beforeunload', this.handlePageUnload.bind(this));
        
        // Listen for visibility change to cleanup locks when tab is closed
        document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    }

    /**
     * Auto-acquire lock when component starts editing a record
     */
    async autoAcquireLock(recordId: string, recordType: string): Promise<boolean> {
        const lockKey = `${recordType}_${recordId}`;
        
        if (this.activeLocks.has(lockKey)) {
            return true; // Already locked by this session
        }

        try {
            const success = await this.lockStateService.acquireLock(recordId, recordType);
            if (success) {
                this.activeLocks.add(lockKey);
            }
            return success;
        } catch (error) {
            console.error('Failed to auto-acquire lock:', error);
            return false;
        }
    }

    /**
     * Auto-release lock when component finishes with a record
     */
    autoReleaseLock(recordId: string, recordType: string): void {
        const lockKey = `${recordType}_${recordId}`;
        
        if (this.activeLocks.has(lockKey)) {
            this.lockStateService.releaseLock(recordId, recordType);
            this.activeLocks.delete(lockKey);
        }
    }

    /**
     * Validate before save - returns true if safe to save, false if conflict detected
     */
    async validateBeforeSave(recordId: string, recordType: string): Promise<boolean> {
        try {
            return await this.lockStateService.validateBeforeSave(recordId, recordType);
        } catch (error) {
            console.error('Save validation failed:', error);
            return false;
        }
    }

    /**
     * Check if current user can edit the record
     */
    canEditRecord(recordId: string, recordType: string): boolean {
        if (!this.lockStateService.isRecordLocked(recordId, recordType)) {
            return true; // Not locked, can edit
        }
        
        return this.lockStateService.isLockedByCurrentUser(recordId, recordType);
    }

    /**
     * Get user-friendly lock status message
     */
    getLockStatusMessage(recordId: string, recordType: string): string {
        if (!this.lockStateService.isRecordLocked(recordId, recordType)) {
            return 'Available for editing';
        }
        
        if (this.lockStateService.isLockedByCurrentUser(recordId, recordType)) {
            return 'Locked by you';
        }
        
        const lock = this.lockStateService.getRecordLock(recordId, recordType);
        return lock ? `Locked by ${lock.userName}` : 'Locked by another user';
    }

    /**
     * Setup event listeners for lock-related events
     */
    setupEventListeners(component: any): void {
        // Listen for refresh events
        window.addEventListener('refreshPromptAccepted', (event: CustomEvent) => {
            if (component.onRefreshRequested) {
                component.onRefreshRequested(event.detail);
            }
        });

        // Listen for conflict events
        window.addEventListener('lockConflictRefresh', (event: CustomEvent) => {
            if (component.onConflictRefresh) {
                component.onConflictRefresh(event.detail);
            }
        });

        window.addEventListener('lockConflictDiscard', (event: CustomEvent) => {
            if (component.onConflictDiscard) {
                component.onConflictDiscard(event.detail);
            }
        });
    }

    /**
     * Cleanup event listeners
     */
    cleanupEventListeners(): void {
        window.removeEventListener('refreshPromptAccepted', this.handleRefreshEvent);
        window.removeEventListener('lockConflictRefresh', this.handleConflictRefresh);
        window.removeEventListener('lockConflictDiscard', this.handleConflictDiscard);
    }

    private handleRefreshEvent = (event: CustomEvent) => {
        // Global refresh handler if needed
    }

    private handleConflictRefresh = (event: CustomEvent) => {
        // Global conflict refresh handler if needed
    }

    private handleConflictDiscard = (event: CustomEvent) => {
        // Global conflict discard handler if needed
    }

    private handlePageUnload(): void {
        // Release all active locks when page is unloaded
        this.cleanupAllLocks();
    }

    private handleVisibilityChange(): void {
        if (document.hidden) {
            // Optionally release locks when tab becomes hidden
            // This can be configured based on business requirements
        }
    }

    private cleanupAllLocks(): void {
        // Release all locks held by this session
        this.lockStateService.cleanupSessionLocks();
        this.activeLocks.clear();
    }

    ngOnDestroy(): void {
        this.cleanupAllLocks();
        this.cleanupEventListeners();
        
        // Remove event listeners
        window.removeEventListener('beforeunload', this.handlePageUnload);
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
}