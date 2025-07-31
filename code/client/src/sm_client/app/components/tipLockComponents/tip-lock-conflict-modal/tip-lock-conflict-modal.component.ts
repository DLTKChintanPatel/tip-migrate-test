import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { LockConflictInfo } from '../../../services/record-lock-websocket.service';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';

export type ConflictResolution = 'refresh' | 'override' | 'readonly' | 'cancel';

export interface ConflictResolutionEvent {
  resolution: ConflictResolution;
  conflictInfo: LockConflictInfo;
}

@Component({
  selector: 'tip-lock-conflict-modal',
  templateUrl: './tip-lock-conflict-modal.component.html',
  styleUrls: ['./tip-lock-conflict-modal.component.scss']
})
export class TipLockConflictModalComponent implements OnInit {
  @Input() isVisible = false;
  @Input() conflictInfo: LockConflictInfo | null = null;
  @Input() allowOverride = false;
  @Input() allowReadOnly = true;
  @Input() autoCloseDelay = 0; // Auto-close after N seconds (0 = disabled)

  @Output() onResolution = new EventEmitter<ConflictResolutionEvent>();
  @Output() onClose = new EventEmitter<void>();

  @ViewChild('conflictModal') modalElement: any;

  countdownTimer: number = 0;
  countdownInterval: any = null;
  isProcessing = false;

  ngOnInit(): void {
    if (this.autoCloseDelay > 0 && this.isVisible) {
      this.startCountdown();
    }
  }

  ngOnChanges(): void {
    if (this.isVisible && this.autoCloseDelay > 0) {
      this.startCountdown();
    } else {
      this.stopCountdown();
    }
  }

  ngOnDestroy(): void {
    this.stopCountdown();
  }

  private startCountdown(): void {
    this.countdownTimer = this.autoCloseDelay;
    this.countdownInterval = setInterval(() => {
      this.countdownTimer--;
      if (this.countdownTimer <= 0) {
        this.handleRefresh(); // Default action when timer expires
      }
    }, 1000);
  }

  private stopCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
    this.countdownTimer = 0;
  }

  getConflictIcon(): string {
    if (!this.conflictInfo) return 'fa-exclamation-triangle';
    
    switch (this.conflictInfo.conflictType) {
      case 'concurrent_edit':
        return 'fa-users';
      case 'stale_data':
        return 'fa-clock-o';
      case 'lock_stolen':
        return 'fa-ban';
      default:
        return 'fa-exclamation-triangle';
    }
  }

  getConflictTitle(): string {
    if (!this.conflictInfo) return 'Conflict Detected';
    
    switch (this.conflictInfo.conflictType) {
      case 'concurrent_edit':
        return 'Concurrent Editing Detected';
      case 'stale_data':
        return 'Data Update Conflict';
      case 'lock_stolen':
        return 'Record Lock Changed';
      default:
        return 'Record Conflict';
    }
  }

  getConflictDescription(): string {
    if (!this.conflictInfo) return 'A conflict has been detected.';
    
    const conflictingUser = this.conflictInfo.conflictingUser;
    const lastModified = dateToFrmtDateDetailed(this.conflictInfo.lastModified);
    
    switch (this.conflictInfo.conflictType) {
      case 'concurrent_edit':
        return `Another user (${conflictingUser}) is currently editing this record. ` +
               `To prevent data loss, please choose how to proceed.`;
      
      case 'stale_data':
        return `This record has been modified by ${conflictingUser} at ${lastModified}. ` +
               `Your current data may be outdated.`;
      
      case 'lock_stolen':
        return `The record lock has been acquired by ${conflictingUser}. ` +
               `You no longer have exclusive access to this record.`;
      
      default:
        return this.conflictInfo.message || 'A conflict has been detected with this record.';
    }
  }

  handleRefresh(): void {
    this.stopCountdown();
    this.resolveConflict('refresh');
  }

  handleOverride(): void {
    this.stopCountdown();
    if (this.allowOverride) {
      this.resolveConflict('override');
    }
  }

  handleReadOnly(): void {
    this.stopCountdown();
    if (this.allowReadOnly) {
      this.resolveConflict('readonly');
    }
  }

  handleCancel(): void {
    this.stopCountdown();
    this.resolveConflict('cancel');
  }

  private resolveConflict(resolution: ConflictResolution): void {
    if (this.isProcessing || !this.conflictInfo) return;
    
    this.isProcessing = true;
    
    const resolutionEvent: ConflictResolutionEvent = {
      resolution,
      conflictInfo: this.conflictInfo
    };

    // Emit the resolution event
    this.onResolution.emit(resolutionEvent);
    
    // Close the modal after a brief delay
    setTimeout(() => {
      this.closeModal();
    }, 100);
  }

  closeModal(): void {
    this.stopCountdown();
    this.isProcessing = false;
    this.onClose.emit();
  }

  getModalClass(): string {
    const baseClass = 'tip-lock-conflict-modal';
    const classes = [baseClass];

    if (this.conflictInfo) {
      classes.push(`${baseClass}--${this.conflictInfo.conflictType}`);
    }

    if (this.isProcessing) {
      classes.push(`${baseClass}--processing`);
    }

    return classes.join(' ');
  }

  getRefreshButtonText(): string {
    if (this.countdownTimer > 0) {
      return `Refresh Data (${this.countdownTimer}s)`;
    }
    return 'Refresh Data';
  }

  shouldShowOverrideButton(): boolean {
    return this.allowOverride && 
           this.conflictInfo?.conflictType !== 'lock_stolen';
  }

  shouldShowReadOnlyButton(): boolean {
    return this.allowReadOnly && 
           this.conflictInfo?.conflictType !== 'stale_data';
  }

  onModalKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        this.handleCancel();
        break;
      case 'Enter':
        if (event.ctrlKey) {
          this.handleRefresh();
        }
        break;
      case 'F5':
        event.preventDefault();
        this.handleRefresh();
        break;
    }
  }
}