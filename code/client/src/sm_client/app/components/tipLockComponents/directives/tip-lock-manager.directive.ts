import { Directive, Input, OnInit, OnDestroy, ViewContainerRef, ComponentRef, ElementRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { RecordLockWebSocketService, LockConflictInfo } from '../../../services/record-lock-websocket.service';
import { TipLockStatusIndicatorComponent, LockIndicatorConfig } from '../tip-lock-status-indicator/tip-lock-status-indicator.component';
import { TipLockConflictModalComponent } from '../tip-lock-conflict-modal/tip-lock-conflict-modal.component';
import { TipLockWarningDialogComponent, WarningType, WarningDialogConfig } from '../tip-lock-warning-dialog/tip-lock-warning-dialog.component';
import { UserData } from '../../../common/user/user';

/**
 * Main directive that manages record locking for forms.
 * Usage: <div tipLockManager recordId="123" moduleCode="NC" businessUnit="BU01">
 */
@Directive({
  selector: '[tipLockManager]'
})
export class TipLockManagerDirective implements OnInit, OnDestroy {
  @Input('tipLockManager') recordId: string = '';
  @Input() moduleCode: string = '';
  @Input() businessUnit: string = '';
  @Input() userData: UserData | null = null;
  @Input() autoAcquireLock: boolean = true;
  @Input() showLockIndicator: boolean = true;
  @Input() lockIndicatorConfig: Partial<LockIndicatorConfig> = {};

  private lockStatusIndicatorRef: ComponentRef<TipLockStatusIndicatorComponent> | null = null;
  private conflictModalRef: ComponentRef<TipLockConflictModalComponent> | null = null;
  private warningDialogRef: ComponentRef<TipLockWarningDialogComponent> | null = null;

  private lockStatusSubscription: Subscription | null = null;
  private conflictSubscription: Subscription | null = null;
  private isLockAcquired = false;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private elementRef: ElementRef,
    private lockWebSocketService: RecordLockWebSocketService
  ) {}

  ngOnInit(): void {
    if (!this.recordId || !this.moduleCode || !this.businessUnit) {
      console.warn('TipLockManagerDirective: Missing required parameters', {
        recordId: this.recordId,
        moduleCode: this.moduleCode,
        businessUnit: this.businessUnit
      });
      return;
    }

    this.initializeLockManagement();
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  private initializeLockManagement(): void {
    // Set user data if available
    if (this.userData) {
      this.lockWebSocketService.setUserData(this.userData);
    }

    // Subscribe to lock status updates
    this.lockStatusSubscription = this.lockWebSocketService.lockStatus$.subscribe(lockMap => {
      this.handleLockStatusUpdate();
    });

    // Subscribe to conflict notifications
    this.conflictSubscription = this.lockWebSocketService.lockConflicts$.subscribe(conflict => {
      if (this.isConflictRelevant(conflict)) {
        this.handleLockConflict(conflict);
      }
    });

    // Create lock status indicator if enabled
    if (this.showLockIndicator) {
      this.createLockIndicator();
    }

    // Auto-acquire lock if enabled
    if (this.autoAcquireLock) {
      this.acquireLock();
    }

    // Subscribe to record lock status
    this.lockWebSocketService.subscribeToRecord(this.recordId, this.moduleCode, this.businessUnit);
  }

  private createLockIndicator(): void {
    const config: LockIndicatorConfig = {
      recordId: this.recordId,
      moduleCode: this.moduleCode,
      businessUnit: this.businessUnit,
      showDetails: true,
      showTimestamp: true,
      compact: false,
      position: 'top-right',
      ...this.lockIndicatorConfig
    };

    this.lockStatusIndicatorRef = this.viewContainerRef.createComponent(TipLockStatusIndicatorComponent);
    this.lockStatusIndicatorRef.instance.config = config;
    this.lockStatusIndicatorRef.instance.userData = this.userData;
  }

  private handleLockStatusUpdate(): void {
    const isCurrentlyLocked = this.lockWebSocketService.isRecordLocked(
      this.recordId, 
      this.moduleCode, 
      this.businessUnit
    );
    
    const isLockedByCurrentUser = this.lockWebSocketService.isRecordLockedByCurrentUser(
      this.recordId, 
      this.moduleCode, 
      this.businessUnit
    );

    // Update internal state
    this.isLockAcquired = isLockedByCurrentUser;

    // Enable/disable form based on lock status
    this.updateFormState(isCurrentlyLocked, isLockedByCurrentUser);

    // Show warnings if needed
    if (isCurrentlyLocked && !isLockedByCurrentUser) {
      this.showConcurrentEditingWarning();
    }
  }

  private updateFormState(isLocked: boolean, isLockedByCurrentUser: boolean): void {
    const formElement = this.elementRef.nativeElement;
    
    if (isLocked && !isLockedByCurrentUser) {
      // Record is locked by another user - make form read-only
      this.setFormReadOnly(formElement, true);
      formElement.classList.add('tip-lock-readonly');
    } else {
      // Record is not locked or locked by current user - enable form
      this.setFormReadOnly(formElement, false);
      formElement.classList.remove('tip-lock-readonly');
    }
  }

  private setFormReadOnly(element: HTMLElement, readonly: boolean): void {
    const inputs = element.querySelectorAll('input, textarea, select, button');
    inputs.forEach(input => {
      if (readonly) {
        input.setAttribute('disabled', 'disabled');
        input.setAttribute('data-tip-lock-disabled', 'true');
      } else {
        // Only re-enable if we disabled it
        if (input.getAttribute('data-tip-lock-disabled') === 'true') {
          input.removeAttribute('disabled');
          input.removeAttribute('data-tip-lock-disabled');
        }
      }
    });
  }

  private isConflictRelevant(conflict: LockConflictInfo): boolean {
    return conflict.recordId === this.recordId && 
           conflict.moduleCode === this.moduleCode;
  }

  private handleLockConflict(conflict: LockConflictInfo): void {
    this.showConflictModal(conflict);
  }

  private showConflictModal(conflict: LockConflictInfo): void {
    if (this.conflictModalRef) {
      this.conflictModalRef.destroy();
    }

    this.conflictModalRef = this.viewContainerRef.createComponent(TipLockConflictModalComponent);
    this.conflictModalRef.instance.isVisible = true;
    this.conflictModalRef.instance.conflictInfo = conflict;
    this.conflictModalRef.instance.allowOverride = this.canOverrideLock();
    this.conflictModalRef.instance.allowReadOnly = true;

    this.conflictModalRef.instance.onResolution.subscribe(resolution => {
      this.handleConflictResolution(resolution.resolution, conflict);
    });

    this.conflictModalRef.instance.onClose.subscribe(() => {
      if (this.conflictModalRef) {
        this.conflictModalRef.destroy();
        this.conflictModalRef = null;
      }
    });
  }

  private showConcurrentEditingWarning(): void {
    if (this.warningDialogRef) {
      return; // Already showing a warning
    }

    const config: WarningDialogConfig = {
      type: 'concurrent_editing' as WarningType,
      allowProceed: true,
      allowCancel: true,
      showDontShowAgain: true,
      autoCloseDelay: 10
    };

    this.warningDialogRef = this.viewContainerRef.createComponent(TipLockWarningDialogComponent);
    this.warningDialogRef.instance.isVisible = true;
    this.warningDialogRef.instance.config = config;

    this.warningDialogRef.instance.onResult.subscribe(result => {
      this.handleWarningResult(result.action);
    });

    this.warningDialogRef.instance.onClose.subscribe(() => {
      if (this.warningDialogRef) {
        this.warningDialogRef.destroy();
        this.warningDialogRef = null;
      }
    });
  }

  private handleConflictResolution(resolution: string, conflict: LockConflictInfo): void {
    switch (resolution) {
      case 'refresh':
        this.refreshRecord();
        break;
      case 'override':
        this.forceLockAcquisition();
        break;
      case 'readonly':
        this.setReadOnlyMode();
        break;
      case 'cancel':
        // User chose to cancel - no action needed
        break;
    }
  }

  private handleWarningResult(action: string): void {
    switch (action) {
      case 'refresh':
        this.refreshRecord();
        break;
      case 'proceed':
        // User chose to proceed with concurrent editing - allow it
        break;
      case 'cancel':
        // User chose to cancel - no action needed
        break;
    }
  }

  private canOverrideLock(): boolean {
    // This would check user permissions
    // For now, assume admins can override
    return this.userData?.isAdmin || false;
  }

  private refreshRecord(): void {
    // Emit event to parent component to refresh data
    const event = new CustomEvent('tipLockRefreshRequested', {
      detail: {
        recordId: this.recordId,
        moduleCode: this.moduleCode,
        businessUnit: this.businessUnit
      }
    });
    this.elementRef.nativeElement.dispatchEvent(event);
  }

  private forceLockAcquisition(): void {
    this.lockWebSocketService.acquireLock(this.recordId, this.moduleCode, this.businessUnit);
  }

  private setReadOnlyMode(): void {
    const formElement = this.elementRef.nativeElement;
    this.setFormReadOnly(formElement, true);
    formElement.classList.add('tip-lock-readonly');
  }

  // Public API methods
  public acquireLock(): void {
    if (!this.isLockAcquired) {
      this.lockWebSocketService.acquireLock(this.recordId, this.moduleCode, this.businessUnit);
    }
  }

  public releaseLock(): void {
    if (this.isLockAcquired) {
      this.lockWebSocketService.releaseLock(this.recordId, this.moduleCode, this.businessUnit);
    }
  }

  public refreshLock(): void {
    if (this.isLockAcquired) {
      this.lockWebSocketService.refreshLock(this.recordId, this.moduleCode, this.businessUnit);
    }
  }

  public isLocked(): boolean {
    return this.lockWebSocketService.isRecordLocked(this.recordId, this.moduleCode, this.businessUnit);
  }

  public isLockedByCurrentUser(): boolean {
    return this.isLockAcquired;
  }

  private cleanup(): void {
    // Release lock if we acquired it
    if (this.isLockAcquired) {
      this.releaseLock();
    }

    // Unsubscribe from record
    this.lockWebSocketService.unsubscribeFromRecord(this.recordId, this.moduleCode, this.businessUnit);

    // Clean up subscriptions
    if (this.lockStatusSubscription) {
      this.lockStatusSubscription.unsubscribe();
    }
    if (this.conflictSubscription) {
      this.conflictSubscription.unsubscribe();
    }

    // Destroy component references
    if (this.lockStatusIndicatorRef) {
      this.lockStatusIndicatorRef.destroy();
    }
    if (this.conflictModalRef) {
      this.conflictModalRef.destroy();
    }
    if (this.warningDialogRef) {
      this.warningDialogRef.destroy();
    }
  }
}