'use strict';
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockNotificationService, LockConflictDialog } from '../lockNotification.service';
import { LockFormStateService, FormStateEvent } from '../lockFormState.service';

@Component({
    selector: 'tip-lock-confirm-dialog',
    templateUrl: './lockConfirmDialog.html',
    styleUrls: ['./lockConfirmDialog.css']
})
export class LockConfirmDialogComponent implements OnInit, OnDestroy {
    public currentDialog: LockConflictDialog | null = null;
    public isVisible: boolean = false;
    public isProcessing: boolean = false;

    private dialogSubscription?: Subscription;
    private visibilitySubscription?: Subscription;
    private formEventSubscription?: Subscription;

    constructor(
        private lockNotificationService: LockNotificationService,
        private lockFormStateService: LockFormStateService,
        private changeDetector: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.initializeSubscriptions();
    }

    ngOnDestroy(): void {
        this.cleanupSubscriptions();
    }

    /**
     * Initialize subscriptions
     */
    private initializeSubscriptions(): void {
        // Subscribe to conflict dialogs
        this.dialogSubscription = this.lockNotificationService.getConflictDialogs()
            .subscribe(
                (dialog: LockConflictDialog) => {
                    this.currentDialog = dialog;
                    this.isVisible = dialog.visible;
                    this.changeDetector.detectChanges();
                },
                error => {
                    console.error('Error in dialog subscription:', error);
                }
            );

        // Subscribe to dialog visibility
        this.visibilitySubscription = this.lockNotificationService.getDialogVisibility()
            .subscribe(
                (visible: boolean) => {
                    this.isVisible = visible;
                    if (!visible) {
                        this.currentDialog = null;
                    }
                    this.changeDetector.detectChanges();
                },
                error => {
                    console.error('Error in visibility subscription:', error);
                }
            );

        // Subscribe to form events for save blocking notifications
        this.formEventSubscription = this.lockFormStateService.getFormEvents()
            .subscribe(
                (event: FormStateEvent) => {
                    if (event.type === 'save_blocked') {
                        this.showSaveBlockedDialog(event);
                    }
                },
                error => {
                    console.error('Error in form event subscription:', error);
                }
            );
    }

    /**
     * Clean up subscriptions
     */
    private cleanupSubscriptions(): void {
        if (this.dialogSubscription) {
            this.dialogSubscription.unsubscribe();
        }
        
        if (this.visibilitySubscription) {
            this.visibilitySubscription.unsubscribe();
        }
        
        if (this.formEventSubscription) {
            this.formEventSubscription.unsubscribe();
        }
    }

    /**
     * Show save blocked dialog
     */
    private showSaveBlockedDialog(event: FormStateEvent): void {
        const reason = event.data?.reason || 'unknown';
        let message = `Cannot save record ${event.recordId} in ${event.moduleName}.\\n\\n`;
        
        switch (reason) {
            case 'read_only':
                message += 'The record is currently in read-only mode due to another user having the lock.';
                break;
            case 'no_lock':
                message += 'You do not currently have the lock on this record.';
                break;
            default:
                message += 'Save operation is not allowed at this time.';
                break;
        }
        
        message += '\\n\\nWhat would you like to do?';

        const saveBlockedDialog: LockConflictDialog = {
            id: `save-blocked-${event.recordId}-${Date.now()}`,
            recordId: event.recordId,
            moduleName: event.moduleName,
            message: message,
            options: [
                {
                    label: 'Try to Acquire Lock',
                    action: 'refresh',
                    variant: 'primary',
                    callback: () => this.handleAcquireLock(event)
                },
                {
                    label: 'Discard Changes',
                    action: 'cancel',
                    variant: 'danger',
                    callback: () => this.handleDiscardChanges(event)
                },
                {
                    label: 'Cancel',
                    action: 'cancel',
                    variant: 'secondary',
                    callback: () => this.handleCancel()
                }
            ],
            visible: true,
            timestamp: event.timestamp
        };

        this.currentDialog = saveBlockedDialog;
        this.isVisible = true;
        this.changeDetector.detectChanges();
    }

    /**
     * Handle option selection
     */
    public onOptionClick(option: any): void {
        if (this.isProcessing) {
            return;
        }

        this.isProcessing = true;
        
        try {
            option.callback();
        } catch (error) {
            console.error('Error executing option callback:', error);
        } finally {
            setTimeout(() => {
                this.isProcessing = false;
                this.changeDetector.detectChanges();
            }, 500);
        }
    }

