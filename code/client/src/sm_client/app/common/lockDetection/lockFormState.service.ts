'use strict';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, Subscription } from 'rxjs';
import { LockDetectionService, LockStateChange } from './lockDetection.service';
import { LockNotificationService } from './lockNotification.service';
import $log from 'hlog';

export interface FormLockState {
    recordId: string;
    moduleName: string;
    businessUnit: string;
    isLocked: boolean;
    isReadOnly: boolean;
    isDirty: boolean;
    lockedBy?: string;
    lockedByName?: string;
    dateLocked?: string | Date;
    lastSyncTime: Date;
    unsavedChanges: any;
}

export interface FormStateEvent {
    type: 'lock_acquired' | 'lock_lost' | 'readonly_mode' | 'dirty_state_changed' | 'save_blocked';
    recordId: string;
    moduleName: string;
    data?: any;
    timestamp: Date;
}

@Injectable({
    providedIn: 'root'
})
export class LockFormStateService {
    private formStates = new Map<string, FormLockState>();
    private formStateSubject = new BehaviorSubject<Map<string, FormLockState>>(new Map());
    private formEventSubject = new Subject<FormStateEvent>();
    private lockSubscriptions = new Map<string, Subscription>();

    constructor(
        private lockDetectionService: LockDetectionService,
        private lockNotificationService: LockNotificationService
    ) {
        this.initializeEventListeners();
    }

    /**
     * Initialize event listeners for lock conflicts
     */
    private initializeEventListeners(): void {
        // Listen for refresh requests
        window.addEventListener('lock-conflict-refresh', (event: any) => {
            this.handleRefreshRequest(event.detail);
        });

        // Listen for read-only mode requests
        window.addEventListener('lock-conflict-readonly', (event: any) => {
            this.handleReadOnlyRequest(event.detail);
        });
    }

    /**
     * Register a form for lock management
     */
    public registerForm(
        recordId: string, 
        moduleName: string, 
        businessUnit: string = 'DEFAULT',
        initialData?: any
    ): Observable<FormLockState> {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        
        // Create initial form state
        const formState: FormLockState = {
            recordId: recordId,
            moduleName: moduleName,
            businessUnit: businessUnit,
            isLocked: false,
            isReadOnly: false,
            isDirty: false,
            lastSyncTime: new Date(),
            unsavedChanges: initialData ? { ...initialData } : {}
        };

        // Store form state
        this.formStates.set(formKey, formState);
        this.emitFormStateChange();

        // Subscribe to lock events for this record
        this.subscribeLockEvents(recordId, moduleName, businessUnit);

        // Attempt to acquire lock
        this.acquireLock(recordId, moduleName, businessUnit);

        // Return observable for this specific form state
        return new Observable(observer => {
            const subscription = this.formStateSubject.subscribe(states => {
                const currentState = states.get(formKey);
                if (currentState) {
                    observer.next({ ...currentState });
                }
            });

            return () => subscription.unsubscribe();
        });
    }

    /**
     * Unregister a form from lock management
     */
    public unregisterForm(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): void {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        
        // Release lock
        this.releaseLock(recordId, moduleName, businessUnit);
        
        // Clean up subscriptions
        const subscription = this.lockSubscriptions.get(formKey);
        if (subscription) {
            subscription.unsubscribe();
            this.lockSubscriptions.delete(formKey);
        }

        // Remove form state
        this.formStates.delete(formKey);
        this.emitFormStateChange();
    }

    /**
     * Subscribe to lock events for a specific form
     */
    private subscribeLockEvents(recordId: string, moduleName: string, businessUnit: string): void {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        
        // Clean up existing subscription
        const existingSubscription = this.lockSubscriptions.get(formKey);
        if (existingSubscription) {
            existingSubscription.unsubscribe();
        }

        // Create new subscription
        const subscription = this.lockDetectionService.subscribeLockEvents(moduleName, recordId, businessUnit)
            .subscribe(
                (lockChange: LockStateChange) => {
                    this.handleLockStateChange(lockChange);
                },
                error => {
                    $log.error('Error in lock event subscription:', error);
                }
            );

        this.lockSubscriptions.set(formKey, subscription);
    }

