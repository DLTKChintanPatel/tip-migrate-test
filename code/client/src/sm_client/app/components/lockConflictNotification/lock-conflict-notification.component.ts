import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { RecordLockStateService, LockConflict, RecordIdentifier } from '../../services/record-lock-state.service';

@Component({
  selector: 'tip-lock-conflict-notification',
  template: `
    <div class="lock-conflict-notifications">
      <div 
        *ngFor="let conflict of conflicts; trackBy: trackByConflict" 
        class="alert alert-dismissible fade show"
        [ngClass]="getAlertClass(conflict.conflictType)"
        role="alert"
      >
        <div class="conflict-header">
          <i [class]="getConflictIcon(conflict.conflictType)"></i>
          <strong>{{ getConflictTitle(conflict.conflictType) }}</strong>
        </div>
        
        <div class="conflict-message">
          {{ conflict.message }}
        </div>
        
        <div class="conflict-details" *ngIf="conflict.lockInfo">
          <small class="text-muted">
            Record ID: {{ getRecordDisplayId(conflict.recordId) }}
            <span *ngIf="conflict.lockInfo.dateLocked">
              | Locked: {{ conflict.lockInfo.dateLocked | date:'short' }}
            </span>
          </small>
        </div>
        
        <div class="conflict-actions">
          <button 
            type="button" 
            class="btn btn-sm btn-outline-primary mr-2"
            (click)="refreshRecord(conflict)"
            [disabled]="refreshingRecords.has(getConflictKey(conflict))"
          >
            <i class="fa fa-refresh" [class.fa-spin]="refreshingRecords.has(getConflictKey(conflict))"></i>
            Refresh
          </button>
          
          <button 
            type="button" 
            class="btn btn-sm btn-outline-secondary mr-2"
            (click)="tryAcquireLock(conflict)"
            *ngIf="conflict.conflictType === 'lock_conflict'"
            [disabled]="acquiringLocks.has(getConflictKey(conflict))"
          >
            <i class="fa fa-lock" [class.fa-spin]="acquiringLocks.has(getConflictKey(conflict))"></i>
            Try Lock
          </button>
          
          <button 
            type="button" 
            class="btn btn-sm btn-outline-warning mr-2"
            (click)="forceRefresh(conflict)"
            *ngIf="conflict.conflictType === 'stale_data'"
          >
            <i class="fa fa-exclamation-triangle"></i>
            Force Refresh Data
          </button>
          
          <button 
            type="button" 
            class="btn-close" 
            aria-label="Close"
            (click)="dismissConflict(conflict)"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      </div>
      
      <!-- Global actions when multiple conflicts exist -->
      <div class="global-actions" *ngIf="conflicts.length > 1">
        <button 
          type="button" 
          class="btn btn-sm btn-outline-danger"
          (click)="dismissAllConflicts()"
        >
          <i class="fa fa-times-circle"></i>
          Dismiss All ({{ conflicts.length }})
        </button>
      </div>
    </div>
  `,
  styles: [`
    .lock-conflict-notifications {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1050;
      max-width: 400px;
      width: 100%;
    }
    
    .alert {
      margin-bottom: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      border-left: 4px solid;
    }
    
    .alert-warning {
      border-left-color: #ffc107;
    }
    
    .alert-danger {
      border-left-color: #dc3545;
    }
    
    .alert-info {
      border-left-color: #17a2b8;
    }
    
    .conflict-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    
    .conflict-header i {
      font-size: 16px;
    }
    
    .conflict-message {
      margin-bottom: 8px;
      font-size: 14px;
      line-height: 1.4;
    }
    
    .conflict-details {
      margin-bottom: 12px;
      padding-top: 8px;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }
    
    .conflict-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .conflict-actions .btn {
      font-size: 12px;
      padding: 4px 8px;
    }
    
    .btn-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      opacity: 0.6;
      margin-left: auto;
    }
    
    .btn-close:hover {
      opacity: 1;
    }
    
    .global-actions {
      margin-top: 10px;
      text-align: center;
    }
    
    .mr-2 {
      margin-right: 0.5rem;
    }
    
    @media (max-width: 768px) {
      .lock-conflict-notifications {
        left: 10px;
        right: 10px;
        max-width: none;
      }
    }
    
    /* Animation for new conflicts */
    .alert.fade.show {
      animation: slideInRight 0.3s ease-out;
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    /* Pulse animation for urgent conflicts */
    .alert-danger.pulse {
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }
  `]
})
export class LockConflictNotificationComponent implements OnInit, OnDestroy {
  conflicts: LockConflict[] = [];
  refreshingRecords = new Set<string>();
  acquiringLocks = new Set<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private lockStateService: RecordLockStateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.lockStateService.getLockConflicts()
      .pipe(takeUntil(this.destroy$))
      .subscribe(conflicts => {
        this.conflicts = conflicts;
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByConflict(index: number, conflict: LockConflict): string {
    return this.getConflictKey(conflict);
  }

  getConflictKey(conflict: LockConflict): string {
    return `${conflict.recordId.moduleName}_${conflict.recordId.recordId}_${conflict.conflictType}`;
  }

  getAlertClass(conflictType: string): string {
    switch (conflictType) {
      case 'lock_conflict':
        return 'alert-warning';
      case 'save_conflict':
        return 'alert-danger pulse';
      case 'stale_data':
        return 'alert-info';
      default:
        return 'alert-warning';
    }
  }

  getConflictIcon(conflictType: string): string {
    switch (conflictType) {
      case 'lock_conflict':
        return 'fa fa-lock text-warning';
      case 'save_conflict':
        return 'fa fa-exclamation-triangle text-danger';
      case 'stale_data':
        return 'fa fa-refresh text-info';
      default:
        return 'fa fa-exclamation-circle';
    }
  }

  getConflictTitle(conflictType: string): string {
    switch (conflictType) {
      case 'lock_conflict':
        return 'Record Locked';
      case 'save_conflict':
        return 'Save Conflict';
      case 'stale_data':
        return 'Data Updated';
      default:
        return 'Lock Issue';
    }
  }

  getRecordDisplayId(recordId: RecordIdentifier): string {
    return `${recordId.moduleName} #${recordId.recordId}`;
  }

  async refreshRecord(conflict: LockConflict): Promise<void> {
    const key = this.getConflictKey(conflict);
    this.refreshingRecords.add(key);
    
    try {
      await this.lockStateService.refreshLockStatus(conflict.recordId);
      
      // Auto-dismiss if the conflict is resolved
      setTimeout(() => {
        const currentConflicts = this.lockStateService.getLockConflicts();
        // Check if this specific conflict still exists
        // If not, it means it was resolved
      }, 1000);
      
    } catch (error) {
      console.error('Error refreshing record:', error);
    } finally {
      this.refreshingRecords.delete(key);
      this.cdr.detectChanges();
    }
  }

  async tryAcquireLock(conflict: LockConflict): Promise<void> {
    const key = this.getConflictKey(conflict);
    this.acquiringLocks.add(key);
    
    try {
      const acquired = await this.lockStateService.acquireLock(conflict.recordId);
      
      if (acquired) {
        // Lock acquired, dismiss the conflict
        this.dismissConflict(conflict);
        this.showSuccessMessage('Lock acquired successfully!');
      } else {
        // Still locked, refresh to get updated info
        await this.lockStateService.refreshLockStatus(conflict.recordId);
        this.showErrorMessage('Unable to acquire lock. Record is still locked by another user.');
      }
    } catch (error) {
      console.error('Error trying to acquire lock:', error);
      this.showErrorMessage('Error occurred while trying to acquire lock.');
    } finally {
      this.acquiringLocks.delete(key);
      this.cdr.detectChanges();
    }
  }

  forceRefresh(conflict: LockConflict): void {
    // Emit an event that parent components can listen to
    // This should trigger a full data refresh in the parent component
    this.emitForceRefreshEvent(conflict);
    this.dismissConflict(conflict);
  }

  dismissConflict(conflict: LockConflict): void {
    this.lockStateService.clearLockConflict(conflict);
  }

  dismissAllConflicts(): void {
    this.lockStateService.clearAllLockConflicts();
  }

  private emitForceRefreshEvent(conflict: LockConflict): void {
    // Create a custom event for force refresh
    const event = new CustomEvent('tip-force-refresh-record', {
      detail: {
        recordId: conflict.recordId,
        conflictType: conflict.conflictType
      },
      bubbles: true
    });
    
    document.dispatchEvent(event);
  }

  private showSuccessMessage(message: string): void {
    // You can integrate with your existing notification system here
    console.log('Success:', message);
    // Example: this.toastr.success(message);
  }

  private showErrorMessage(message: string): void {
    // You can integrate with your existing notification system here
    console.error('Error:', message);
    // Example: this.toastr.error(message);
  }
}