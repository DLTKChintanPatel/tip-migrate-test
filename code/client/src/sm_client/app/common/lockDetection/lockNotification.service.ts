'use strict';
import { Injectable } from '@angular/core';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { NotificationService } from '../notification/notification.service';
import { LockConflictNotification, LockDetectionService } from './lockDetection.service';
import { generateRecordLockInfoMessage } from '../../utils/recordLockUtils';
import { showModal, hideModal } from '../../utils/htmlComponentUtils';
import $log from 'hlog';

export interface LockConflictDialog {
    id: string;
    recordId: string;
    moduleName: string;
    message: string;
    options: LockConflictOption[];
    visible: boolean;
    timestamp: Date;
}

export interface LockConflictOption {
    label: string;
    action: 'refresh' | 'override' | 'cancel' | 'readonly';
    variant: 'primary' | 'secondary' | 'warning' | 'danger';
    callback: () => void;
}

@Injectable({
    providedIn: 'root'
})
export class LockNotificationService {
    private conflictDialogSubject = new Subject<LockConflictDialog>();
    private activeDialogs = new Map<string, LockConflictDialog>();
    private dialogVisibilitySubject = new BehaviorSubject<boolean>(false);

    constructor(
        private notificationService: NotificationService,
        private lockDetectionService: LockDetectionService
    ) {
        this.initializeLockConflictSubscription();
    }

    /**
     * Initialize subscription to lock conflicts from lock detection service
     */
    private initializeLockConflictSubscription(): void {
        this.lockDetectionService.getLockConflicts().subscribe(
            (conflict: LockConflictNotification) => {
                this.handleLockConflict(conflict);
            },
            error => {
                $log.error('Error in lock conflict subscription:', error);
            }
        );
    }

    /**
     * Handle incoming lock conflicts
     */
    private handleLockConflict(conflict: LockConflictNotification): void {
        // Show toast notification
        this.showToastNotification(conflict);

        // Create conflict dialog for user interaction
        const dialog = this.createConflictDialog(conflict);
        
        // Store active dialog
        this.activeDialogs.set(dialog.id, dialog);
        
        // Emit dialog for components to handle
        this.conflictDialogSubject.next(dialog);
        this.dialogVisibilitySubject.next(true);
    }

    /**
     * Show toast notification for lock conflict
     */
    private showToastNotification(conflict: LockConflictNotification): void {
        const message = this.formatConflictMessage(conflict);
        
        switch (conflict.conflictType) {
            case 'lock_acquired':
                this.notificationService.warning('Record Lock Conflict', message);
                break;
            case 'data_modified':
                this.notificationService.warning('Data Conflict Detected', message);
                break;
            case 'lock_released':
                this.notificationService.info('Record Lock Released', message);
                break;
            default:
                this.notificationService.info('Lock Status Changed', message);
                break;
        }
    }

    /**
     * Format conflict message for display
     */
    private formatConflictMessage(conflict: LockConflictNotification): string {
        const baseMessage = conflict.message;
        const lockedByInfo = conflict.lockInfo.lockedByName || conflict.lockInfo.lockedBy;
        const timestamp = conflict.lockInfo.dateLocked;
        
        if (lockedByInfo) {
            return `${baseMessage}. Locked by: ${lockedByInfo}${timestamp ? ' at ' + timestamp : ''}`;
        }
        
        return baseMessage;
    }

    /**
     * Create conflict dialog for user interaction
     */
    private createConflictDialog(conflict: LockConflictNotification): LockConflictDialog {
        const dialogId = `lock-conflict-${conflict.recordId}-${Date.now()}`;
        
        const options = this.createConflictOptions(conflict);
        
        return {
            id: dialogId,
            recordId: conflict.recordId,
            moduleName: conflict.moduleName,
            message: this.formatDetailedConflictMessage(conflict),
            options: options,
            visible: true,
            timestamp: conflict.timestamp
        };
    }

    /**
     * Create options for conflict resolution
     */
    private createConflictOptions(conflict: LockConflictNotification): LockConflictOption[] {
        const options: LockConflictOption[] = [];

        // Refresh option - always available
        options.push({
            label: 'Refresh & Reload Data',
            action: 'refresh',
            variant: 'primary',
            callback: () => this.handleRefreshAction(conflict)
        });

        // Continue in read-only mode
        options.push({
            label: 'Continue Read-Only',
            action: 'readonly',
            variant: 'secondary',
            callback: () => this.handleReadOnlyAction(conflict)
        });

        // Override option - with warning
        if (conflict.conflictType === 'lock_acquired') {
            options.push({
                label: 'Override Lock (Risk of Data Loss)',
                action: 'override',
                variant: 'warning',
                callback: () => this.handleOverrideAction(conflict)
            });
        }

        // Cancel/Close option
        options.push({
            label: 'Cancel',
            action: 'cancel',
            variant: 'secondary',
            callback: () => this.handleCancelAction(conflict)
        });

        return options;
    }