    /**
     * Handle lock state changes
     */
    private handleLockStateChange(lockChange: LockStateChange): void {
        const formKey = this.getFormKey(lockChange.recordId, lockChange.moduleName, lockChange.businessUnit);
        const formState = this.formStates.get(formKey);
        
        if (!formState) {
            return; // Form not registered
        }

        // Update form state based on lock change
        const wasLocked = formState.isLocked;
        formState.isLocked = lockChange.isLocked;
        formState.lockedBy = lockChange.lockInfo.lockedBy;
        formState.lockedByName = lockChange.lockInfo.lockedByName;
        formState.dateLocked = lockChange.lockInfo.dateLocked;
        formState.lastSyncTime = lockChange.timestamp;

        // Determine if we lost the lock
        if (wasLocked && !lockChange.isLocked) {
            this.handleLockLost(formState);
        } else if (!wasLocked && lockChange.isLocked) {
            this.handleLockAcquired(formState);
        }

        this.emitFormStateChange();
    }

    /**
     * Handle lock acquired
     */
    private handleLockAcquired(formState: FormLockState): void {
        // Check if we are the lock owner
        const currentUser = this.getCurrentUser();
        
        if (formState.lockedBy === currentUser) {
            // We acquired the lock
            formState.isReadOnly = false;
            
            this.emitFormEvent({
                type: 'lock_acquired',
                recordId: formState.recordId,
                moduleName: formState.moduleName,
                timestamp: new Date()
            });
        } else {
            // Someone else has the lock
            formState.isReadOnly = true;
            
            this.emitFormEvent({
                type: 'lock_lost',
                recordId: formState.recordId,
                moduleName: formState.moduleName,
                data: { lockedBy: formState.lockedByName || formState.lockedBy },
                timestamp: new Date()
            });
        }
    }

    /**
     * Handle lock lost
     */
    private handleLockLost(formState: FormLockState): void {
        formState.isReadOnly = true;
        
        this.emitFormEvent({
            type: 'lock_lost',
            recordId: formState.recordId,
            moduleName: formState.moduleName,
            timestamp: new Date()
        });
    }

    /**
     * Update form data and mark as dirty
     */
    public updateFormData(
        recordId: string, 
        moduleName: string, 
        businessUnit: string = 'DEFAULT',
        data: any,
        fieldName?: string
    ): void {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        const formState = this.formStates.get(formKey);
        
        if (!formState) {
            $log.warn(`Form not registered: ${formKey}`);
            return;
        }

        // Update unsaved changes
        if (fieldName) {
            formState.unsavedChanges[fieldName] = data;
        } else {
            formState.unsavedChanges = { ...formState.unsavedChanges, ...data };
        }

        // Mark as dirty
        const wasDirty = formState.isDirty;
        formState.isDirty = true;

        if (!wasDirty) {
            this.emitFormEvent({
                type: 'dirty_state_changed',
                recordId: formState.recordId,
                moduleName: formState.moduleName,
                data: { isDirty: true },
                timestamp: new Date()
            });
        }

        this.emitFormStateChange();
    }

    /**
     * Check if save is allowed
     */
    public canSave(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): boolean {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        const formState = this.formStates.get(formKey);
        
        if (!formState) {
            return false;
        }

        return formState.isLocked && !formState.isReadOnly && formState.isDirty;
    }

    /**
     * Attempt to save form data
     */
    public attemptSave(
        recordId: string, 
        moduleName: string, 
        businessUnit: string = 'DEFAULT',
        saveCallback: () => Promise<any>
    ): Promise<any> {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        const formState = this.formStates.get(formKey);
        
        if (!formState) {
            return Promise.reject(new Error('Form not registered'));
        }

        // Check if save is allowed
        if (!this.canSave(recordId, moduleName, businessUnit)) {
            this.emitFormEvent({
                type: 'save_blocked',
                recordId: formState.recordId,
                moduleName: formState.moduleName,
                data: { 
                    reason: formState.isReadOnly ? 'read_only' : 'no_lock',
                    isLocked: formState.isLocked,
                    isReadOnly: formState.isReadOnly 
                },
                timestamp: new Date()
            });
            
            return Promise.reject(new Error('Save not allowed - record is read-only or not locked'));
        }

        // Attempt save
        return saveCallback()
            .then(result => {
                // Clear dirty state on successful save
                formState.isDirty = false;
                formState.unsavedChanges = {};
                formState.lastSyncTime = new Date();
                
                this.emitFormEvent({
                    type: 'dirty_state_changed',
                    recordId: formState.recordId,
                    moduleName: formState.moduleName,
                    data: { isDirty: false },
                    timestamp: new Date()
                });
                
                this.emitFormStateChange();
                return result;
            })
            .catch(error => {
                $log.error('Save failed:', error);
                throw error;
            });
    }

