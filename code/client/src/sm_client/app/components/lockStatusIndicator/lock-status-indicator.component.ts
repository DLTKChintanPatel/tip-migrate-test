import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { RecordLockStateService, LockState, RecordIdentifier } from '../../services/record-lock-state.service';

@Component({
  selector: 'tip-lock-status-indicator',
  template: `
    <div class="lock-status-container" [ngClass]="getLockStatusClass()">
      <div class="lock-icon-wrapper" [title]="getLockTooltip()">
        <i [class]="getLockIconClass()"></i>
        <span class="lock-status-text" *ngIf="showText">{{ getLockStatusText() }}</span>
      </div>
      
      <!-- Lock details for current user -->
      <div class="lock-details" *ngIf="lockState?.isLocked && lockState?.lockOwner === currentUser">
        <small class="text-muted">
          <i class="fa fa-clock-o"></i> Locked since {{ lockState?.lockTime | date:'short' }}
        </small>
      </div>
      
      <!-- Conflict indicator -->
      <div class="conflict-indicator" *ngIf="lockState?.conflictDetected">
        <div class="alert alert-warning alert-sm" role="alert">
          <i class="fa fa-exclamation-triangle"></i>
          <strong>Lock Conflict:</strong>
          <span *ngIf="lockState?.lockInfo?.lockedByName">
            Record is locked by {{ lockState.lockInfo.lockedByName }} ({{ lockState.lockInfo.lockedBy }})
          </span>
          <span *ngIf="!lockState?.lockInfo?.lockedByName && lockState?.lockInfo?.lockedBy">
            Record is locked by {{ lockState.lockInfo.lockedBy }}
          </span>
          <span *ngIf="lockState?.lockInfo?.dateLocked">
            since {{ lockState.lockInfo.dateLocked | date:'short' }}
          </span>
          <button type="button" class="btn btn-xs btn-primary ml-2" (click)="refreshLockStatus()">
            <i class="fa fa-refresh"></i> Refresh
          </button>
        </div>
      </div>
      
      <!-- Auto-refresh indicator -->
      <div class="auto-refresh-indicator" *ngIf="showAutoRefresh && lockState?.isLocked && lockState?.lockOwner === currentUser">
        <small class="text-success">
          <i class="fa fa-check-circle"></i> Auto-refreshing lock
        </small>
      </div>
    </div>
  `,
  styles: [`
    .lock-status-container {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    
    .lock-icon-wrapper {
      display: flex;
      align-items: center;
      gap: 5px;
      cursor: help;
    }
    
    .lock-status-text {
      font-size: 12px;
      font-weight: 500;
    }
    
    .lock-status-unlocked {
      color: #28a745; /* Green */
    }
    
    .lock-status-locked-self {
      color: #007bff; /* Blue */
    }
    
    .lock-status-locked-other {
      color: #dc3545; /* Red */
    }
    
    .lock-status-conflict {
      color: #ffc107; /* Yellow/Warning */
    }
    
    .conflict-indicator .alert-sm {
      padding: 5px 10px;
      margin: 0;
      font-size: 12px;
    }
    
    .lock-details small {
      font-size: 11px;
    }
    
    .auto-refresh-indicator small {
      font-size: 11px;
    }
    
    .lock-icon-wrapper i {
      font-size: 14px;
    }
    
    .conflict-indicator {
      max-width: 300px;
    }
    
    .btn-xs {
      padding: 1px 5px;
      font-size: 10px;
      line-height: 1.5;
      border-radius: 3px;
    }
    
    .ml-2 {
      margin-left: 0.5rem;
    }
  `]
})
export class LockStatusIndicatorComponent implements OnInit, OnDestroy {
  @Input() recordId!: RecordIdentifier;
  @Input() showText: boolean = true;
  @Input() showAutoRefresh: boolean = false;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  
  lockState: LockState | null = null;
  currentUser: string = '';
  private destroy$ = new Subject<void>();

  constructor(
    private lockStateService: RecordLockStateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    if (!this.recordId) {
      console.error('LockStatusIndicatorComponent: recordId is required');
      return;
    }

    this.currentUser = this.getCurrentUser();
    
    // Subscribe to lock state changes
    this.lockStateService.initializeLockState(this.recordId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.lockState = state;
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getLockStatusClass(): string {
    if (!this.lockState) return 'lock-status-unknown';
    
    if (this.lockState.conflictDetected) {
      return 'lock-status-conflict';
    }
    
    if (!this.lockState.isLocked) {
      return 'lock-status-unlocked';
    }
    
    if (this.lockState.lockOwner === this.currentUser) {
      return 'lock-status-locked-self';
    }
    
    return 'lock-status-locked-other';
  }

  getLockIconClass(): string {
    const baseClass = 'fa';
    const sizeClass = this.getSizeClass();
    
    if (!this.lockState) return `${baseClass} fa-question-circle ${sizeClass}`;
    
    if (this.lockState.conflictDetected) {
      return `${baseClass} fa-exclamation-triangle ${sizeClass}`;
    }
    
    if (!this.lockState.isLocked) {
      return `${baseClass} fa-unlock ${sizeClass}`;
    }
    
    if (this.lockState.lockOwner === this.currentUser) {
      return `${baseClass} fa-lock ${sizeClass}`;
    }
    
    return `${baseClass} fa-lock ${sizeClass}`;
  }

  getLockStatusText(): string {
    if (!this.lockState) return 'Unknown';
    
    if (this.lockState.conflictDetected) {
      return 'Conflict';
    }
    
    if (!this.lockState.isLocked) {
      return 'Unlocked';
    }
    
    if (this.lockState.lockOwner === this.currentUser) {
      return 'Locked by You';
    }
    
    return 'Locked by Other';
  }

  getLockTooltip(): string {
    if (!this.lockState) return 'Lock status unknown';
    
    if (this.lockState.conflictDetected) {
      const lockInfo = this.lockState.lockInfo;
      if (lockInfo) {
        const lockedBy = lockInfo.lockedByName || lockInfo.lockedBy;
        const dateLocked = lockInfo.dateLocked ? new Date(lockInfo.dateLocked).toLocaleString() : '';
        return `Lock conflict detected. Record is locked by ${lockedBy}${dateLocked ? ' since ' + dateLocked : ''}`;
      }
      return 'Lock conflict detected';
    }
    
    if (!this.lockState.isLocked) {
      return 'Record is not locked and available for editing';
    }
    
    if (this.lockState.lockOwner === this.currentUser) {
      const lockTime = this.lockState.lockTime ? this.lockState.lockTime.toLocaleString() : '';
      return `You have locked this record${lockTime ? ' since ' + lockTime : ''}`;
    }
    
    const lockInfo = this.lockState.lockInfo;
    if (lockInfo) {
      const lockedBy = lockInfo.lockedByName || lockInfo.lockedBy;
      const dateLocked = lockInfo.dateLocked ? new Date(lockInfo.dateLocked).toLocaleString() : '';
      return `Record is locked by ${lockedBy}${dateLocked ? ' since ' + dateLocked : ''}`;
    }
    
    return 'Record is locked by another user';
  }

  refreshLockStatus(): void {
    this.lockStateService.refreshLockStatus(this.recordId);
  }

  private getSizeClass(): string {
    switch (this.size) {
      case 'small': return 'fa-sm';
      case 'large': return 'fa-lg';
      default: return '';
    }
  }

  private getCurrentUser(): string {
    // This should match the implementation in RecordLockStateService
    // You might want to inject AngularDataService here as well
    try {
      return (window as any).tipUser?.loginId || 'unknown';
    } catch {
      return 'unknown';
    }
  }
}