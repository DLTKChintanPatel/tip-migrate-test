'use strict';
import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2, HostListener } from '@angular/core';
import { Subscription } from 'rxjs';
import { LockFormStateService, FormLockState } from '../lockFormState.service';

@Directive({
    selector: '[tipLockAware]'
})
export class LockAwareDirective implements OnInit, OnDestroy {
    @Input() tipLockAware: string = ''; // Record ID
    @Input() lockAwareModule: string = ''; // Module name
    @Input() lockAwareBusinessUnit: string = 'DEFAULT'; // Business unit
    @Input() lockAwareShowIndicator: boolean = true; // Show visual indicator
    @Input() lockAwareDisableOnLock: boolean = true; // Disable element when locked by others

    private formStateSubscription?: Subscription;
    private originalClasses: string[] = [];
    private lockIndicatorElement?: HTMLElement;

    constructor(
        private elementRef: ElementRef,
        private renderer: Renderer2,
        private lockFormStateService: LockFormStateService
    ) {}

    ngOnInit(): void {
        if (!this.tipLockAware || !this.lockAwareModule) {
            console.warn('LockAwareDirective: tipLockAware (recordId) and lockAwareModule are required');
            return;
        }

        // Store original classes
        this.originalClasses = Array.from(this.elementRef.nativeElement.classList);

        // Subscribe to form state changes
        this.subscribeToLockState();

        // Add lock-aware class for styling
        this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware');
    }

    ngOnDestroy(): void {
        this.cleanupSubscription();
        this.removeLockIndicator();
    }

    /**
     * Subscribe to lock state changes
     */
    private subscribeToLockState(): void {
        this.formStateSubscription = this.lockFormStateService.registerForm(
            this.tipLockAware,
            this.lockAwareModule,
            this.lockAwareBusinessUnit
        ).subscribe(
            (formState: FormLockState) => {
                this.updateElementState(formState);
            },
            error => {
                console.error('Error in lock aware subscription:', error);
            }
        );
    }

    /**
     * Update element state based on lock status
     */
    private updateElementState(formState: FormLockState): void {
        // Remove existing lock classes
        this.removeLockClasses();

        // Determine lock status
        const isLocked = formState.isLocked;
        const isReadOnly = formState.isReadOnly;
        const isDirty = formState.isDirty;
        const isLockedByOther = isLocked && isReadOnly;

        // Add appropriate classes
        if (isLockedByOther) {
            this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware--locked-by-other');
        } else if (isLocked) {
            this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware--locked-by-me');
        } else {
            this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware--unlocked');
        }

        if (isReadOnly) {
            this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware--readonly');
        }

        if (isDirty) {
            this.renderer.addClass(this.elementRef.nativeElement, 'tip-lock-aware--dirty');
        }

        // Handle element disabling
        if (this.lockAwareDisableOnLock && isReadOnly) {
            this.disableElement();
        } else {
            this.enableElement();
        }

        // Update or create lock indicator
        if (this.lockAwareShowIndicator) {
            this.updateLockIndicator(formState);
        }

        // Set aria attributes for accessibility
        this.updateAriaAttributes(formState);
    }

    /**
     * Remove lock-related classes
     */
    private removeLockClasses(): void {
        const lockClasses = [
            'tip-lock-aware--locked-by-me',
            'tip-lock-aware--locked-by-other',
            'tip-lock-aware--unlocked',
            'tip-lock-aware--readonly',
            'tip-lock-aware--dirty'
        ];

        lockClasses.forEach(className => {
            this.renderer.removeClass(this.elementRef.nativeElement, className);
        });
    }

    /**
     * Disable the element
     */
    private disableElement(): void {
        const element = this.elementRef.nativeElement;
        
        // Handle different element types
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') {
            this.renderer.setProperty(element, 'disabled', true);
        } else if (element.tagName === 'BUTTON') {
            this.renderer.setProperty(element, 'disabled', true);
        } else {
            // For other elements, add a disabled class and pointer-events none
            this.renderer.addClass(element, 'tip-lock-aware--disabled');
            this.renderer.setStyle(element, 'pointer-events', 'none');
            this.renderer.setStyle(element, 'opacity', '0.6');
        }