    /**
     * Format detailed conflict message
     */
    private formatDetailedConflictMessage(conflict: LockConflictNotification): string {
        let message = `Record ${conflict.recordId} in ${conflict.moduleName} has a lock conflict.\n\n`;
        
        switch (conflict.conflictType) {
            case 'lock_acquired':
                message += `This record has been locked by ${conflict.lockInfo.lockedByName || conflict.lockInfo.lockedBy}.`;
                if (conflict.lockInfo.dateLocked) {
                    message += ` Lock acquired at: ${conflict.lockInfo.dateLocked}`;
                }
                message += '\n\nAny changes you make may conflict with changes being made by the other user.';
                break;
                
            case 'data_modified':
                message += 'The record data has been modified by another user while you have it open.';
                message += '\n\nYour current changes may overwrite the other user\'s changes.';
                break;
                
            case 'lock_released':
                message += 'The record lock has been released by another user.';
                message += '\n\nYou may now be able to acquire the lock if needed.';
                break;
        }
        
        message += '\n\nWhat would you like to do?';
        return message;
    }

    /**
     * Handle refresh action
     */
    private handleRefreshAction(conflict: LockConflictNotification): void {
        this.dismissDialog(conflict.recordId);
        
        // Emit refresh event that components can listen to
        this.emitRefreshRequest(conflict);
        
        this.notificationService.info('Refreshing Data', 'Reloading current record data...');
    }

    /**
     * Handle read-only action
     */
    private handleReadOnlyAction(conflict: LockConflictNotification): void {
        this.dismissDialog(conflict.recordId);
        
        // Emit read-only mode event
        this.emitReadOnlyMode(conflict);
        
        this.notificationService.info('Read-Only Mode', 'Record is now in read-only mode.');
    }

    /**
     * Handle override action
     */
    private handleOverrideAction(conflict: LockConflictNotification): void {
        // Show additional confirmation dialog
        const confirmMessage = 'Are you sure you want to override the lock? This may result in data loss if the other user is actively making changes.';
        
        if (confirm(confirmMessage)) {
            this.dismissDialog(conflict.recordId);
            
            // Attempt to acquire lock forcefully
            this.lockDetectionService.acquireLock(
                conflict.moduleName, 
                conflict.recordId, 
                'DEFAULT' // TODO: Get actual business unit
            );
            
            this.notificationService.warning('Lock Override', 'Attempting to override the record lock...');
        }
    }

    /**
     * Handle cancel action
     */
    private handleCancelAction(conflict: LockConflictNotification): void {
        this.dismissDialog(conflict.recordId);
    }

    /**
     * Dismiss dialog by record ID
     */
    private dismissDialog(recordId: string): void {
        // Find and remove dialog
        for (const [dialogId, dialog] of this.activeDialogs.entries()) {
            if (dialog.recordId === recordId) {
                this.activeDialogs.delete(dialogId);
                break;
            }
        }
        
        // Update visibility if no active dialogs
        this.dialogVisibilitySubject.next(this.activeDialogs.size > 0);
    }

    /**
     * Emit refresh request
     */
    private emitRefreshRequest(conflict: LockConflictNotification): void {
        // Components can subscribe to this to handle refresh
        // This could be enhanced to use a more specific event bus
        const event = new CustomEvent('lock-conflict-refresh', {
            detail: {
                recordId: conflict.recordId,
                moduleName: conflict.moduleName,
                timestamp: conflict.timestamp
            }
        });
        
        window.dispatchEvent(event);
    }

    /**
     * Emit read-only mode event
     */
    private emitReadOnlyMode(conflict: LockConflictNotification): void {
        const event = new CustomEvent('lock-conflict-readonly', {
            detail: {
                recordId: conflict.recordId,
                moduleName: conflict.moduleName,
                timestamp: conflict.timestamp
            }
        });
        
        window.dispatchEvent(event);
    }

    /**
     * Get conflict dialogs observable
     */
    public getConflictDialogs(): Observable<LockConflictDialog> {
        return this.conflictDialogSubject.asObservable();
    }

    /**
     * Get dialog visibility observable
     */
    public getDialogVisibility(): Observable<boolean> {
        return this.dialogVisibilitySubject.asObservable();
    }

    /**
     * Get active dialogs
     */
    public getActiveDialogs(): Map<string, LockConflictDialog> {
        return new Map(this.activeDialogs);
    }

    /**
     * Show custom notification for lock conflicts
     */
    public showLockConflictNotification(
        recordId: string, 
        moduleName: string, 
        message: string, 
        type: 'info' | 'warning' | 'error' = 'warning'
    ): void {
        const title = `Lock Conflict - ${moduleName}`;
        
        switch (type) {
            case 'info':
                this.notificationService.info(title, message);
                break;
            case 'warning':
                this.notificationService.warning(title, message);
                break;
            case 'error':
                this.notificationService.error(title, message);
                break;
        }
    }

    /**
     * Clear all active conflict dialogs
     */
    public clearAllDialogs(): void {
        this.activeDialogs.clear();
        this.dialogVisibilitySubject.next(false);
    }

    /**
     * Check if there are active conflict dialogs for a record
     */
    public hasActiveDialogForRecord(recordId: string): boolean {
        for (const dialog of this.activeDialogs.values()) {
            if (dialog.recordId === recordId) {
                return true;
            }
        }
        return false;
    }
}