    /**
     * Handle refresh request from conflict resolution
     */
    private handleRefreshRequest(detail: any): void {
        const formKey = this.getFormKey(detail.recordId, detail.moduleName, 'DEFAULT');
        const formState = this.formStates.get(formKey);
        
        if (formState) {
            // Clear unsaved changes and reset dirty state
            formState.unsavedChanges = {};
            formState.isDirty = false;
            formState.lastSyncTime = new Date();
            
            this.emitFormStateChange();
            
            // Emit refresh event for components to handle
            this.emitFormEvent({
                type: 'lock_lost', // Treat as lock lost to trigger data reload
                recordId: detail.recordId,
                moduleName: detail.moduleName,
                timestamp: new Date()
            });
        }
    }

    /**
     * Handle read-only mode request from conflict resolution
     */
    private handleReadOnlyRequest(detail: any): void {
        const formKey = this.getFormKey(detail.recordId, detail.moduleName, 'DEFAULT');
        const formState = this.formStates.get(formKey);
        
        if (formState) {
            formState.isReadOnly = true;
            
            this.emitFormStateChange();
            
            this.emitFormEvent({
                type: 'readonly_mode',
                recordId: detail.recordId,
                moduleName: detail.moduleName,
                timestamp: new Date()
            });
        }
    }

    /**
     * Acquire lock for form
     */
    private acquireLock(recordId: string, moduleName: string, businessUnit: string): void {
        this.lockDetectionService.acquireLock(moduleName, recordId, businessUnit);
    }

    /**
     * Release lock for form
     */
    private releaseLock(recordId: string, moduleName: string, businessUnit: string): void {
        this.lockDetectionService.releaseLock(moduleName, recordId, businessUnit);
    }

    /**
     * Get current user (placeholder - should be implemented based on auth system)
     */
    private getCurrentUser(): string {
        // This should be implemented to get the current user from the auth system
        return 'current_user'; // Placeholder
    }

    /**
     * Generate form key
     */
    private getFormKey(recordId: string, moduleName: string, businessUnit: string): string {
        return `${moduleName}_${recordId}_${businessUnit}`;
    }

    /**
     * Emit form state change
     */
    private emitFormStateChange(): void {
        this.formStateSubject.next(new Map(this.formStates));
    }

    /**
     * Emit form event
     */
    private emitFormEvent(event: FormStateEvent): void {
        this.formEventSubject.next(event);
    }

    /**
     * Get form states observable
     */
    public getFormStates(): Observable<Map<string, FormLockState>> {
        return this.formStateSubject.asObservable();
    }

    /**
     * Get form events observable
     */
    public getFormEvents(): Observable<FormStateEvent> {
        return this.formEventSubject.asObservable();
    }

    /**
     * Get specific form state
     */
    public getFormState(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): FormLockState | null {
        const formKey = this.getFormKey(recordId, moduleName, businessUnit);
        return this.formStates.get(formKey) || null;
    }

    /**
     * Check if form has unsaved changes
     */
    public hasUnsavedChanges(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): boolean {
        const formState = this.getFormState(recordId, moduleName, businessUnit);
        return formState ? formState.isDirty : false;
    }

    /**
     * Get unsaved changes for a form
     */
    public getUnsavedChanges(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): any {
        const formState = this.getFormState(recordId, moduleName, businessUnit);
        return formState ? { ...formState.unsavedChanges } : {};
    }

    /**
     * Clear all form states (for cleanup)
     */
    public clearAllFormStates(): void {
        // Clean up all subscriptions
        this.lockSubscriptions.forEach(subscription => {
            subscription.unsubscribe();
        });
        this.lockSubscriptions.clear();

        // Clear form states
        this.formStates.clear();
        this.emitFormStateChange();
    }
}