    /**
     * Handle acquire lock action
     */
    private handleAcquireLock(event: FormStateEvent): void {
        // Attempt to acquire lock through form state service
        // This would typically trigger a lock acquisition request
        const formState = this.lockFormStateService.getFormState(
            event.recordId, 
            event.moduleName, 
            'DEFAULT'
        );
        
        if (formState) {
            // Emit custom event for parent components to handle
            this.emitCustomEvent('lock-acquire-requested', {
                recordId: event.recordId,
                moduleName: event.moduleName,
                timestamp: new Date()
            });
        }
        
        this.closeDialog();
    }

    /**
     * Handle discard changes action
     */
    private handleDiscardChanges(event: FormStateEvent): void {
        // Emit custom event for parent components to handle
        this.emitCustomEvent('lock-discard-changes', {
            recordId: event.recordId,
            moduleName: event.moduleName,
            timestamp: new Date()
        });
        
        this.closeDialog();
    }

    /**
     * Handle cancel action
     */
    private handleCancel(): void {
        this.closeDialog();
    }

    /**
     * Close the current dialog
     */
    public closeDialog(): void {
        this.isVisible = false;
        this.currentDialog = null;
        this.lockNotificationService.clearAllDialogs();
        this.changeDetector.detectChanges();
    }

    /**
     * Handle backdrop click
     */
    public onBackdropClick(event: Event): void {
        if (event.target === event.currentTarget) {
            this.closeDialog();
        }
    }

    /**
     * Handle escape key
     */
    public onKeyDown(event: KeyboardEvent): void {
        if (event.key === 'Escape') {
            this.closeDialog();
        }
    }

    /**
     * Get CSS classes for the dialog
     */
    public getDialogClasses(): string[] {
        const classes = ['tip-lock-dialog'];
        
        if (this.currentDialog) {
            // Add classes based on conflict type if available
            if (this.currentDialog.message.includes('read-only')) {
                classes.push('tip-lock-dialog--readonly');
            } else if (this.currentDialog.message.includes('locked by')) {
                classes.push('tip-lock-dialog--locked');
            } else if (this.currentDialog.message.includes('Cannot save')) {
                classes.push('tip-lock-dialog--save-blocked');
            }
        }
        
        if (this.isProcessing) {
            classes.push('tip-lock-dialog--processing');
        }
        
        return classes;
    }

    /**
     * Get CSS classes for options
     */
    public getOptionClasses(option: any): string[] {
        const classes = ['tip-lock-dialog__option'];
        
        switch (option.variant) {
            case 'primary':
                classes.push('tip-lock-dialog__option--primary');
                break;
            case 'secondary':
                classes.push('tip-lock-dialog__option--secondary');
                break;
            case 'warning':
                classes.push('tip-lock-dialog__option--warning');
                break;
            case 'danger':
                classes.push('tip-lock-dialog__option--danger');
                break;
        }
        
        if (this.isProcessing) {
            classes.push('tip-lock-dialog__option--disabled');
        }
        
        return classes;
    }

    /**
     * Get dialog title based on content
     */
    public getDialogTitle(): string {
        if (!this.currentDialog) {
            return 'Lock Conflict';
        }
        
        if (this.currentDialog.message.includes('Cannot save')) {
            return 'Save Blocked';
        } else if (this.currentDialog.message.includes('read-only')) {
            return 'Read-Only Mode';
        } else if (this.currentDialog.message.includes('locked by')) {
            return 'Record Locked';
        }
        
        return 'Lock Conflict';
    }

    /**
     * Check if dialog has critical actions
     */
    public hasCriticalActions(): boolean {
        if (!this.currentDialog) {
            return false;
        }
        
        return this.currentDialog.options.some(option => 
            option.variant === 'danger' || option.variant === 'warning'
        );
    }

    /**
     * Emit custom event for parent components
     */
    private emitCustomEvent(eventName: string, detail: any): void {
        const event = new CustomEvent(eventName, { detail });
        window.dispatchEvent(event);
    }

    /**
     * Check if we should show the dialog
     */
    public shouldShowDialog(): boolean {
        return this.isVisible && this.currentDialog !== null;
    }

    /**
     * Get formatted message for display
     */
    public getFormattedMessage(): string {
        if (!this.currentDialog) {
            return '';
        }
        
        return this.currentDialog.message.replace(/\\n/g, '\\n');
    }
}