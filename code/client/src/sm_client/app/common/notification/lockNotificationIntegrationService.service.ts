import { Injectable } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { RealTimeNotificationService, LockEventData } from './realTimeNotificationService.service';
import { LockConflictResolutionComponent, LockConflictResolutionData, LockConflictAction } from '../../components/lockConflictResolution/lockConflictResolution.component';
import { NotificationPreferencesComponent } from '../../components/notificationPreferences/notificationPreferences.component';

@Injectable({
    providedIn: 'root',
})
export class LockNotificationIntegrationService {
    
    constructor(
        private realTimeNotificationService: RealTimeNotificationService,
        private modalService: BsModalService
    ) {}

    /**
     * Easy integration method for components to enable lock notifications
     * @param moduleName - The module name (e.g., 'nonconformance', 'ipInspect')
     * @param recordId - The record ID
     * @param businessUnit - The business unit
     * @param component - The component instance
     * @param options - Additional options for customization
     */
    enableLockNotifications(
        moduleName: string, 
        recordId: number, 
        businessUnit: string, 
        component: any,
        options: {
            showStatusIndicator?: boolean;
            statusIndicatorPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'inline';
            statusIndicatorSize?: 'small' | 'medium' | 'large';
            autoResolveConflicts?: boolean;
            customConflictHandler?: (lockEvent: LockEventData) => void;
        } = {}
    ): void {
        const defaultOptions = {
            showStatusIndicator: true,
            statusIndicatorPosition: 'top-right' as const,
            statusIndicatorSize: 'medium' as const,
            autoResolveConflicts: true,
            customConflictHandler: undefined
        };

        const config = { ...defaultOptions, ...options };

        // Subscribe to lock events
        this.realTimeNotificationService.subscribeToLockEvents(
            moduleName,
            recordId,
            businessUnit,
            {
                ...component,
                onNotificationArrived: (data: any, topic: string) => {
                    // Handle lock conflicts automatically if enabled
                    if (config.autoResolveConflicts && data.lockAction === 'CONFLICT') {
                        if (config.customConflictHandler) {
                            config.customConflictHandler(data);
                        } else {
                            this.showLockConflictResolutionModal(data);
                        }
                    }

                    // Call original handler if it exists
                    if (component.onNotificationArrived) {
                        component.onNotificationArrived(data, topic);
                    }
                }
            }
        );

        // Add status indicator to component if requested
        if (config.showStatusIndicator && component.element) {
            this.addStatusIndicatorToElement(
                component.element,
                moduleName,
                recordId,
                businessUnit,
                config.statusIndicatorPosition,
                config.statusIndicatorSize
            );
        }
    }

    /**
     * Disable lock notifications for a component
     */
    disableLockNotifications(moduleName: string, recordId: number, businessUnit: string): void {
        this.realTimeNotificationService.unsubscribeFromLockEvents(moduleName, recordId, businessUnit);
    }

    /**
     * Show lock conflict resolution modal
     */
    showLockConflictResolutionModal(
        lockEvent: LockEventData,
        options: {
            showRefreshOption?: boolean;
            showForceOverrideOption?: boolean;
            showWaitOption?: boolean;
            escalationMode?: boolean;
            timeRemaining?: number;
        } = {}
    ): Promise<LockConflictAction> {
        return new Promise((resolve) => {
            const modalRef: BsModalRef = this.modalService.show(LockConflictResolutionComponent, {
                initialState: {
                    lockEvent,
                    showRefreshOption: options.showRefreshOption ?? true,
                    showForceOverrideOption: options.showForceOverrideOption ?? true,
                    showWaitOption: options.showWaitOption ?? true,
                    escalationMode: options.escalationMode ?? false,
                    timeRemaining: options.timeRemaining
                } as LockConflictResolutionData,
                backdrop: 'static',
                keyboard: false,
                class: 'modal-lg'
            });

            modalRef.content.onClose.subscribe((action: LockConflictAction) => {
                resolve(action);
            });
        });
    }

    /**
     * Show notification preferences modal
     */
    showNotificationPreferencesModal(): Promise<void> {
        return new Promise((resolve) => {
            const modalRef: BsModalRef = this.modalService.show(NotificationPreferencesComponent, {
                backdrop: 'static',
                keyboard: true,
                class: 'modal-lg'
            });

            modalRef.onHidden.subscribe(() => {
                resolve();
            });
        });
    }

    /**
     * Add status indicator to DOM element
     */
    private addStatusIndicatorToElement(
        element: HTMLElement,
        moduleName: string,
        recordId: number,
        businessUnit: string,
        position: string,
        size: string
    ): void {
        // Create lock status indicator element
        const indicator = document.createElement('lock-status-indicator');
        indicator.setAttribute('moduleName', moduleName);
        indicator.setAttribute('recordId', recordId.toString());
        indicator.setAttribute('businessUnit', businessUnit);
        indicator.setAttribute('position', position);
        indicator.setAttribute('size', size);
        indicator.setAttribute('showTooltip', 'true');

        // Add to parent element with relative positioning
        if (element.style.position !== 'relative' && element.style.position !== 'absolute') {
            element.style.position = 'relative';
        }

        element.appendChild(indicator);
    }

    /**
     * Get current lock status for a record
     */
    getLockStatus(moduleName: string, recordId: number, businessUnit: string) {
        return this.realTimeNotificationService.getLockStatusIndicator(moduleName, recordId, businessUnit);
    }

    /**
     * Get all current lock statuses
     */
    getAllLockStatuses() {
        return this.realTimeNotificationService.getAllLockStatusIndicators();
    }

    /**
     * Update notification preferences
     */
    updatePreferences(preferences: any): void {
        this.realTimeNotificationService.updateNotificationPreferences(preferences);
    }

    /**
     * Get current notification preferences
     */
    getPreferences() {
        return this.realTimeNotificationService.getNotificationPreferences();
    }

    /**
     * Utility method to create a lock notification subscription topic
     */
    createLockTopic(moduleName: string, recordId: number, businessUnit: string): string {
        return `${moduleName}${recordId}${businessUnit}`;
    }

    /**
     * Force unlock a record (admin function)
     */
    forceUnlockRecord(moduleName: string, recordId: number, businessUnit: string): void {
        const lockEvent: LockEventData = {
            lockId: this.createLockTopic(moduleName, recordId, businessUnit),
            recordId,
            moduleName,
            businessUnit,
            lockAction: 'RELEASED'
        };

        // Trigger force unlock through WebSocket
        this.realTimeNotificationService['executeForceOverride'](lockEvent);
    }

    /**
     * Test all notification types
     */
    testNotifications(): void {
        const testLockEvent: LockEventData = {
            lockId: 'test_lock',
            recordId: 12345,
            moduleName: 'test',
            businessUnit: 'TEST',
            lockAction: 'ACQUIRED',
            lockedBy: 'testuser',
            lockedByName: 'Test User',
            dateLocked: new Date()
        };

        // Test toast notification
        this.realTimeNotificationService['showLockAcquiredNotification'](testLockEvent);

        // Test conflict modal after 2 seconds
        setTimeout(() => {
            testLockEvent.lockAction = 'CONFLICT';
            testLockEvent.conflictMessage = 'This is a test lock conflict message';
            this.showLockConflictResolutionModal(testLockEvent);
        }, 2000);
    }
}