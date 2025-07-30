import { Component, OnInit, OnDestroy, ElementRef } from '@angular/core';
import { LockNotificationIntegrationService } from '../../common/notification/lockNotificationIntegrationService.service';
import { LockEventData } from '../../common/notification/realTimeNotificationService.service';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';

@Component({
    selector: 'sample-lock-integration',
    templateUrl: './sampleLockIntegration.html',
    styleUrls: ['./sampleLockIntegration.css']
})
export class SampleLockIntegrationComponent implements OnInit, OnDestroy {
    
    // Sample data - in real implementation, these would come from your data
    moduleName: string = 'nonconformance';
    recordId: number = 12345;
    businessUnit: string = 'MAIN';
    
    // Component state
    isLoading: boolean = false;
    isEditing: boolean = false;
    hasLock: boolean = false;
    
    vari: any[];

    constructor(
        private lockNotificationService: LockNotificationIntegrationService,
        private angularDataService: AngularDataService,
        private elementRef: ElementRef
    ) {
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        this.enableLockNotifications();
    }

    ngOnDestroy(): void {
        this.disableLockNotifications();
    }

    /**
     * Enable lock notifications for this component
     */
    private enableLockNotifications(): void {
        this.lockNotificationService.enableLockNotifications(
            this.moduleName,
            this.recordId,
            this.businessUnit,
            {
                name: `SampleComponent_${this.moduleName}_${this.recordId}`,
                element: this.elementRef.nativeElement,
                onNotificationArrived: (data: any, topic: string) => {
                    this.handleLockNotification(data, topic);
                }
            },
            {
                showStatusIndicator: true,
                statusIndicatorPosition: 'top-right',
                statusIndicatorSize: 'medium',
                autoResolveConflicts: true,
                customConflictHandler: (lockEvent: LockEventData) => {
                    this.handleCustomLockConflict(lockEvent);
                }
            }
        );
    }

    /**
     * Disable lock notifications
     */
    private disableLockNotifications(): void {
        this.lockNotificationService.disableLockNotifications(
            this.moduleName,
            this.recordId,
            this.businessUnit
        );
    }

    /**
     * Handle lock notification events
     */
    private handleLockNotification(data: any, topic: string): void {
        console.log('Lock notification received:', data, topic);
        
        switch (data.lockAction) {
            case 'ACQUIRED':
                this.hasLock = true;
                this.isEditing = true;
                break;
            case 'RELEASED':
                this.hasLock = false;
                this.isEditing = false;
                break;
            case 'CONFLICT':
                this.handleLockConflict(data);
                break;
            case 'TIMEOUT':
                this.handleLockTimeout(data);
                break;
        }
    }

    /**
     * Handle lock conflicts
     */
    private handleLockConflict(lockEvent: LockEventData): void {
        console.log('Lock conflict detected:', lockEvent);
        
        // The auto-resolution will handle this, but you can add custom logic here
        this.isEditing = false;
    }

    /**
     * Custom lock conflict handler
     */
    private handleCustomLockConflict(lockEvent: LockEventData): void {
        console.log('Custom lock conflict handler:', lockEvent);
        
        // Show the conflict resolution modal with custom options
        this.lockNotificationService.showLockConflictResolutionModal(lockEvent, {
            showRefreshOption: true,
            showForceOverrideOption: true,
            showWaitOption: true,
            escalationMode: false
        }).then((action) => {
            this.handleConflictResolutionAction(action, lockEvent);
        });
    }

    /**
     * Handle the result of conflict resolution
     */
    private handleConflictResolutionAction(action: string, lockEvent: LockEventData): void {
        console.log('Conflict resolution action:', action, lockEvent);
        
        switch (action) {
            case 'REFRESH':
                this.refreshData();
                break;
            case 'FORCE_OVERRIDE':
                this.forceOverrideLock();
                break;
            case 'WAIT':
                this.waitForLockRelease();
                break;
            case 'CANCEL':
                this.cancelEdit();
                break;
        }
    }

    /**
     * Handle lock timeout
     */
    private handleLockTimeout(lockEvent: LockEventData): void {
        console.log('Lock timeout:', lockEvent);
        this.hasLock = false;
        this.isEditing = false;
    }

    /**
     * Attempt to acquire lock and start editing
     */
    startEdit(): void {
        this.isLoading = true;
        
        // Simulate lock acquisition API call
        setTimeout(() => {
            this.isLoading = false;
            this.hasLock = true;
            this.isEditing = true;
            
            // In real implementation, you would make an API call to acquire the lock
            console.log('Lock acquired for editing');
        }, 1000);
    }

    /**
     * Save changes and release lock
     */
    saveChanges(): void {
        this.isLoading = true;
        
        // Simulate save API call
        setTimeout(() => {
            this.isLoading = false;
            this.hasLock = false;
            this.isEditing = false;
            
            // In real implementation, you would make an API call to save and release lock
            console.log('Changes saved and lock released');
        }, 1000);
    }

    /**
     * Cancel editing and release lock
     */
    cancelEdit(): void {
        this.isLoading = true;
        
        // Simulate cancel API call
        setTimeout(() => {
            this.isLoading = false;
            this.hasLock = false;
            this.isEditing = false;
            
            // In real implementation, you would make an API call to release lock
            console.log('Edit cancelled and lock released');
        }, 500);
    }

    /**
     * Refresh data from server
     */
    private refreshData(): void {
        this.isLoading = true;
        
        setTimeout(() => {
            this.isLoading = false;
            console.log('Data refreshed');
            // Reload the page or refresh data
            window.location.reload();
        }, 1000);
    }

    /**
     * Force override the lock
     */
    private forceOverrideLock(): void {
        this.isLoading = true;
        
        setTimeout(() => {
            this.isLoading = false;
            this.hasLock = true;
            this.isEditing = true;
            console.log('Lock force overridden');
        }, 1000);
    }

    /**
     * Wait for lock release
     */
    private waitForLockRelease(): void {
        console.log('Waiting for lock release...');
        // The notification system will automatically notify when lock is released
    }

    /**
     * Show notification preferences
     */
    showPreferences(): void {
        this.lockNotificationService.showNotificationPreferencesModal();
    }

    /**
     * Test notifications
     */
    testNotifications(): void {
        this.lockNotificationService.testNotifications();
    }

    /**
     * Get current lock status
     */
    get currentLockStatus() {
        return this.lockNotificationService.getLockStatus(
            this.moduleName,
            this.recordId,
            this.businessUnit
        );
    }

    /**
     * Check if record is currently locked by someone else
     */
    get isLockedByOther(): boolean {
        const status = this.currentLockStatus;
        return status?.isLocked && !this.hasLock;
    }

    /**
     * Get lock holder information
     */
    get lockHolderInfo(): string {
        const status = this.currentLockStatus;
        if (status?.isLocked) {
            return `${status.lockedByName || status.lockedBy} since ${status.dateLocked}`;
        }
        return '';
    }

    private getVariMessage(key: string): string {
        return this.vari && this.vari[0] && this.vari[0][key] ? this.vari[0][key] : key;
    }
}