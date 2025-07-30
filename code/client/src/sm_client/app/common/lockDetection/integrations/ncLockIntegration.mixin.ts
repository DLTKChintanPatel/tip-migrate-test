'use strict';
import { OnInit, OnDestroy, Injectable } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockFormStateService, FormLockState, FormStateEvent } from '../lockFormState.service';
import { LockNotificationService } from '../lockNotification.service';
import { LockDetectionService } from '../lockDetection.service';

/**
 * Mixin interface for NC components that need lock detection
 */
export interface NCLockAware {
    // Required properties that NC components should have
    ncId?: string | number;
    moduleName?: string;
    businessUnit?: string;
    
    // Lock-related properties added by mixin
    lockState?: FormLockState | null;
    isReadOnlyMode?: boolean;
    hasUnsavedChanges?: boolean;
    
    // Methods that will be added by mixin
    initializeLockDetection?(): void;
    onLockStateChanged?(lockState: FormLockState): void;
    onSaveRequested?(saveCallback: () => Promise<any>): Promise<any>;
    refreshRecordData?(): Promise<void>;
    setReadOnlyMode?(readonly: boolean): void;
}

/**
 * Mixin function to add lock detection capabilities to NC components
 */
export function NCLockIntegrationMixin<T extends new (...args: any[]) => any>(Base: T) {
    @Injectable()
    class NCLockAwareComponent extends Base implements OnInit, OnDestroy, NCLockAware {
        // Lock-related properties
        public lockState: FormLockState | null = null;
        public isReadOnlyMode: boolean = false;
        public hasUnsavedChanges: boolean = false;

        // Private subscriptions
        private lockStateSubscription?: Subscription;
        private lockEventSubscription?: Subscription;
        private customEventListeners: (() => void)[] = [];

        // Injected services (these should be available in the component)
        private lockFormStateService!: LockFormStateService;
        private lockNotificationService!: LockNotificationService;
        private lockDetectionService!: LockDetectionService;

        constructor(...args: any[]) {
            super(...args);
        }

        ngOnInit(): void {
            // Call parent ngOnInit if it exists
            if (super.ngOnInit) {
                super.ngOnInit();
            }

            // Initialize lock detection after a short delay to ensure component is ready
            setTimeout(() => {
                this.initializeLockDetection();
            }, 100);
        }

        ngOnDestroy(): void {
            this.cleanupLockDetection();

            // Call parent ngOnDestroy if it exists
            if (super.ngOnDestroy) {
                super.ngOnDestroy();
            }
        }

        /**
         * Initialize lock detection for this NC component
         */
        public initializeLockDetection(): void {
            const recordId = this.getRecordId();
            const moduleName = this.getModuleName();
            const businessUnit = this.getBusinessUnit();

            if (!recordId || !moduleName) {
                console.warn('NC Lock Integration: recordId and moduleName are required for lock detection');
                return;
            }

            // Subscribe to form state changes
            this.lockStateSubscription = this.lockFormStateService.registerForm(
                recordId,
                moduleName,
                businessUnit
            ).subscribe(
                (lockState: FormLockState) => {
                    this.lockState = lockState;
                    this.isReadOnlyMode = lockState.isReadOnly;
                    this.hasUnsavedChanges = lockState.isDirty;
                    
                    // Call component-specific handler
                    this.onLockStateChanged(lockState);
                },
                error => {
                    console.error('Error in NC lock state subscription:', error);
                }
            );

            // Subscribe to form events
            this.lockEventSubscription = this.lockFormStateService.getFormEvents()
                .subscribe(
                    (event: FormStateEvent) => {
                        if (event.recordId === recordId && event.moduleName === moduleName) {
                            this.handleFormEvent(event);
                        }
                    },
                    error => {
                        console.error('Error in NC form event subscription:', error);
                    }
                );

            // Set up custom event listeners
            this.setupCustomEventListeners();
        }

        /**
         * Handle lock state changes (can be overridden by components)
         */
        public onLockStateChanged(lockState: FormLockState): void {
            // Update form fields based on lock state
            this.updateFormFieldStates(lockState);
            
            // Show/hide lock indicators
            this.updateLockIndicators(lockState);
            
            // Handle read-only mode
            if (lockState.isReadOnly && !this.isReadOnlyMode) {
                this.enterReadOnlyMode();
            } else if (!lockState.isReadOnly && this.isReadOnlyMode) {
                this.exitReadOnlyMode();
            }
        }

        /**
         * Handle save requests with lock checking
         */
        public async onSaveRequested(saveCallback: () => Promise<any>): Promise<any> {
            const recordId = this.getRecordId();
            const moduleName = this.getModuleName();
            const businessUnit = this.getBusinessUnit();

            if (!recordId || !moduleName) {
                throw new Error('Cannot save: recordId and moduleName are required');
            }

            return this.lockFormStateService.attemptSave(
                recordId,
                moduleName,
                businessUnit,
                saveCallback
            );
        }

        /**
         * Update form data and mark as dirty
         */
        public updateFormData(data: any, fieldName?: string): void {
            const recordId = this.getRecordId();
            const moduleName = this.getModuleName();
            const businessUnit = this.getBusinessUnit();

            if (recordId && moduleName) {
                this.lockFormStateService.updateFormData(
                    recordId,
                    moduleName,
                    businessUnit,
                    data,
                    fieldName
                );
            }
        }

        /**
         * Refresh record data (can be overridden by components)
         */
        public async refreshRecordData(): Promise<void> {
            // Default implementation - components should override this
            console.log('Refreshing record data...');
            
            // Emit custom event for parent to handle
            const event = new CustomEvent('nc-refresh-requested', {
                detail: {
                    recordId: this.getRecordId(),
                    moduleName: this.getModuleName()
                }
            });
            
            window.dispatchEvent(event);
        }

        /**
         * Set read-only mode (can be overridden by components)
         */
        public setReadOnlyMode(readonly: boolean): void {
            this.isReadOnlyMode = readonly;
            
            // Update all form fields
            if (this.lockState) {
                this.updateFormFieldStates(this.lockState);
            }
        }

        /**
         * Handle form events
         */
        private handleFormEvent(event: FormStateEvent): void {
            switch (event.type) {
                case 'lock_acquired':
                    this.onLockAcquired(event);
                    break;
                case 'lock_lost':
                    this.onLockLost(event);
                    break;
                case 'readonly_mode':
                    this.onReadOnlyMode(event);
                    break;
                case 'save_blocked':
                    this.onSaveBlocked(event);
                    break;
            }
        }

        /**
         * Handle lock acquired event
         */
        private onLockAcquired(event: FormStateEvent): void {
            this.lockNotificationService.showLockConflictNotification(
                event.recordId,
                event.moduleName,
                'Record lock acquired successfully',
                'info'
            );
        }

        /**
         * Handle lock lost event
         */
        private onLockLost(event: FormStateEvent): void {
            this.lockNotificationService.showLockConflictNotification(
                event.recordId,
                event.moduleName,
                'Record lock has been lost. Data will be refreshed.',
                'warning'
            );

            // Auto-refresh data when lock is lost
            setTimeout(() => {
                this.refreshRecordData();
            }, 1000);
        }

        /**
         * Handle read-only mode event
         */
        private onReadOnlyMode(event: FormStateEvent): void {
            this.setReadOnlyMode(true);
            
            this.lockNotificationService.showLockConflictNotification(
                event.recordId,
                event.moduleName,
                'Record is now in read-only mode',
                'info'
            );
        }

        /**
         * Handle save blocked event
         */
        private onSaveBlocked(event: FormStateEvent): void {
            const reason = event.data?.reason || 'unknown';
            let message = 'Save operation blocked';
            
            switch (reason) {
                case 'read_only':
                    message = 'Cannot save - record is in read-only mode';
                    break;
                case 'no_lock':
                    message = 'Cannot save - record lock not acquired';
                    break;
            }

            this.lockNotificationService.showLockConflictNotification(
                event.recordId,
                event.moduleName,
                message,
                'warning'
            );
        }

        /**
         * Update form field states based on lock status
         */
        private updateFormFieldStates(lockState: FormLockState): void {
            // This is a generic implementation
            // Components can override this for more specific behavior
            const formElements = document.querySelectorAll(`[data-nc-id="${this.getRecordId()}"] input, [data-nc-id="${this.getRecordId()}"] textarea, [data-nc-id="${this.getRecordId()}"] select, [data-nc-id="${this.getRecordId()}"] button`);
            
            formElements.forEach((element: any) => {
                if (lockState.isReadOnly) {
                    element.setAttribute('readonly', 'true');
                    element.classList.add('nc-readonly');
                } else {
                    element.removeAttribute('readonly');
                    element.classList.remove('nc-readonly');
                }
            });
        }

        /**
         * Update lock indicators
         */
        private updateLockIndicators(lockState: FormLockState): void {
            // Add or update lock indicators in the UI
            // This is a placeholder - components can override for specific behavior
            const indicatorElements = document.querySelectorAll(`.nc-lock-indicator[data-record-id="${this.getRecordId()}"]`);
            
            indicatorElements.forEach((element: any) => {
                element.className = 'nc-lock-indicator';
                
                if (lockState.isReadOnly) {
                    element.classList.add('nc-lock-indicator--readonly');
                } else if (lockState.isLocked) {
                    element.classList.add('nc-lock-indicator--locked');
                }
                
                if (lockState.isDirty) {
                    element.classList.add('nc-lock-indicator--dirty');
                }
            });
        }

        /**
         * Enter read-only mode
         */
        private enterReadOnlyMode(): void {
            this.isReadOnlyMode = true;
            
            // Add visual indicators
            const container = document.querySelector(`[data-nc-id="${this.getRecordId()}"]`);
            if (container) {
                container.classList.add('nc-readonly-mode');
            }
        }

        /**
         * Exit read-only mode
         */
        private exitReadOnlyMode(): void {
            this.isReadOnlyMode = false;
            
            // Remove visual indicators
            const container = document.querySelector(`[data-nc-id="${this.getRecordId()}"]`);
            if (container) {
                container.classList.remove('nc-readonly-mode');
            }
        }

        /**
         * Set up custom event listeners
         */
        private setupCustomEventListeners(): void {
            // Listen for refresh requests
            const refreshListener = (event: any) => {
                if (event.detail?.recordId === this.getRecordId()) {
                    this.refreshRecordData();
                }
            };
            window.addEventListener('lock-conflict-refresh', refreshListener);
            this.customEventListeners.push(() => {
                window.removeEventListener('lock-conflict-refresh', refreshListener);
            });

            // Listen for discard changes requests
            const discardListener = (event: any) => {
                if (event.detail?.recordId === this.getRecordId()) {
                    this.onDiscardChanges();
                }
            };
            window.addEventListener('lock-discard-changes', discardListener);
            this.customEventListeners.push(() => {
                window.removeEventListener('lock-discard-changes', discardListener);
            });
        }

        /**
         * Handle discard changes request
         */
        private onDiscardChanges(): void {
            // Clear unsaved changes
            if (this.lockState) {
                // Reset form to last saved state
                this.refreshRecordData();
            }
        }

        /**
         * Get record ID (components should implement this)
         */
        private getRecordId(): string {
            // Try to get from component properties
            if (this.ncId !== undefined) {
                return this.ncId.toString();
            }
            
            // Fallback to extracting from URL or other sources
            const match = window.location.pathname.match(/\/nc\/(\d+)/);
            return match ? match[1] : '';
        }

        /**
         * Get module name (components should implement this)
         */
        private getModuleName(): string {
            return this.moduleName || 'nonconformance';
        }

        /**
         * Get business unit (components should implement this)
         */
        private getBusinessUnit(): string {
            return this.businessUnit || 'DEFAULT';
        }

        /**
         * Clean up lock detection
         */
        private cleanupLockDetection(): void {
            // Clean up subscriptions
            if (this.lockStateSubscription) {
                this.lockStateSubscription.unsubscribe();
            }
            
            if (this.lockEventSubscription) {
                this.lockEventSubscription.unsubscribe();
            }

            // Clean up custom event listeners
            this.customEventListeners.forEach(cleanup => cleanup());
            this.customEventListeners = [];

            // Unregister form
            const recordId = this.getRecordId();
            const moduleName = this.getModuleName();
            const businessUnit = this.getBusinessUnit();

            if (recordId && moduleName && this.lockFormStateService) {
                this.lockFormStateService.unregisterForm(recordId, moduleName, businessUnit);
            }
        }
    }

    return NCLockAwareComponent;
}

/**
 * Utility function to create a lock-aware NC component
 */
export function createLockAwareNCComponent<T extends new (...args: any[]) => any>(BaseComponent: T) {
    return NCLockIntegrationMixin(BaseComponent);
}