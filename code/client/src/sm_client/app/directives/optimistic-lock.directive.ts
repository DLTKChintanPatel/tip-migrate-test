import { 
  Directive, 
  Input, 
  Output, 
  EventEmitter, 
  OnInit, 
  OnDestroy, 
  ElementRef, 
  Renderer2,
  HostListener 
} from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime } from 'rxjs/operators';
import { RecordLockStateService, LockState, RecordIdentifier } from '../services/record-lock-state.service';

export interface OptimisticLockEvent {
  canSave: boolean;
  lockState: LockState;
  recordId: RecordIdentifier;
  message?: string;
}

@Directive({
  selector: '[tipOptimisticLock]'
})
export class OptimisticLockDirective implements OnInit, OnDestroy {
  @Input('tipOptimisticLock') recordId!: RecordIdentifier;
  @Input() optimisticLockVersion?: number;
  @Input() autoAcquireLock: boolean = false;
  @Input() preventEditWhenLocked: boolean = true;
  @Input() showLockIndicator: boolean = true;
  
  @Output() lockStateChange = new EventEmitter<OptimisticLockEvent>();
  @Output() lockAcquired = new EventEmitter<LockState>();
  @Output() lockReleased = new EventEmitter<LockState>();
  @Output() lockConflict = new EventEmitter<LockState>();

