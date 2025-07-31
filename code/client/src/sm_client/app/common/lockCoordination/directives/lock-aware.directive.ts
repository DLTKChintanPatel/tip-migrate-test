import { Directive, Input, Output, EventEmitter, OnInit, OnDestroy, ElementRef, Renderer2 } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil, distinctUntilChanged } from 'rxjs/operators';
import { LockStateService } from '../services/lock-state.service';
import { LockStatus } from '../models/lock-state.model';

@Directive({
  selector: '[appLockAware]'
})
export class LockAwareDirective implements OnInit, OnDestroy {
  @Input() recordId: string;
  @Input() recordType: string;
  @Input() autoLock = true;
  @Input() disableOnLocked = true;
  @Input() showLockStatus = true;
  
  @Output() lockAcquired = new EventEmitter<void>();
  @Output() lockReleased = new EventEmitter<void>();
  @Output() lockConflict = new EventEmitter<any>();

  private destroy$ = new Subject<void>();
  private originalDisabled: boolean;
  private lockStatusElement: HTMLElement | null = null;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private lockStateService: LockStateService
  ) {}

  ngOnInit(): void {
    if (!this.recordId || !this.recordType) {
      console.warn('LockAwareDirective: recordId and recordType are required');
      return;
    }

    // Store original disabled state
    this.originalDisabled = this.elementRef.nativeElement.disabled;

    // Auto-acquire lock if enabled
    if (this.autoLock) {
      this.acquireLock();
    }

    // Subscribe to lock state changes
    this.lockStateService.getLockState(this.recordId, this.recordType)
      .pipe(
        takeUntil(this.destroy$),
        distinctUntilChanged((prev, curr) => 
          prev?.lockStatus === curr?.lockStatus && 
          prev?.lockHolder === curr?.lockHolder
        )
      )
      .subscribe(lockState => {
        this.handleLockStateChange(lockState);
      });

    // Add lock status indicator if enabled
    if (this.showLockStatus) {
      this.addLockStatusIndicator();
    }
  }

  ngOnDestroy(): void {
    // Release lock on destroy if we have it
    if (this.autoLock) {
      this.releaseLock();
    }

    this.destroy$.next();
    this.destroy$.complete();

    // Remove lock status indicator
    if (this.lockStatusElement) {
      this.renderer.removeChild(
        this.elementRef.nativeElement.parentNode,
        this.lockStatusElement
      );
    }
  }

  private async acquireLock(): Promise<void> {
    try {
      const response = await this.lockStateService.acquireLock(this.recordId, this.recordType);
      if (response.success) {
        this.lockAcquired.emit();
      } else if (response.conflictData) {
        this.lockConflict.emit(response.conflictData);
      }
    } catch (error) {
      console.error('Failed to acquire lock:', error);
    }
  }

  private async releaseLock(): Promise<void> {
    try {
      await this.lockStateService.releaseLock(this.recordId, this.recordType);
      this.lockReleased.emit();
    } catch (error) {
      console.error('Failed to release lock:', error);
    }
  }

  private handleLockStateChange(lockState: any): void {
    if (!lockState) {
      // No lock state - element should be enabled
      this.setElementState(false, 'available');
      return;
    }

    const isCurrentUserLock = this.lockStateService.isRecordLockedByCurrentUser(this.recordId, this.recordType);
    
    isCurrentUserLock.pipe(takeUntil(this.destroy$)).subscribe(isCurrentUser => {
      switch (lockState.lockStatus) {
        case LockStatus.AVAILABLE:
          this.setElementState(false, 'available');
          break;
          
        case LockStatus.LOCKED:
          if (isCurrentUser) {
            this.setElementState(false, 'locked-by-user');
          } else {
            this.setElementState(this.disableOnLocked, 'locked-by-other');
          }
          break;
          
        case LockStatus.PENDING:
          this.setElementState(true, 'pending');
          break;
          
        case LockStatus.CONFLICT:
          this.setElementState(true, 'conflict');
          break;
          
        case LockStatus.EXPIRED:
          this.setElementState(false, 'expired');
          break;
          
        default:
          this.setElementState(false, 'unknown');
      }
    });

    this.updateLockStatusIndicator(lockState);
  }

  private setElementState(disabled: boolean, lockState: string): void {
    const element = this.elementRef.nativeElement;
    
    // Set disabled state
    if (disabled || this.originalDisabled) {
      this.renderer.setAttribute(element, 'disabled', 'true');
    } else {
      this.renderer.removeAttribute(element, 'disabled');
    }

    // Remove existing lock classes
    const lockClasses = ['lock-available', 'lock-locked-by-user', 'lock-locked-by-other', 
                        'lock-pending', 'lock-conflict', 'lock-expired', 'lock-unknown'];
    lockClasses.forEach(cls => {
      this.renderer.removeClass(element, cls);
    });

    // Add current lock state class
    this.renderer.addClass(element, `lock-${lockState}`);

    // Set title attribute for accessibility
    this.setElementTitle(lockState);
  }

  private setElementTitle(lockState: string): void {
    let title = '';
    
    switch (lockState) {
      case 'available':
        title = 'Record is available for editing';
        break;
      case 'locked-by-user':
        title = 'Record is locked by you';
        break;
      case 'locked-by-other':
        title = 'Record is locked by another user';
        break;
      case 'pending':
        title = 'Acquiring lock...';
        break;
      case 'conflict':
        title = 'Lock conflict detected';
        break;
      case 'expired':
        title = 'Lock has expired';
        break;
      default:
        title = 'Lock status unknown';
    }

    this.renderer.setAttribute(this.elementRef.nativeElement, 'title', title);
  }

  private addLockStatusIndicator(): void {
    const parent = this.elementRef.nativeElement.parentNode;
    if (!parent) return;

    // Create lock status indicator element
    this.lockStatusElement = this.renderer.createElement('span');
    this.renderer.addClass(this.lockStatusElement, 'lock-status-indicator');
    this.renderer.setStyle(this.lockStatusElement, 'margin-left', '0.5rem');
    this.renderer.setStyle(this.lockStatusElement, 'font-size', '0.875rem');
    
    // Insert after the target element
    this.renderer.insertBefore(
      parent,
      this.lockStatusElement,
      this.elementRef.nativeElement.nextSibling
    );
  }

  private updateLockStatusIndicator(lockState: any): void {
    if (!this.lockStatusElement) return;

    // Clear existing content
    this.lockStatusElement.innerHTML = '';

    // Create icon element
    const icon = this.renderer.createElement('i');
    this.renderer.addClass(icon, 'fa');
    
    let iconClass = 'fa-question';
    let textColor = 'text-muted';
    let tooltip = 'Unknown lock status';

    if (lockState) {
      switch (lockState.lockStatus) {
        case LockStatus.AVAILABLE:
          iconClass = 'fa-unlock';
          textColor = 'text-success';
          tooltip = 'Available for editing';
          break;
        case LockStatus.LOCKED:
          iconClass = 'fa-lock';
          textColor = 'text-danger';
          tooltip = `Locked by ${lockState.lockHolder}`;
          break;
        case LockStatus.PENDING:
          iconClass = 'fa-spinner fa-spin';
          textColor = 'text-warning';
          tooltip = 'Acquiring lock...';
          break;
        case LockStatus.CONFLICT:
          iconClass = 'fa-exclamation-triangle';
          textColor = 'text-danger';
          tooltip = 'Lock conflict detected';
          break;
        case LockStatus.EXPIRED:
          iconClass = 'fa-clock-o';
          textColor = 'text-muted';
          tooltip = 'Lock expired';
          break;
      }
    }

    this.renderer.addClass(icon, iconClass);
    this.renderer.addClass(icon, textColor);
    this.renderer.setAttribute(icon, 'title', tooltip);
    
    this.renderer.appendChild(this.lockStatusElement, icon);
  }

  // Public methods for manual lock management
  public async manualAcquireLock(): Promise<boolean> {
    try {
      const response = await this.lockStateService.acquireLock(this.recordId, this.recordType);
      return response.success;
    } catch (error) {
      console.error('Manual lock acquisition failed:', error);
      return false;
    }
  }

  public async manualReleaseLock(): Promise<boolean> {
    try {
      await this.lockStateService.releaseLock(this.recordId, this.recordType);
      return true;
    } catch (error) {
      console.error('Manual lock release failed:', error);
      return false;
    }
  }

  public async extendLock(): Promise<boolean> {
    try {
      const response = await this.lockStateService.extendLock(this.recordId, this.recordType);
      return response.success;
    } catch (error) {
      console.error('Lock extension failed:', error);
      return false;
    }
  }
}