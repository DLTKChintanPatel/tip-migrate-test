'use strict';
import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockDetectionService } from '../lockDetection.service';
import { LockFormStateService, FormLockState } from '../lockFormState.service';
import { RecordLockInfo } from '../../../utils/recordLockUtils';

@Component({
    selector: 'tip-lock-indicator',
    templateUrl: './lockIndicator.html',
    styleUrls: ['./lockIndicator.css']
})
export class LockIndicatorComponent implements OnInit, OnDestroy {
    @Input() recordId: string = '';
    @Input() moduleName: string = '';
    @Input() businessUnit: string = 'DEFAULT';
    @Input() showDetails: boolean = true;
    @Input() size: 'small' | 'medium' | 'large' = 'medium';
    @Input() position: 'inline' | 'badge' | 'overlay' = 'inline';

    public lockState: FormLockState | null = null;
    public connectionStatus: boolean = false;
    public lockInfo: RecordLockInfo | null = null;

    private formStateSubscription?: Subscription;
    private connectionSubscription?: Subscription;

    constructor(
        private lockDetectionService: LockDetectionService,
        private lockFormStateService: LockFormStateService,
        private changeDetector: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        if (!this.recordId || !this.moduleName) {
            console.warn('LockIndicatorComponent: recordId and moduleName are required');
            return;
        }

        this.initializeSubscriptions();
    }

    ngOnDestroy(): void {
        this.cleanupSubscriptions();
    }

    /**
     * Initialize subscriptions to lock state and connection status
     */
    private initializeSubscriptions(): void {
        // Subscribe to form state changes
        this.formStateSubscription = this.lockFormStateService.registerForm(
            this.recordId, 
            this.moduleName, 
            this.businessUnit
        ).subscribe(
            (formState: FormLockState) => {
                this.lockState = formState;
                this.updateLockInfo();
                this.changeDetector.detectChanges();
            },
            error => {
                console.error('Error in form state subscription:', error);
            }
        );

        // Subscribe to connection status
        this.connectionSubscription = this.lockDetectionService.getConnectionStatus()
            .subscribe(
                (status: boolean) => {
                    this.connectionStatus = status;
                    this.changeDetector.detectChanges();
                },
                error => {
                    console.error('Error in connection status subscription:', error);
                }
            );
    }

    /**
     * Update lock information from detection service
     */
    private updateLockInfo(): void {
        if (this.lockState) {
            this.lockInfo = this.lockDetectionService.getCurrentLockState(
                this.moduleName, 
                this.recordId, 
                this.businessUnit
            );
        }
    }

    /**
     * Clean up subscriptions
     */
    private cleanupSubscriptions(): void {
        if (this.formStateSubscription) {
            this.formStateSubscription.unsubscribe();
        }
        
        if (this.connectionSubscription) {
            this.connectionSubscription.unsubscribe();
        }

        // Unregister form from lock management
        this.lockFormStateService.unregisterForm(this.recordId, this.moduleName, this.businessUnit);
    }

    /**
     * Get display status for the lock
     */
    public getLockStatus(): 'unlocked' | 'locked_by_me' | 'locked_by_other' | 'readonly' | 'disconnected' {
        if (!this.connectionStatus) {
            return 'disconnected';
        }

        if (!this.lockState) {
            return 'unlocked';
        }

        if (this.lockState.isReadOnly) {
            return 'readonly';
        }

        if (this.lockState.isLocked) {
            const currentUser = this.getCurrentUser();
            return this.lockState.lockedBy === currentUser ? 'locked_by_me' : 'locked_by_other';
        }

        return 'unlocked';
    }

    /**
     * Get CSS classes for the indicator
     */
    public getIndicatorClasses(): string[] {
        const classes: string[] = ['tip-lock-indicator'];
        
        // Size classes
        classes.push(`tip-lock-indicator--${this.size}`);
        
        // Position classes
        classes.push(`tip-lock-indicator--${this.position}`);
        
        // Status classes
        const status = this.getLockStatus();
        classes.push(`tip-lock-indicator--${status}`);
        
        // Additional state classes
        if (this.lockState?.isDirty) {
            classes.push('tip-lock-indicator--dirty');
        }
        
        return classes;
    }

    /**
     * Get display text for the lock status
     */
    public getLockStatusText(): string {
        const status = this.getLockStatus();
        
        switch (status) {
            case 'locked_by_me':
                return 'Locked by you';
            case 'locked_by_other':
                const lockedBy = this.lockState?.lockedByName || this.lockState?.lockedBy || 'Another user';
                return `Locked by ${lockedBy}`;
            case 'readonly':
                return 'Read-only mode';
            case 'disconnected':
                return 'Connection lost';
            case 'unlocked':
            default:
                return 'Unlocked';
        }
    }

    /**
     * Get tooltip text with detailed information
     */
    public getTooltipText(): string {
        const status = this.getLockStatus();
        let tooltip = this.getLockStatusText();
        
        if (this.lockState) {
            if (this.lockState.isDirty) {
                tooltip += ' (Unsaved changes)';
            }
            
            if (this.lockState.dateLocked) {
                tooltip += `\\nLocked at: ${this.lockState.dateLocked}`;
            }
            
            tooltip += `\\nLast sync: ${this.lockState.lastSyncTime.toLocaleTimeString()}`;
        }
        
        if (!this.connectionStatus) {
            tooltip += '\\nWebSocket connection is down';
        }
        
        return tooltip;
    }

    /**
     * Get icon name for the current status
     */
    public getIconName(): string {
        const status = this.getLockStatus();
        
        switch (status) {
            case 'locked_by_me':
                return 'fa-lock';
            case 'locked_by_other':
                return 'fa-lock';
            case 'readonly':
                return 'fa-eye';
            case 'disconnected':
                return 'fa-exclamation-triangle';
            case 'unlocked':
            default:
                return 'fa-unlock';
        }
    }

    /**
     * Check if the indicator should show a warning
     */
    public shouldShowWarning(): boolean {
        const status = this.getLockStatus();
        return status === 'locked_by_other' || status === 'readonly' || status === 'disconnected';
    }

    /**
     * Check if the indicator should pulsate (for unsaved changes)
     */
    public shouldPulsate(): boolean {
        return this.lockState?.isDirty || false;
    }

    /**
     * Handle click on the indicator
     */
    public onIndicatorClick(): void {
        if (!this.showDetails) {
            return;
        }

        // Emit custom event that parent components can listen to
        const event = new CustomEvent('lock-indicator-clicked', {
            detail: {
                recordId: this.recordId,
                moduleName: this.moduleName,
                lockState: this.lockState,
                status: this.getLockStatus()
            }
        });
        
        // Dispatch on the component's element
        if (document && document.activeElement) {
            document.activeElement.dispatchEvent(event);
        }
    }

    /**
     * Get current user (placeholder - should be implemented based on auth system)
     */
    private getCurrentUser(): string {
        // This should be implemented to get the current user from the auth system
        return 'current_user'; // Placeholder
    }

    /**
     * Public methods for parent components to use
     */
    
    public isLocked(): boolean {
        return this.lockState?.isLocked || false;
    }

    public isReadOnly(): boolean {
        return this.lockState?.isReadOnly || false;
    }

    public isDirty(): boolean {
        return this.lockState?.isDirty || false;
    }

    public isConnected(): boolean {
        return this.connectionStatus;
    }

    public getFormState(): FormLockState | null {
        return this.lockState;
    }
}