        this.renderer.setAttribute(element, 'aria-disabled', 'true');
    }

    /**
     * Enable the element
     */
    private enableElement(): void {
        const element = this.elementRef.nativeElement;
        
        // Handle different element types
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') {
            this.renderer.removeProperty(element, 'disabled');
        } else if (element.tagName === 'BUTTON') {
            this.renderer.removeProperty(element, 'disabled');
        } else {
            // For other elements, remove disabled styles
            this.renderer.removeClass(element, 'tip-lock-aware--disabled');
            this.renderer.removeStyle(element, 'pointer-events');
            this.renderer.removeStyle(element, 'opacity');
        }

        this.renderer.removeAttribute(element, 'aria-disabled');
    }

    /**
     * Update or create lock indicator
     */
    private updateLockIndicator(formState: FormLockState): void {
        if (!this.lockIndicatorElement) {
            this.createLockIndicator();
        }

        if (this.lockIndicatorElement) {
            // Update indicator content
            this.updateIndicatorContent(formState);
        }
    }

    /**
     * Create lock indicator element
     */
    private createLockIndicator(): void {
        const indicator = this.renderer.createElement('span');
        this.renderer.addClass(indicator, 'tip-lock-aware__indicator');
        
        // Position the indicator
        const parent = this.elementRef.nativeElement.parentElement;
        if (parent) {
            this.renderer.setStyle(parent, 'position', 'relative');
            this.renderer.appendChild(parent, indicator);
            this.lockIndicatorElement = indicator;
        }
    }

    /**
     * Update indicator content based on form state
     */
    private updateIndicatorContent(formState: FormLockState): void {
        if (!this.lockIndicatorElement) return;

        // Clear existing content
        this.lockIndicatorElement.innerHTML = '';

        // Create icon
        const icon = this.renderer.createElement('i');
        let iconClass = 'fas ';
        let statusClass = '';

        if (formState.isReadOnly) {
            iconClass += 'fa-lock';
            statusClass = 'tip-lock-aware__indicator--locked-by-other';
        } else if (formState.isLocked) {
            iconClass += 'fa-lock-open';
            statusClass = 'tip-lock-aware__indicator--locked-by-me';
        } else {
            iconClass += 'fa-unlock';
            statusClass = 'tip-lock-aware__indicator--unlocked';
        }

        if (formState.isDirty) {
            statusClass += ' tip-lock-aware__indicator--dirty';
        }

        this.renderer.setAttribute(icon, 'class', iconClass);
        this.renderer.addClass(this.lockIndicatorElement, statusClass);
        this.renderer.appendChild(this.lockIndicatorElement, icon);

        // Add tooltip
        const tooltip = this.generateTooltip(formState);
        this.renderer.setAttribute(this.lockIndicatorElement, 'title', tooltip);
    }

    /**
     * Generate tooltip text
     */
    private generateTooltip(formState: FormLockState): string {
        let tooltip = '';

        if (formState.isReadOnly) {
            const lockedBy = formState.lockedByName || formState.lockedBy;
            tooltip = `Locked by ${lockedBy || 'another user'}`;
        } else if (formState.isLocked) {
            tooltip = 'Locked by you';
        } else {
            tooltip = 'Unlocked';
        }

        if (formState.isDirty) {
            tooltip += ' (unsaved changes)';
        }

        return tooltip;
    }

    /**
     * Remove lock indicator
     */
    private removeLockIndicator(): void {
        if (this.lockIndicatorElement) {
            this.renderer.removeChild(
                this.lockIndicatorElement.parentElement,
                this.lockIndicatorElement
            );
            this.lockIndicatorElement = undefined;
        }
    }

    /**
     * Update ARIA attributes for accessibility
     */
    private updateAriaAttributes(formState: FormLockState): void {
        const element = this.elementRef.nativeElement;

        if (formState.isReadOnly) {
            this.renderer.setAttribute(element, 'aria-readonly', 'true');
            const lockedBy = formState.lockedByName || formState.lockedBy;
            this.renderer.setAttribute(element, 'aria-description', 
                `This field is locked by ${lockedBy || 'another user'}`);
        } else {
            this.renderer.removeAttribute(element, 'aria-readonly');
            this.renderer.removeAttribute(element, 'aria-description');
        }
    }

    /**
     * Handle click events on locked elements
     */
    @HostListener('click', ['$event'])
    onElementClick(event: Event): void {
        const formState = this.lockFormStateService.getFormState(
            this.tipLockAware,
            this.lockAwareModule,
            this.lockAwareBusinessUnit
        );

        if (formState && formState.isReadOnly) {
            // Prevent action on read-only elements
            event.preventDefault();
            event.stopPropagation();

            // Show notification about the lock
            const lockedBy = formState.lockedByName || formState.lockedBy;
            console.info(`Cannot modify: locked by ${lockedBy || 'another user'}`);
        }
    }

    /**
     * Handle focus events on locked elements
     */
    @HostListener('focus', ['$event'])
    onElementFocus(event: FocusEvent): void {
        const formState = this.lockFormStateService.getFormState(
            this.tipLockAware,
            this.lockAwareModule,
            this.lockAwareBusinessUnit
        );

        if (formState && formState.isReadOnly) {
            // Remove focus from read-only elements
            (event.target as HTMLElement)?.blur();
        }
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
            this.tipLockAware,
            this.lockAwareModule,
            this.lockAwareBusinessUnit
        );
    }
}