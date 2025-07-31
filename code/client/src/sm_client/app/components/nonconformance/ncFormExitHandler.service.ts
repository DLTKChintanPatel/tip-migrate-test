import { Injectable, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject, fromEvent } from 'rxjs';
import { NcFormLockManagerService, FormLockState } from './ncFormLockManager.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../common/notification/notification.service';

export interface FormExitEvent {
    type: 'NAVIGATION' | 'WINDOW_CLOSE' | 'TAB_CLOSE' | 'REFRESH' | 'MANUAL';
    hasUnsavedChanges: boolean;
    lockState?: FormLockState;
    targetRoute?: string;
}

export interface FormExitOptions {
    warnOnUnsavedChanges: boolean;
    autoReleaseLock: boolean;
    showExitConfirmation: boolean;
    saveBeforeExit: boolean;
    customExitMessage?: string;
}

@Injectable({
    providedIn: 'root'
})
export class NcFormExitHandlerService implements OnDestroy {
    
    private destroy$ = new Subject<void>();
    private currentNcsn: number = 0;
    private hasUnsavedChanges: boolean = false;
    private userData: any = null;
    private exitOptions: FormExitOptions = {
        warnOnUnsavedChanges: true,
        autoReleaseLock: true,
        showExitConfirmation: true,
        saveBeforeExit: false
    };
    private isExitInProgress: boolean = false;
    
    constructor(
        private router: Router,
        private lockManager: NcFormLockManagerService,
        private tipSharedService: TipSharedService,
        private notificationService: NotificationService
    ) {
        this.initializeExitHandlers();
    }
    
    /**
     * Initialize all exit event handlers
     */
    private initializeExitHandlers(): void {
        // Handle browser navigation
        this.router.events
            .pipe(
                filter(event => event instanceof NavigationEnd),
                takeUntil(this.destroy$)
            )
            .subscribe(() => {
                this.handleNavigationExit();
            });
        
        // Handle browser window/tab close
        fromEvent(window, 'beforeunload')
            .pipe(takeUntil(this.destroy$))
            .subscribe((event: BeforeUnloadEvent) => {
                this.handleWindowUnload(event);
            });
        
        // Handle page visibility changes (tab switching, minimizing)
        fromEvent(document, 'visibilitychange')
            .pipe(takeUntil(this.destroy$))
            .subscribe(() => {
                if (document.visibilityState === 'hidden') {
                    this.handleVisibilityChange();
                }
            });
        
        // Handle browser back/forward navigation
        fromEvent(window, 'popstate')
            .pipe(takeUntil(this.destroy$))
            .subscribe(() => {
                this.handlePopStateExit();
            });
    }
    
    /**
     * Configure the form exit handler for a specific NC record
     */
    configureForRecord(ncsn: number, userData: any, options?: Partial<FormExitOptions>): void {
        this.currentNcsn = ncsn;
        this.userData = userData;
        this.exitOptions = { ...this.exitOptions, ...options };
        this.hasUnsavedChanges = false;
        this.isExitInProgress = false;
    }
    
    /**
     * Mark form as having unsaved changes
     */
    markUnsavedChanges(hasChanges: boolean): void {
        this.hasUnsavedChanges = hasChanges;
    }
    
    /**
     * Manually trigger form exit process
     */
    async triggerFormExit(targetRoute?: string): Promise<boolean> {
        const exitEvent: FormExitEvent = {
            type: 'MANUAL',
            hasUnsavedChanges: this.hasUnsavedChanges,
            lockState: await this.getCurrentLockState(),
            targetRoute: targetRoute
        };
        
        return this.processFormExit(exitEvent);
    }
    
    /**
     * Handle navigation away from form
     */
    private async handleNavigationExit(): Promise<void> {
        if (this.isExitInProgress) return;
        
        const exitEvent: FormExitEvent = {
            type: 'NAVIGATION',
            hasUnsavedChanges: this.hasUnsavedChanges,
            lockState: await this.getCurrentLockState(),
            targetRoute: this.router.url
        };
        
        await this.processFormExit(exitEvent);
    }
    
    /**
     * Handle browser window/tab close
     */
    private handleWindowUnload(event: BeforeUnloadEvent): void {
        if (this.shouldPreventExit()) {
            const message = this.exitOptions.customExitMessage || 
                           'You have unsaved changes. Are you sure you want to leave?';
            
            event.preventDefault();
            event.returnValue = message;
            
            // Attempt to release lock before page unloads
            this.emergencyLockRelease();
            
            return message;
        }
        
        // Clean exit - release lock silently
        this.emergencyLockRelease();
    }
    
    /**
     * Handle visibility change (tab switching, minimizing)
     */
    private async handleVisibilityChange(): Promise<void> {
        // Don't release lock on visibility change, but log the event
        console.log('NC Form visibility changed - form is now hidden');
        
        // Optionally pause lock refresh when not visible
        // This would require additional method in lock manager
    }
    
    /**
     * Handle browser back/forward navigation
     */
    private async handlePopStateExit(): Promise<void> {
        const exitEvent: FormExitEvent = {
            type: 'NAVIGATION',
            hasUnsavedChanges: this.hasUnsavedChanges,
            lockState: await this.getCurrentLockState()
        };
        
        await this.processFormExit(exitEvent);
    }
    
