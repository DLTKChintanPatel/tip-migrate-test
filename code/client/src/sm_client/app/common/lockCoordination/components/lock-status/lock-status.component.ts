import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { LockStateService } from '../../services/lock-state.service';
import { LockState, LockStatus, ConnectionStatus, SyncStatus } from '../../models/lock-state.model';

@Component({
  selector: 'app-lock-status',
  templateUrl: './lock-status.component.html',
  styleUrls: ['./lock-status.component.scss']
})
export class LockStatusComponent implements OnInit, OnDestroy {
  @Input() recordId: string;
  @Input() recordType: string;
  @Input() showDetails = false;
  @Input() inline = false;

  lockState$: Observable<LockState | null>;
  connectionStatus$: Observable<ConnectionStatus>;
  syncStatus$: Observable<SyncStatus>;
  isLocked$: Observable<boolean>;
  isLockedByCurrentUser$: Observable<boolean>;

  private destroy$ = new Subject<void>();

  // Expose enums to template
  readonly LockStatus = LockStatus;
  readonly ConnectionStatus = ConnectionStatus;
  readonly SyncStatus = SyncStatus;

  constructor(private lockStateService: LockStateService) {}

  ngOnInit(): void {
    if (this.recordId && this.recordType) {
      this.initializeLockObservables();
    } else {
      this.initializeGlobalStatusObservables();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeLockObservables(): void {
    this.lockState$ = this.lockStateService.getLockState(this.recordId, this.recordType)
      .pipe(takeUntil(this.destroy$));

    this.isLocked$ = this.lockStateService.isRecordLocked(this.recordId, this.recordType)
      .pipe(takeUntil(this.destroy$));

    this.isLockedByCurrentUser$ = this.lockStateService.isRecordLockedByCurrentUser(this.recordId, this.recordType)
      .pipe(takeUntil(this.destroy$));

    this.initializeGlobalStatusObservables();
  }

  private initializeGlobalStatusObservables(): void {
    this.connectionStatus$ = this.lockStateService.getGlobalState()
      .pipe(
        map(state => state.connectionStatus),
        takeUntil(this.destroy$)
      );

    this.syncStatus$ = this.lockStateService.getGlobalState()
      .pipe(
        map(state => state.syncStatus),
        takeUntil(this.destroy$)
      );
  }

  getLockStatusIcon(status: LockStatus): string {
    switch (status) {
      case LockStatus.LOCKED:
        return 'fa-lock text-danger';
      case LockStatus.AVAILABLE:
        return 'fa-unlock text-success';
      case LockStatus.PENDING:
        return 'fa-spinner fa-spin text-warning';
      case LockStatus.CONFLICT:
        return 'fa-exclamation-triangle text-danger';
      case LockStatus.EXPIRED:
        return 'fa-clock-o text-muted';
      default:
        return 'fa-question text-muted';
    }
  }

  getLockStatusText(status: LockStatus): string {
    switch (status) {
      case LockStatus.LOCKED:
        return 'Locked';
      case LockStatus.AVAILABLE:
        return 'Available';
      case LockStatus.PENDING:
        return 'Acquiring...';
      case LockStatus.CONFLICT:
        return 'Conflict';
      case LockStatus.EXPIRED:
        return 'Expired';
      default:
        return 'Unknown';
    }
  }

  getConnectionStatusIcon(status: ConnectionStatus): string {
    switch (status) {
      case ConnectionStatus.CONNECTED:
        return 'fa-wifi text-success';
      case ConnectionStatus.DISCONNECTED:
        return 'fa-wifi text-muted';
      case ConnectionStatus.RECONNECTING:
        return 'fa-refresh fa-spin text-warning';
      case ConnectionStatus.ERROR:
        return 'fa-exclamation-circle text-danger';
      default:
        return 'fa-question text-muted';
    }
  }

  getConnectionStatusText(status: ConnectionStatus): string {
    switch (status) {
      case ConnectionStatus.CONNECTED:
        return 'Connected';
      case ConnectionStatus.DISCONNECTED:
        return 'Disconnected';
      case ConnectionStatus.RECONNECTING:
        return 'Reconnecting...';
      case ConnectionStatus.ERROR:
        return 'Connection Error';
      default:
        return 'Unknown';
    }
  }

  getSyncStatusIcon(status: SyncStatus): string {
    switch (status) {
      case SyncStatus.SYNCED:
        return 'fa-check-circle text-success';
      case SyncStatus.SYNCING:
        return 'fa-refresh fa-spin text-primary';
      case SyncStatus.OUT_OF_SYNC:
        return 'fa-exclamation-triangle text-warning';
      case SyncStatus.SYNC_ERROR:
        return 'fa-times-circle text-danger';
      default:
        return 'fa-question text-muted';
    }
  }

  getSyncStatusText(status: SyncStatus): string {
    switch (status) {
      case SyncStatus.SYNCED:
        return 'Synchronized';
      case SyncStatus.SYNCING:
        return 'Synchronizing...';
      case SyncStatus.OUT_OF_SYNC:
        return 'Out of Sync';
      case SyncStatus.SYNC_ERROR:
        return 'Sync Error';
      default:
        return 'Unknown';
    }
  }

  formatTimestamp(timestamp: number): string {
    if (!timestamp) return 'N/A';
    
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    
    if (diffMs < 60000) { // Less than 1 minute
      return 'Just now';
    } else if (diffMs < 3600000) { // Less than 1 hour
      const minutes = Math.floor(diffMs / 60000);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffMs < 86400000) { // Less than 1 day
      const hours = Math.floor(diffMs / 3600000);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    }
  }

  getLockDuration(lockState: LockState): string {
    if (!lockState || !lockState.lockTimestamp) return 'N/A';
    
    const durationMs = Date.now() - lockState.lockTimestamp;
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
  }

  isLockExpiringSoon(lockState: LockState): boolean {
    if (!lockState || lockState.lockStatus !== LockStatus.LOCKED) return false;
    
    const lockAge = Date.now() - lockState.lockTimestamp;
    const lockTimeout = 300000; // 5 minutes
    const warningThreshold = lockTimeout * 0.8; // 80% of timeout
    
    return lockAge > warningThreshold;
  }

  async extendLock(): Promise<void> {
    if (!this.recordId || !this.recordType) return;
    
    try {
      await this.lockStateService.extendLock(this.recordId, this.recordType);
    } catch (error) {
      console.error('Failed to extend lock:', error);
    }
  }

  async releaseLock(): Promise<void> {
    if (!this.recordId || !this.recordType) return;
    
    try {
      await this.lockStateService.releaseLock(this.recordId, this.recordType);
    } catch (error) {
      console.error('Failed to release lock:', error);
    }
  }

  getStatusBadgeClass(status: LockStatus): string {
    switch (status) {
      case LockStatus.LOCKED:
        return 'badge-danger';
      case LockStatus.AVAILABLE:
        return 'badge-success';
      case LockStatus.PENDING:
        return 'badge-warning';
      case LockStatus.CONFLICT:
        return 'badge-danger';
      case LockStatus.EXPIRED:
        return 'badge-secondary';
      default:
        return 'badge-light';
    }
  }
}