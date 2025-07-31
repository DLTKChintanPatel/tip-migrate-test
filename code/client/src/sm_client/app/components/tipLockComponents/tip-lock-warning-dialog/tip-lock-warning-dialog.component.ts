import { Component, EventEmitter, Input, Output, OnInit, OnDestroy } from '@angular/core';

export type WarningType = 'concurrent_editing' | 'stale_data' | 'lock_expired' | 'connection_lost' | 'save_conflict';

export interface WarningDialogConfig {
  type: WarningType;
  title?: string;
  message?: string;
  details?: string;
  allowProceed?: boolean;
  allowCancel?: boolean;
  showDontShowAgain?: boolean;
  autoCloseDelay?: number;
  severity?: 'info' | 'warning' | 'error';
}

export interface WarningDialogResult {
  action: 'proceed' | 'cancel' | 'refresh';
  dontShowAgain?: boolean;
}

@Component({
  selector: 'tip-lock-warning-dialog',
  templateUrl: './tip-lock-warning-dialog.component.html',
  styleUrls: ['./tip-lock-warning-dialog.component.scss']
})
export class TipLockWarningDialogComponent implements OnInit, OnDestroy {
  @Input() isVisible = false;
  @Input() config: WarningDialogConfig = {
    type: 'concurrent_editing',
    allowProceed: true,
    allowCancel: true,
    showDontShowAgain: false,
    severity: 'warning'
  };

  @Output() onResult = new EventEmitter<WarningDialogResult>();
  @Output() onClose = new EventEmitter<void>();

  dontShowAgain = false;
  countdownTimer = 0;
  countdownInterval: any = null;
  isProcessing = false;

  private defaultConfigs: Record<WarningType, Partial<WarningDialogConfig>> = {
    concurrent_editing: {
      title: 'Concurrent Editing Detected',
      message: 'Another user is currently editing this record.',
      details: 'To prevent data conflicts, please refresh your data before making changes or continue with caution.',
      severity: 'warning',
      allowProceed: true,
      allowCancel: true
    },
    stale_data: {
      title: 'Outdated Data Warning',
      message: 'The data you are viewing may be outdated.',
      details: 'This record has been modified by another user. Please refresh to see the latest changes.',
      severity: 'warning',
      allowProceed: true,
      allowCancel: false
    },
    lock_expired: {
      title: 'Lock Expired',
      message: 'Your exclusive access to this record has expired.',
      details: 'Another user may now be able to edit this record. Save your changes immediately or refresh to regain lock.',
      severity: 'error',
      allowProceed: true,
      allowCancel: true
    },
    connection_lost: {
      title: 'Connection Lost',
      message: 'Connection to the server has been lost.',
      details: 'Real-time lock status updates are unavailable. Your changes may conflict with others.',
      severity: 'error',
      allowProceed: true,
      allowCancel: false
    },
    save_conflict: {
      title: 'Save Conflict',
      message: 'Unable to save due to a conflict.',
      details: 'Another user has modified this record while you were editing. Please refresh and try again.',
      severity: 'error',
      allowProceed: false,
      allowCancel: true
    }
  };

  ngOnInit(): void {
    this.mergeDefaultConfig();
    
    if (this.config.autoCloseDelay && this.config.autoCloseDelay > 0 && this.isVisible) {
      this.startCountdown();
    }
  }

  ngOnChanges(): void {
    this.mergeDefaultConfig();
    
    if (this.isVisible && this.config.autoCloseDelay && this.config.autoCloseDelay > 0) {
      this.startCountdown();
    } else {
      this.stopCountdown();
    }
  }

  ngOnDestroy(): void {
    this.stopCountdown();
  }

  private mergeDefaultConfig(): void {
    const defaultConfig = this.defaultConfigs[this.config.type] || {};
    this.config = { ...defaultConfig, ...this.config };
  }

  private startCountdown(): void {
    if (!this.config.autoCloseDelay) return;
    
    this.countdownTimer = this.config.autoCloseDelay;
    this.countdownInterval = setInterval(() => {
      this.countdownTimer--;
      if (this.countdownTimer <= 0) {
        this.handleDefaultAction();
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

  private handleDefaultAction(): void {
    // Default action based on warning type
    switch (this.config.type) {
      case 'stale_data':
      case 'connection_lost':
        this.handleRefresh();
        break;
      default:
        this.handleCancel();
        break;
    }
  }

  getDialogIcon(): string {
    switch (this.config.severity) {
      case 'error':
        return 'fa-times-circle';
      case 'info':
        return 'fa-info-circle';
      case 'warning':
      default:
        return 'fa-exclamation-triangle';
    }
  }

  getDialogClass(): string {
    const baseClass = 'tip-lock-warning-dialog';
    const classes = [baseClass];

    if (this.config.severity) {
      classes.push(`${baseClass}--${this.config.severity}`);
    }

    if (this.config.type) {
      classes.push(`${baseClass}--${this.config.type}`);
    }

    if (this.isProcessing) {
      classes.push(`${baseClass}--processing`);
    }

    return classes.join(' ');
  }

  getIconColorClass(): string {
    switch (this.config.severity) {
      case 'error':
        return 'text-danger';
      case 'info':
        return 'text-info';
      case 'warning':
      default:
        return 'text-warning';
    }
  }

  getProceedButtonText(): string {
    if (this.countdownTimer > 0 && this.shouldShowProceedButton()) {
      return `Continue (${this.countdownTimer}s)`;
    }
    
    switch (this.config.type) {
      case 'concurrent_editing':
        return 'Continue Editing';
      case 'stale_data':
        return 'Use Outdated Data';
      case 'lock_expired':
        return 'Save Anyway';
      case 'connection_lost':
        return 'Work Offline';
      default:
        return 'Continue';
    }
  }

  getRefreshButtonText(): string {
    if (this.countdownTimer > 0) {
      return `Refresh (${this.countdownTimer}s)`;
    }
    return 'Refresh Data';
  }

  shouldShowProceedButton(): boolean {
    return this.config.allowProceed !== false;
  }

  shouldShowCancelButton(): boolean {
    return this.config.allowCancel !== false;
  }

  shouldShowRefreshButton(): boolean {
    return ['stale_data', 'concurrent_editing', 'lock_expired'].includes(this.config.type);
  }

  handleProceed(): void {
    this.stopCountdown();
    this.emitResult('proceed');
  }

  handleCancel(): void {
    this.stopCountdown();
    this.emitResult('cancel');
  }

  handleRefresh(): void {
    this.stopCountdown();
    this.emitResult('refresh');
  }

  private emitResult(action: 'proceed' | 'cancel' | 'refresh'): void {
    if (this.isProcessing) return;
    
    this.isProcessing = true;
    
    const result: WarningDialogResult = {
      action,
      dontShowAgain: this.dontShowAgain
    };

    this.onResult.emit(result);
    
    setTimeout(() => {
      this.closeDialog();
    }, 100);
  }

  closeDialog(): void {
    this.stopCountdown();
    this.isProcessing = false;
    this.dontShowAgain = false;
    this.onClose.emit();
  }

  onDialogKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        if (this.shouldShowCancelButton()) {
          this.handleCancel();
        }
        break;
      case 'Enter':
        if (event.ctrlKey && this.shouldShowRefreshButton()) {
          this.handleRefresh();
        } else if (this.shouldShowProceedButton()) {
          this.handleProceed();
        }
        break;
      case 'F5':
        if (this.shouldShowRefreshButton()) {
          event.preventDefault();
          this.handleRefresh();
        }
        break;
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && this.shouldShowCancelButton()) {
      this.handleCancel();
    }
  }
}