    /**
     * Process form exit with appropriate handling
     */
    private async processFormExit(exitEvent: FormExitEvent): Promise<boolean> {
        if (this.isExitInProgress) return false;
        
        this.isExitInProgress = true;
        
        try {
            // Check if we should prevent exit
            if (this.shouldPreventExit()) {
                const shouldProceed = await this.showExitConfirmation(exitEvent);
                
                if (!shouldProceed) {
                    this.isExitInProgress = false;
                    return false;
                }
            }
            
            // Handle save if requested
            if (this.exitOptions.saveBeforeExit && this.hasUnsavedChanges) {
                const saved = await this.attemptSaveBeforeExit();
                
                if (!saved) {
                    this.isExitInProgress = false;
                    return false;
                }
            }
            
            // Release lock if configured
            if (this.exitOptions.autoReleaseLock) {
                await this.releaseLockOnExit();
            }
            
            // Clean up resources
            this.cleanup();
            
            return true;
            
        } catch (error) {
            console.error('Error during form exit:', error);
            this.isExitInProgress = false;
            return false;
        }
    }
    
    /**
     * Determine if exit should be prevented
     */
    private shouldPreventExit(): boolean {
        return this.exitOptions.warnOnUnsavedChanges && 
               this.hasUnsavedChanges && 
               this.currentNcsn > 0;
    }
    
    /**
     * Show exit confirmation dialog
     */
    private async showExitConfirmation(exitEvent: FormExitEvent): Promise<boolean> {
        if (!this.exitOptions.showExitConfirmation) {
            return true;
        }
        
        const message = this.buildExitMessage(exitEvent);
        
        return new Promise((resolve) => {
            this.tipSharedService.messageDialogBoxService.show(
                message,
                'YESNO'
            ).then(response => {
                resolve(response === 'YES');
            });
        });
    }
    
    /**
     * Build appropriate exit message based on context
     */
    private buildExitMessage(exitEvent: FormExitEvent): string {
        if (exitEvent.hasUnsavedChanges && exitEvent.lockState?.isLocked) {
            return 'You have unsaved changes and an active lock on this record. ' +
                   'Leaving now will lose your changes and release the lock. Continue?';
        } else if (exitEvent.hasUnsavedChanges) {
            return 'You have unsaved changes. Leaving now will lose your changes. Continue?';
        } else if (exitEvent.lockState?.isLocked) {
            return 'You have an active lock on this record. Leaving will release the lock. Continue?';
        }
        
        return 'Are you sure you want to leave this form?';
    }
    
    /**
     * Attempt to save before exit
     */
    private async attemptSaveBeforeExit(): Promise<boolean> {
        try {
            // This would need to integrate with the form's save mechanism
            // For now, just show a notification
            this.notificationService.showInfo('Attempting to save before exit...');
            
            // Simulate save operation
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            this.hasUnsavedChanges = false;
            return true;
            
        } catch (error) {
            console.error('Error saving before exit:', error);
            this.notificationService.showError('Failed to save before exit');
            return false;
        }
    }
    
    /**
     * Release lock on form exit
     */
    private async releaseLockOnExit(): Promise<void> {
        if (this.userData && this.currentNcsn > 0) {
            try {
                await this.lockManager.releaseFormLock(this.userData);
                console.log('Lock released on form exit');
            } catch (error) {
                console.error('Error releasing lock on exit:', error);
            }
        }
    }
    
    /**
     * Emergency lock release for synchronous unload events
     */
    private emergencyLockRelease(): void {
        if (this.userData && this.currentNcsn > 0) {
            // Use navigator.sendBeacon for reliable delivery during page unload
            const lockReleaseData = {
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId,
                ncsn: this.currentNcsn,
                moduleCode: 'NC',
                emergency: true
            };
            
            const endpoint = '/api/nc/emergency-unlock';
            
            if (navigator.sendBeacon) {
                navigator.sendBeacon(endpoint, JSON.stringify(lockReleaseData));
            }
        }
    }
    
    /**
     * Get current lock state
     */
    private async getCurrentLockState(): Promise<FormLockState | undefined> {
        return new Promise((resolve) => {
            const subscription = this.lockManager.lockState$.subscribe(state => {
                resolve(state);
                subscription.unsubscribe();
            });
        });
    }
    
    /**
     * Clean up resources and reset state
     */
    private cleanup(): void {
        this.currentNcsn = 0;
        this.hasUnsavedChanges = false;
        this.userData = null;
        this.isExitInProgress = false;
    }
    
    /**
     * Reset the exit handler
     */
    reset(): void {
        this.cleanup();
    }
    
    /**
     * Update exit options
     */
    updateOptions(options: Partial<FormExitOptions>): void {
        this.exitOptions = { ...this.exitOptions, ...options };
    }
    
    /**
     * Check if exit is currently in progress
     */
    isExiting(): boolean {
        return this.isExitInProgress;
    }
    
    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
        this.cleanup();
    }
}