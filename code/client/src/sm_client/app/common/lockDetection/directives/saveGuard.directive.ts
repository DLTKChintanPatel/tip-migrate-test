'use strict';
import { Directive, ElementRef, Input, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockFormStateService, FormLockState } from '../lockFormState.service';
import { LockNotificationService } from '../lockNotification.service';

@Directive({
    selector: '[tipSaveGuard]'
})
export class SaveGuardDirective implements OnInit, OnDestroy {
    @Input() tipSaveGuard: string = ''; // Record ID
    @Input() saveGuardModule: string = ''; // Module name
    @Input() saveGuardBusinessUnit: string = 'DEFAULT'; // Business unit
    @Input() saveGuardCallback?: () => Promise<any>; // Save callback function
    @Input() saveGuardConfirmMessage?: string; // Custom confirmation message
    @Input() saveGuardShowDialog: boolean = true; // Show confirmation dialog

    private formStateSubscription?: Subscription;
    private currentFormState: FormLockState | null = null;

    constructor(
        private elementRef: ElementRef,
        private lockFormStateService: LockFormStateService,
        private lockNotificationService: LockNotificationService
    ) {}

    ngOnInit(): void {
        if (!this.tipSaveGuard || !this.saveGuardModule) {
            console.warn('SaveGuardDirective: tipSaveGuard (recordId) and saveGuardModule are required');
            return;
        }

        // Subscribe to form state changes
        this.subscribeToFormState();

        // Add save guard class for styling
        this.elementRef.nativeElement.classList.add('tip-save-guard');
    }

    ngOnDestroy(): void {
        this.cleanupSubscription();
    }

    /**
     * Subscribe to form state changes
     */
    private subscribeToFormState(): void {
        this.formStateSubscription = this.lockFormStateService.registerForm(
            this.tipSaveGuard,
            this.saveGuardModule,
            this.saveGuardBusinessUnit
        ).subscribe(
            (formState: FormLockState) => {
                this.currentFormState = formState;
                this.updateElementState(formState);
            },
            error => {
                console.error('Error in save guard subscription:', error);
            }
        );
    }

    /**
     * Update element state based to show save readiness
     */
    private updateElementState(formState: FormLockState): void {
        const element = this.elementRef.nativeElement;
        
        // Remove existing state classes
        element.classList.remove(
            'tip-save-guard--can-save',
            'tip-save-guard--cannot-save',
            'tip-save-guard--readonly',
            'tip-save-guard--dirty'
        );

        // Add appropriate state classes
        if (this.canSave(formState)) {
            element.classList.add('tip-save-guard--can-save');
        } else {
            element.classList.add('tip-save-guard--cannot-save');
        }

        if (formState.isReadOnly) {
            element.classList.add('tip-save-guard--readonly');
        }

        if (formState.isDirty) {
            element.classList.add('tip-save-guard--dirty');
        }

        // Update button text or state if it's a button
        if (element.tagName === 'BUTTON') {
            this.updateButtonState(element, formState);
        }
    }

    /**
     * Update button state and text
     */
    private updateButtonState(button: HTMLButtonElement, formState: FormLockState): void {
        const originalText = button.getAttribute('data-original-text') || button.textContent || 'Save';
        
        // Store original text if not already stored
        if (!button.getAttribute('data-original-text')) {
            button.setAttribute('data-original-text', originalText);
        }

        if (formState.isReadOnly) {
            button.textContent = 'Read Only';
            button.disabled = true;
            button.title = 'Cannot save - record is locked by another user';
        } else if (!formState.isLocked) {
            button.textContent = 'Acquiring Lock...';
            button.disabled = true;
            button.title = 'Acquiring record lock...';
        } else if (!formState.isDirty) {
            button.textContent = originalText;
            button.disabled = true;
            button.title = 'No changes to save';
        } else {
            button.textContent = originalText;
            button.disabled = false;
            button.title = 'Save changes';
        }
    }

    /**
     * Check if save is allowed
     */
    private canSave(formState: FormLockState): boolean {
        return this.lockFormStateService.canSave(
            this.tipSaveGuard,
            this.saveGuardModule,
            this.saveGuardBusinessUnit
        );
    }

    /**
     * Handle click events
     */
    @HostListener('click', ['$event'])
    async onSaveClick(event: Event): Promise<void> {
        event.preventDefault();

        if (!this.currentFormState) {
            console.warn('Save guard: no form state available');
            return;
        }

        // Check if save is allowed
        if (!this.canSave(this.currentFormState)) {
            await this.handleSaveBlocked();
            return;
        }

        // Show confirmation dialog if enabled
        if (this.saveGuardShowDialog) {
            const confirmed = await this.showSaveConfirmation();
            if (!confirmed) {
                return;
            }
        }

        // Attempt to save
        await this.performSave();
    }

