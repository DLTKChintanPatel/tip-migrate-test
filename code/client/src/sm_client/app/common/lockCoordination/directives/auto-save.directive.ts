import { Directive, Input, Output, EventEmitter, OnInit, OnDestroy, ElementRef, NgZone } from '@angular/core';
import { Subject, fromEvent, debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntil, switchMap, filter } from 'rxjs/operators';
import { LockStateService } from '../services/lock-state.service';

@Directive({
  selector: '[appAutoSave]'
})
export class AutoSaveDirective implements OnInit, OnDestroy {
  @Input() recordId: string;
  @Input() recordType: string;
  @Input() autoSaveInterval = 5000; // 5 seconds default
  @Input() debounceTime = 1000; // 1 second debounce
  @Input() enabled = true;
  @Input() onlyIfLocked = true; // Only auto-save if we have the lock
  
  @Output() autoSaveTriggered = new EventEmitter<{ recordId: string; recordType: string; value: any }>();
  @Output() autoSaveFailed = new EventEmitter<{ error: any; recordId: string; recordType: string }>();
  @Output() autoSaveSuccess = new EventEmitter<{ recordId: string; recordType: string }>();

  private destroy$ = new Subject<void>();
  private autoSaveTimer: any;
  private lastSavedValue: any;
  private hasUnsavedChanges = false;

  constructor(
    private elementRef: ElementRef,
    private ngZone: NgZone,
    private lockStateService: LockStateService
  ) {}

  ngOnInit(): void {
    if (!this.recordId || !this.recordType) {
      console.warn('AutoSaveDirective: recordId and recordType are required');
      return;
    }

    if (!this.enabled) {
      return;
    }

    this.initializeAutoSave();
  }

  ngOnDestroy(): void {
    this.cleanup();
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeAutoSave(): void {
    const element = this.elementRef.nativeElement;
    
    // Store initial value
    this.lastSavedValue = this.getCurrentValue();

    // Listen for input changes
    fromEvent(element, 'input')
      .pipe(
        debounceTime(this.debounceTime),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.onValueChange();
      });

    // Listen for other change events (for select, checkbox, etc.)
    fromEvent(element, 'change')
      .pipe(
        debounceTime(this.debounceTime),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.onValueChange();
      });

    // Start auto-save timer
    this.startAutoSaveTimer();

    // Listen for lock state changes
    this.lockStateService.getLockState(this.recordId, this.recordType)
      .pipe(takeUntil(this.destroy$))
      .subscribe(lockState => {
        this.handleLockStateChange(lockState);
      });

    // Listen for beforeunload to save changes
    window.addEventListener('beforeunload', this.handleBeforeUnload.bind(this));
  }

  private onValueChange(): void {
    const currentValue = this.getCurrentValue();
    
    if (this.hasValueChanged(currentValue)) {
      this.hasUnsavedChanges = true;
      this.markElementAsModified();
    }
  }

  private getCurrentValue(): any {
    const element = this.elementRef.nativeElement;
    
    if (element.type === 'checkbox' || element.type === 'radio') {
      return element.checked;
    } else if (element.tagName === 'SELECT') {
      return element.value;
    } else {
      return element.value;
    }
  }

  private hasValueChanged(currentValue: any): boolean {
    return JSON.stringify(currentValue) !== JSON.stringify(this.lastSavedValue);
  }

  private markElementAsModified(): void {
    const element = this.elementRef.nativeElement;
    element.classList.add('has-unsaved-changes');
    element.title = 'This field has unsaved changes';
  }

  private markElementAsSaved(): void {
    const element = this.elementRef.nativeElement;
    element.classList.remove('has-unsaved-changes');
    element.classList.add('auto-saved');
    element.title = 'Changes saved automatically';
    
    // Remove the saved indicator after a short delay
    setTimeout(() => {
      element.classList.remove('auto-saved');
      element.title = '';
    }, 2000);
  }

  private startAutoSaveTimer(): void {
    this.ngZone.runOutsideAngular(() => {
      this.autoSaveTimer = setInterval(() => {
        if (this.hasUnsavedChanges && this.enabled) {
          this.ngZone.run(() => {
            this.performAutoSave();
          });
        }
      }, this.autoSaveInterval);
    });
  }

  private stopAutoSaveTimer(): void {
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer);
      this.autoSaveTimer = null;
    }
  }

  private async performAutoSave(): Promise<void> {
    if (!this.shouldAutoSave()) {
      return;
    }

    const currentValue = this.getCurrentValue();
    
    try {
      // Emit the auto-save event
      this.autoSaveTriggered.emit({
        recordId: this.recordId,
        recordType: this.recordType,
        value: currentValue
      });

      // Mark as saved
      this.lastSavedValue = currentValue;
      this.hasUnsavedChanges = false;
      this.markElementAsSaved();
      
      this.autoSaveSuccess.emit({
        recordId: this.recordId,
        recordType: this.recordType
      });

    } catch (error) {
      console.error('Auto-save failed:', error);
      this.autoSaveFailed.emit({
        error,
        recordId: this.recordId,
        recordType: this.recordType
      });
    }
  }

  private shouldAutoSave(): boolean {
    if (!this.enabled || !this.hasUnsavedChanges) {
      return false;
    }

    if (this.onlyIfLocked) {
      // Check if we have the lock
      let hasLock = false;
      this.lockStateService.isRecordLockedByCurrentUser(this.recordId, this.recordType)
        .pipe(takeUntil(this.destroy$))
        .subscribe(locked => {
          hasLock = locked;
        });
      
      return hasLock;
    }

    return true;
  }

  private handleLockStateChange(lockState: any): void {
    if (!lockState) {
      return;
    }

    // If we lose the lock, stop auto-saving
    if (this.onlyIfLocked) {
      this.lockStateService.isRecordLockedByCurrentUser(this.recordId, this.recordType)
        .pipe(takeUntil(this.destroy$))
        .subscribe(hasLock => {
          if (!hasLock && this.hasUnsavedChanges) {
            // We lost the lock and have unsaved changes
            this.handleLockLost();
          }
        });
    }
  }

  private handleLockLost(): void {
    // Show warning that auto-save is disabled
    const element = this.elementRef.nativeElement;
    element.classList.add('lock-lost-warning');
    element.title = 'Auto-save disabled: Record is no longer locked by you';
    
    console.warn(`Auto-save disabled for ${this.recordType}:${this.recordId} - lock lost`);
  }

  private handleBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.hasUnsavedChanges) {
      // Try to save before unload
      this.performAutoSave();
      
      // Show warning to user
      const message = 'You have unsaved changes that are being saved automatically.';
      event.returnValue = message;
      return message;
    }
  }

  private cleanup(): void {
    this.stopAutoSaveTimer();
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
  }

  // Public methods for manual control
  public enable(): void {
    this.enabled = true;
    if (!this.autoSaveTimer) {
      this.startAutoSaveTimer();
    }
  }

  public disable(): void {
    this.enabled = false;
    this.stopAutoSaveTimer();
  }

  public async forceSave(): Promise<void> {
    if (this.hasUnsavedChanges) {
      await this.performAutoSave();
    }
  }

  public hasUnsavedData(): boolean {
    return this.hasUnsavedChanges;
  }

  public markAsSaved(): void {
    this.lastSavedValue = this.getCurrentValue();
    this.hasUnsavedChanges = false;
    this.markElementAsSaved();
  }

  public setAutoSaveInterval(interval: number): void {
    this.autoSaveInterval = interval;
    
    // Restart timer with new interval
    if (this.autoSaveTimer) {
      this.stopAutoSaveTimer();
      this.startAutoSaveTimer();
    }
  }
}