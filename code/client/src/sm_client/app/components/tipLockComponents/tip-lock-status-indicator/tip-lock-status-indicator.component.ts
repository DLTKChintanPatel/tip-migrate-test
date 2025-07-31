import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { RecordLockWebSocketService, LockStatusUpdate } from '../../../services/record-lock-websocket.service';
import { UserData } from '../../../common/user/user';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';

export interface LockIndicatorConfig {
  recordId: string;
  moduleCode: string;
  businessUnit: string;
  showDetails?: boolean;
  showTimestamp?: boolean;
  compact?: boolean;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline';
}

@Component({
  selector: 'tip-lock-status-indicator',
  templateUrl: './tip-lock-status-indicator.component.html',
  styleUrls: ['./tip-lock-status-indicator.component.scss']
})
export class TipLockStatusIndicatorComponent implements OnInit, OnDestroy {
  @Input() config: LockIndicatorConfig = {
    recordId: '',
    moduleCode: '',
    businessUnit: '',
    showDetails: true,
    showTimestamp: true,
    compact: false,
    position: 'top-right'
  };
  @Input() userData: UserData | null = null;

  lockStatus: LockStatusUpdate | null = null;
  isVisible = false;
  isLocked = false;
  isLockedByCurrentUser = false;
  lockMessage = '';
  tooltipText = '';
  
  private lockStatusSubscription: Subscription | null = null;
  private connectionStatusSubscription: Subscription | null = null;
  isConnected = false;

  constructor(
    private lockWebSocketService: RecordLockWebSocketService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (!this.config.recordId || !this.config.moduleCode || !this.config.businessUnit) {
      console.warn('TipLockStatusIndicator: Missing required configuration');
      return;
    }

    // Subscribe to lock status updates
    this.lockStatusSubscription = this.lockWebSocketService.lockStatus$.subscribe(lockMap => {
      this.updateLockStatus();
    });

    // Subscribe to connection status
    this.connectionStatusSubscription = this.lockWebSocketService.connectionStatus$.subscribe(isConnected => {
      this.isConnected = isConnected;
      if (isConnected) {
        // Subscribe to this record's lock status
        this.lockWebSocketService.subscribeToRecord(
          this.config.recordId,
          this.config.moduleCode,
          this.config.businessUnit
        );
      }
      this.changeDetectorRef.detectChanges();
    });

    // Set user data if provided
    if (this.userData) {
      this.lockWebSocketService.setUserData(this.userData);
    }

    // Initial status check
    this.updateLockStatus();
  }

  ngOnDestroy(): void {
    // Unsubscribe from the record
    if (this.config.recordId && this.config.moduleCode && this.config.businessUnit) {
      this.lockWebSocketService.unsubscribeFromRecord(
        this.config.recordId,
        this.config.moduleCode,
        this.config.businessUnit
      );
    }

    // Clean up subscriptions
    if (this.lockStatusSubscription) {
      this.lockStatusSubscription.unsubscribe();
    }
    if (this.connectionStatusSubscription) {
      this.connectionStatusSubscription.unsubscribe();
    }
  }

  private updateLockStatus(): void {
    this.lockStatus = this.lockWebSocketService.getLockStatus(
      this.config.recordId,
      this.config.moduleCode,
      this.config.businessUnit
    ) || null;

    this.isLocked = this.lockStatus?.isLocked || false;
    this.isLockedByCurrentUser = this.lockWebSocketService.isRecordLockedByCurrentUser(
      this.config.recordId,
      this.config.moduleCode,
      this.config.businessUnit
    );

    this.isVisible = this.isLocked || !this.isConnected;
    this.updateMessages();
    this.changeDetectorRef.detectChanges();
  }

  private updateMessages(): void {
    if (!this.isConnected) {
      this.lockMessage = 'Connection Lost';
      this.tooltipText = 'Unable to verify lock status. Please check your connection.';
      return;
    }

    if (!this.isLocked) {
      this.lockMessage = '';
      this.tooltipText = '';
      return;
    }

    if (this.isLockedByCurrentUser) {
      this.lockMessage = this.config.compact ? 'Locked by You' : 'Record locked by you';
      this.tooltipText = `You have exclusive access to this record.${this.getTimestampText()}`;
    } else if (this.lockStatus) {
      const lockerName = this.lockStatus.lockedByName || this.lockStatus.lockedBy || 'Another user';
      this.lockMessage = this.config.compact ? `Locked by ${lockerName}` : `Record locked by ${lockerName}`;
      this.tooltipText = `This record is currently being edited by ${lockerName}.${this.getTimestampText()}`;
    }
  }

  private getTimestampText(): string {
    if (!this.config.showTimestamp || !this.lockStatus?.lockDate) {
      return '';
    }
    const formattedDate = dateToFrmtDateDetailed(this.lockStatus.lockDate);
    return ` Locked since: ${formattedDate}`;
  }

  getIndicatorClass(): string {
    const baseClass = 'tip-lock-indicator';
    const classes = [baseClass];

    if (this.config.position) {
      classes.push(`${baseClass}--${this.config.position}`);
    }

    if (this.config.compact) {
      classes.push(`${baseClass}--compact`);
    }

    if (!this.isConnected) {
      classes.push(`${baseClass}--disconnected`);
    } else if (this.isLockedByCurrentUser) {
      classes.push(`${baseClass}--locked-by-user`);
    } else if (this.isLocked) {
      classes.push(`${baseClass}--locked-by-other`);
    }

    return classes.join(' ');
  }

  getIconClass(): string {
    if (!this.isConnected) {
      return 'fa fa-exclamation-triangle';
    }
    if (this.isLockedByCurrentUser) {
      return 'fa fa-lock';
    }
    if (this.isLocked) {
      return 'fa fa-lock text-danger';
    }
    return 'fa fa-unlock-alt';
  }

  onIndicatorClick(): void {
    if (!this.isLocked || !this.config.showDetails) {
      return;
    }

    // Emit event or show detailed modal
    console.log('Lock indicator clicked', {
      lockStatus: this.lockStatus,
      config: this.config
    });
  }
}