    /**
     * Handle save blocked scenario
     */
    private async handleSaveBlocked(): Promise<void> {
        if (!this.currentFormState) return;

        let reason = 'unknown';
        let message = 'Save operation is not allowed.';

        if (this.currentFormState.isReadOnly) {
            reason = 'read_only';
            const lockedBy = this.currentFormState.lockedByName || this.currentFormState.lockedBy;
            message = `Cannot save - record is locked by ${lockedBy || 'another user'}.`;
        } else if (!this.currentFormState.isLocked) {
            reason = 'no_lock';
            message = 'Cannot save - you do not have the lock on this record.';
        } else if (!this.currentFormState.isDirty) {
            reason = 'no_changes';
            message = 'No changes to save.';
        }

        // Show notification
        this.lockNotificationService.showLockConflictNotification(
            this.tipSaveGuard,
            this.saveGuardModule,
            message,
            'warning'
        );

        // Emit form event for centralized handling
        // This will be handled by the LockConfirmDialogComponent
        const event = new CustomEvent('save-blocked', {
            detail: {
                recordId: this.tipSaveGuard,
                moduleName: this.saveGuardModule,
                reason: reason,
                formState: this.currentFormState
            }
        });
        
        window.dispatchEvent(event);
    }

    /**
     * Show save confirmation dialog
     */
    private async showSaveConfirmation(): Promise<boolean> {
        const message = this.saveGuardConfirmMessage || 
            this.generateDefaultConfirmMessage();

        return new Promise((resolve) => {
            // Create a simple confirmation dialog
            // In a real implementation, this could use a more sophisticated modal
            const confirmed = confirm(message);
            resolve(confirmed);
        });
    }

    /**
     * Generate default confirmation message
     */
    private generateDefaultConfirmMessage(): string {
        if (!this.currentFormState) {
            return 'Are you sure you want to save?';
        }

        let message = `Save changes to ${this.saveGuardModule} record ${this.tipSaveGuard}?`;
        
        if (this.currentFormState.isDirty) {
            message += '\\n\\nUnsaved changes will be saved.';
        }

        return message;
    }

    /**
     * Perform the actual save operation
     */
    private async performSave(): Promise<void> {
        if (!this.currentFormState) {
            throw new Error('No form state available for save');
        }

        try {
            // Disable the save button during save
            const element = this.elementRef.nativeElement;
            const originalDisabled = element.disabled;
            const originalText = element.textContent;
            
            element.disabled = true;
            if (element.tagName === 'BUTTON') {
                element.textContent = 'Saving...';
            }

            // Use provided callback or emit save event
            if (this.saveGuardCallback) {
                await this.lockFormStateService.attemptSave(
                    this.tipSaveGuard,
                    this.saveGuardModule,
                    this.saveGuardBusinessUnit,
                    this.saveGuardCallback
                );
            } else {
                // Emit custom save event for parent components to handle
                const saveEvent = new CustomEvent('tip-save-requested', {
                    detail: {
                        recordId: this.tipSaveGuard,
                        moduleName: this.saveGuardModule,
                        businessUnit: this.saveGuardBusinessUnit,
                        formState: this.currentFormState,
                        unsavedChanges: this.lockFormStateService.getUnsavedChanges(
                            this.tipSaveGuard,
                            this.saveGuardModule,
                            this.saveGuardBusinessUnit
                        )
                    }
                });
                
                window.dispatchEvent(saveEvent);
            }

            // Show success notification
            this.lockNotificationService.showLockConflictNotification(
                this.tipSaveGuard,
                this.saveGuardModule,
                'Changes saved successfully.',
                'info'
            );

        } catch (error) {
            console.error('Save failed:', error);
            
            // Show error notification
            this.lockNotificationService.showLockConflictNotification(
                this.tipSaveGuard,
                this.saveGuardModule,
                `Save failed: ${error.message || 'Unknown error'}`,
                'error'
            );
            
            throw error;
            
        } finally {
            // Re-enable the save button
            const element = this.elementRef.nativeElement;
            element.disabled = false;
            
            if (element.tagName === 'BUTTON' && this.currentFormState) {
                this.updateButtonState(element, this.currentFormState);
            }
        }
    }

    /**
     * Handle form data changes (can be called from parent components)
     */
    public onFormDataChange(data: any, fieldName?: string): void {
        this.lockFormStateService.updateFormData(
            this.tipSaveGuard,
            this.saveGuardModule,
            this.saveGuardBusinessUnit,
            data,
            fieldName
        );
    }

    /**
     * Check if the form has unsaved changes
     */
    public hasUnsavedChanges(): boolean {
        return this.lockFormStateService.hasUnsavedChanges(
            this.tipSaveGuard,
            this.saveGuardModule,
            this.saveGuardBusinessUnit
        );
    }

    /**
     * Get current form state
     */
    public getFormState(): FormLockState | null {
        return this.currentFormState;
    }

    /**
     * Clean up subscription
     */
    private cleanupSubscription(): void {
        if (this.formStateSubscription) {
            this.formStateSubscription.unsubscribe();
        }

        // Unregister form from lock management
        this.lockFormStateService.unregisterForm(
            this.tipSaveGuard,
            this.saveGuardModule,
            this.saveGuardBusinessUnit
        );
    }
}