  private destroy$ = new Subject<void>();
  private lockState: LockState | null = null;
  private originalFormData: any = null;
  private hasUnsavedChanges: boolean = false;
  private lockIndicatorElement: HTMLElement | null = null;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private lockStateService: RecordLockStateService
  ) {}

  ngOnInit() {
    if (!this.recordId) {
      console.error('OptimisticLockDirective: recordId is required');
      return;
    }

    this.initializeLockState();
    this.setupFormChangeDetection();
    this.addLockIndicator();
    
    if (this.autoAcquireLock) {
      this.acquireLock();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.removeLockIndicator();
    this.releaseLockIfOwned();
  }

  @HostListener('window:beforeunload', ['$event'])
  handleBeforeUnload(event: BeforeUnloadEvent) {
    if (this.hasUnsavedChanges && this.lockState?.isLocked && this.lockState?.lockOwner === this.getCurrentUser()) {
      event.preventDefault();
      event.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
      return event.returnValue;
    }
  }

  @HostListener('focusin')
  onFocusIn() {
    if (this.autoAcquireLock && !this.lockState?.isLocked) {
      this.acquireLock();
    }
  }

  async acquireLock(): Promise<boolean> {
    if (!this.recordId) return false;
    
    const acquired = await this.lockStateService.acquireLock(this.recordId);
    
    if (acquired) {
      this.captureOriginalFormData();
    }
    
    return acquired;
  }

  async releaseLock(): Promise<boolean> {
    if (!this.recordId) return false;
    
    return await this.lockStateService.releaseLock(this.recordId);
  }

  async canSave(): Promise<boolean> {
    if (!this.recordId) return false;
    
    const canSave = await this.lockStateService.canSaveRecord(this.recordId, this.optimisticLockVersion);
    
    this.emitLockStateChange(canSave);
    return canSave;
  }

  async saveWithOptimisticLock<T>(saveFunction: () => Promise<T>): Promise<T | null> {
    const canSave = await this.canSave();
    
    if (!canSave) {
      throw new Error('Cannot save: Record is locked by another user or has been modified');
    }
    
    try {
      const result = await saveFunction();
      this.hasUnsavedChanges = false;
      this.captureOriginalFormData(); // Update baseline after successful save
      return result;
    } catch (error) {
      // Check if it's a lock conflict error
      await this.lockStateService.refreshLockStatus(this.recordId);
      throw error;
    }
  }

  resetForm(): void {
    if (this.originalFormData && this.elementRef.nativeElement) {
      this.restoreFormData();
      this.hasUnsavedChanges = false;
      this.updateFormAppearance();
    }
  }

  private initializeLockState(): void {
    this.lockStateService.initializeLockState(this.recordId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        const previousState = this.lockState;
        this.lockState = state;
        
        this.updateFormAppearance();
        this.updateLockIndicator();
        
        // Emit events for state changes
        if (!previousState?.isLocked && state.isLocked && state.lockOwner === this.getCurrentUser()) {
          this.lockAcquired.emit(state);
        } else if (previousState?.isLocked && !state.isLocked) {
          this.lockReleased.emit(state);
        } else if (state.conflictDetected) {
          this.lockConflict.emit(state);
        }
        
        this.emitLockStateChange();
      });
  }

  private setupFormChangeDetection(): void {
    const element = this.elementRef.nativeElement;
    
    // Listen for various change events
    ['input', 'change', 'keyup', 'paste'].forEach(eventType => {
      this.renderer.listen(element, eventType, () => {
        this.detectFormChanges();
      });
    });
    
    // Debounce change detection to avoid excessive processing
    const changeSubject = new Subject();
    changeSubject.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.detectFormChanges();
    });
  }

  private detectFormChanges(): void {
    if (!this.originalFormData) {
      this.captureOriginalFormData();
      return;
    }
    
    const currentData = this.captureFormData();
    const hasChanges = !this.deepEqual(this.originalFormData, currentData);
    
    if (hasChanges !== this.hasUnsavedChanges) {
      this.hasUnsavedChanges = hasChanges;
      this.updateFormAppearance();
      this.emitLockStateChange();
    }
  }

  private captureOriginalFormData(): void {
    this.originalFormData = this.captureFormData();
  }

  private captureFormData(): any {
    const element = this.elementRef.nativeElement;
    const formData: any = {};
    
    // Capture form inputs
    const inputs = element.querySelectorAll('input, select, textarea');
    inputs.forEach((input: any) => {
      if (input.name || input.id) {
        const key = input.name || input.id;
        if (input.type === 'checkbox' || input.type === 'radio') {
          formData[key] = input.checked;
        } else {
          formData[key] = input.value;
        }
      }
    });
    
    return formData;
  }

  private restoreFormData(): void {
    if (!this.originalFormData) return;
    
    const element = this.elementRef.nativeElement;
    const inputs = element.querySelectorAll('input, select, textarea');
    
    inputs.forEach((input: any) => {
      const key = input.name || input.id;
      if (key && this.originalFormData.hasOwnProperty(key)) {
        if (input.type === 'checkbox' || input.type === 'radio') {
          input.checked = this.originalFormData[key];
        } else {
          input.value = this.originalFormData[key];
        }
        
        // Trigger change event to update Angular forms
        const event = new Event('change', { bubbles: true });
        input.dispatchEvent(event);
      }
    });
  }

  private updateFormAppearance(): void {
    const element = this.elementRef.nativeElement;
    
    // Remove existing lock classes
    this.renderer.removeClass(element, 'tip-locked-self');
    this.renderer.removeClass(element, 'tip-locked-other');
    this.renderer.removeClass(element, 'tip-lock-conflict');
    this.renderer.removeClass(element, 'tip-unsaved-changes');
    
    if (this.lockState?.conflictDetected) {
      this.renderer.addClass(element, 'tip-lock-conflict');
      if (this.preventEditWhenLocked) {
        this.setFormDisabled(true);
      }
    } else if (this.lockState?.isLocked) {
      if (this.lockState.lockOwner === this.getCurrentUser()) {
        this.renderer.addClass(element, 'tip-locked-self');
        this.setFormDisabled(false);
      } else {
        this.renderer.addClass(element, 'tip-locked-other');
        if (this.preventEditWhenLocked) {
          this.setFormDisabled(true);
        }
      }
    } else {
      this.setFormDisabled(false);
    }
    
    if (this.hasUnsavedChanges) {
      this.renderer.addClass(element, 'tip-unsaved-changes');
    }
  }

  private setFormDisabled(disabled: boolean): void {
    const element = this.elementRef.nativeElement;
    const inputs = element.querySelectorAll('input, select, textarea, button');
    
    inputs.forEach((input: any) => {
      if (disabled) {
        this.renderer.setAttribute(input, 'disabled', 'true');
        this.renderer.addClass(input, 'tip-locked-disabled');
      } else {
        this.renderer.removeAttribute(input, 'disabled');
        this.renderer.removeClass(input, 'tip-locked-disabled');
      }
    });
  }

  private addLockIndicator(): void {
    if (!this.showLockIndicator) return;
    
    const element = this.elementRef.nativeElement;
    this.lockIndicatorElement = this.renderer.createElement('tip-lock-status-indicator');
    
    // Set properties on the component
    this.renderer.setProperty(this.lockIndicatorElement, 'recordId', this.recordId);
    this.renderer.setProperty(this.lockIndicatorElement, 'size', 'small');
    this.renderer.setProperty(this.lockIndicatorElement, 'showAutoRefresh', true);
    
    // Style the indicator
    this.renderer.setStyle(this.lockIndicatorElement, 'position', 'absolute');
    this.renderer.setStyle(this.lockIndicatorElement, 'top', '5px');
    this.renderer.setStyle(this.lockIndicatorElement, 'right', '5px');
    this.renderer.setStyle(this.lockIndicatorElement, 'z-index', '10');
    
    // Add to DOM
    this.renderer.setStyle(element, 'position', 'relative');
    this.renderer.appendChild(element, this.lockIndicatorElement);
  }

  private updateLockIndicator(): void {
    // The lock indicator component will automatically update through its own subscription
  }

  private removeLockIndicator(): void {
    if (this.lockIndicatorElement) {
      this.renderer.removeChild(this.elementRef.nativeElement, this.lockIndicatorElement);
      this.lockIndicatorElement = null;
    }
  }

  private emitLockStateChange(canSave?: boolean): void {
    if (!this.lockState) return;
    
    const event: OptimisticLockEvent = {
      canSave: canSave !== undefined ? canSave : this.canSaveSync(),
      lockState: this.lockState,
      recordId: this.recordId,
      message: this.getLockStateMessage()
    };
    
    this.lockStateChange.emit(event);
  }

  private canSaveSync(): boolean {
    if (!this.lockState) return false;
    
    return this.lockState.isLocked && 
           this.lockState.lockOwner === this.getCurrentUser() && 
           !this.lockState.conflictDetected;
  }

  private getLockStateMessage(): string {
    if (!this.lockState) return 'Lock state unknown';
    
    if (this.lockState.conflictDetected) {
      return 'Record has lock conflicts - cannot save';
    }
    
    if (!this.lockState.isLocked) {
      return 'Record is not locked - acquire lock to edit';
    }
    
    if (this.lockState.lockOwner === this.getCurrentUser()) {
      return this.hasUnsavedChanges ? 'Ready to save' : 'No changes to save';
    }
    
    return 'Record is locked by another user';
  }

  private releaseLockIfOwned(): void {
    if (this.lockState?.isLocked && this.lockState?.lockOwner === this.getCurrentUser()) {
      this.lockStateService.releaseLock(this.recordId);
    }
  }

  private deepEqual(obj1: any, obj2: any): boolean {
    if (obj1 === obj2) return true;
    
    if (obj1 == null || obj2 == null) return false;
    
    if (typeof obj1 !== typeof obj2) return false;
    
    if (typeof obj1 !== 'object') return obj1 === obj2;
    
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    
    if (keys1.length !== keys2.length) return false;
    
    for (let key of keys1) {
      if (!keys2.includes(key)) return false;
      if (!this.deepEqual(obj1[key], obj2[key])) return false;
    }
    
    return true;
  }

  private getCurrentUser(): string {
    try {
      return (window as any).tipUser?.loginId || 'unknown';
    } catch {
      return 'unknown';
    }
  }
}