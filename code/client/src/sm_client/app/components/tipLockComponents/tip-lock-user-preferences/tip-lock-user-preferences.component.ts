import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

export interface LockUserPreferences {
  showLockIndicators: boolean;
  lockIndicatorPosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline';
  enableConflictWarnings: boolean;
  autoRefreshInterval: number; // seconds
  showLockDuration: boolean;
  enableAudioNotifications: boolean;
  lockTimeoutWarning: number; // minutes before lock expires
  autoSaveInterval: number; // seconds
  maxConcurrentLocks: number;
  warningDismissalBehavior: 'session' | 'permanent' | 'none';
}

@Component({
  selector: 'tip-lock-user-preferences',
  templateUrl: './tip-lock-user-preferences.component.html',
  styleUrls: ['./tip-lock-user-preferences.component.scss']
})
export class TipLockUserPreferencesComponent implements OnInit {
  @Input() preferences: LockUserPreferences = this.getDefaultPreferences();
  @Input() isVisible = false;
  @Input() showAsModal = true;

  @Output() onSave = new EventEmitter<LockUserPreferences>();
  @Output() onCancel = new EventEmitter<void>();
  @Output() onReset = new EventEmitter<void>();

  // Working copy of preferences
  workingPreferences: LockUserPreferences = this.getDefaultPreferences();
  hasUnsavedChanges = false;

  // Available options
  positionOptions = [
    { value: 'top-right', label: 'Top Right' },
    { value: 'top-left', label: 'Top Left' },
    { value: 'bottom-right', label: 'Bottom Right' },
    { value: 'bottom-left', label: 'Bottom Left' },
    { value: 'inline', label: 'Inline' }
  ];

  refreshIntervalOptions = [
    { value: 15, label: '15 seconds' },
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' },
    { value: 300, label: '5 minutes' }
  ];

  autoSaveIntervalOptions = [
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' },
    { value: 300, label: '5 minutes' },
    { value: 0, label: 'Disabled' }
  ];

  timeoutWarningOptions = [
    { value: 1, label: '1 minute' },
    { value: 2, label: '2 minutes' },
    { value: 5, label: '5 minutes' },
    { value: 10, label: '10 minutes' },
    { value: 15, label: '15 minutes' }
  ];

  dismissalBehaviorOptions = [
    { value: 'session', label: 'Current session only' },
    { value: 'permanent', label: 'Remember permanently' },
    { value: 'none', label: 'Always show warnings' }
  ];

  ngOnInit(): void {
    this.resetWorkingPreferences();
  }

  ngOnChanges(): void {
    if (this.isVisible) {
      this.resetWorkingPreferences();
    }
  }

  private getDefaultPreferences(): LockUserPreferences {
    return {
      showLockIndicators: true,
      lockIndicatorPosition: 'top-right',
      enableConflictWarnings: true,
      autoRefreshInterval: 30,
      showLockDuration: true,
      enableAudioNotifications: false,
      lockTimeoutWarning: 5,
      autoSaveInterval: 120,
      maxConcurrentLocks: 5,
      warningDismissalBehavior: 'session'
    };
  }

  private resetWorkingPreferences(): void {
    this.workingPreferences = { ...this.preferences };
    this.hasUnsavedChanges = false;
  }

  onPreferenceChange(): void {
    this.hasUnsavedChanges = this.hasChanges();
  }

  private hasChanges(): boolean {
    const original = this.preferences;
    const working = this.workingPreferences;

    return Object.keys(original).some(key => 
      original[key as keyof LockUserPreferences] !== working[key as keyof LockUserPreferences]
    );
  }

  savePreferences(): void {
    if (!this.hasUnsavedChanges) return;

    this.onSave.emit({ ...this.workingPreferences });
    this.hasUnsavedChanges = false;
  }

  cancelChanges(): void {
    this.resetWorkingPreferences();
    this.onCancel.emit();
  }

  resetToDefaults(): void {
    const confirmation = confirm('Are you sure you want to reset all lock preferences to their default values?');
    if (confirmation) {
      this.workingPreferences = this.getDefaultPreferences();
      this.hasUnsavedChanges = true;
      this.onReset.emit();
    }
  }

  testAudioNotification(): void {
    if (this.workingPreferences.enableAudioNotifications) {
      // This would play a test notification sound
      this.playNotificationSound();
    }
  }

  private playNotificationSound(): void {
    try {
      // Create a simple beep sound for testing
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800; // Hz
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.warn('Audio notification test failed:', error);
      alert('Audio notifications are not supported in this browser or context.');
    }
  }

  getPreferencesPreview(): string {
    const prefs = this.workingPreferences;
    const summary = [
      `Lock indicators: ${prefs.showLockIndicators ? 'Enabled' : 'Disabled'}`,
      `Position: ${this.positionOptions.find(opt => opt.value === prefs.lockIndicatorPosition)?.label}`,
      `Conflict warnings: ${prefs.enableConflictWarnings ? 'Enabled' : 'Disabled'}`,
      `Auto-refresh: ${prefs.autoRefreshInterval}s`,
      `Audio notifications: ${prefs.enableAudioNotifications ? 'Enabled' : 'Disabled'}`
    ];
    
    return summary.join(' • ');
  }

  onModalKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        this.cancelChanges();
        break;
      case 'Enter':
        if (event.ctrlKey) {
          this.savePreferences();
        }
        break;
      case 's':
        if (event.ctrlKey) {
          event.preventDefault();
          this.savePreferences();
        }
        break;
    }
  }

  onModalBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      if (this.hasUnsavedChanges) {
        const confirmation = confirm('You have unsaved changes. Are you sure you want to close without saving?');
        if (confirmation) {
          this.cancelChanges();
        }
      } else {
        this.cancelChanges();
      }
    }
  }
}