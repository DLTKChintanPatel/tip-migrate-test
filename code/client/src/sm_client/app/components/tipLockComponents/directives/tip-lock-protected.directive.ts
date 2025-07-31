import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { Subscription } from 'rxjs';
import { RecordLockWebSocketService } from '../../../services/record-lock-websocket.service';

/**
 * Directive that protects individual form elements from editing when record is locked by another user.
 * Usage: <input tipLockProtected recordId="123" moduleCode="NC" businessUnit="BU01" />
 */
@Directive({
  selector: '[tipLockProtected]'
})
export class TipLockProtectedDirective implements OnInit, OnDestroy {
  @Input('tipLockProtected') recordId: string = '';
  @Input() moduleCode: string = '';
  @Input() businessUnit: string = '';
  @Input() protectionMode: 'disable' | 'readonly' | 'hide' = 'disable';
  @Input() showLockTooltip: boolean = true;

  private lockStatusSubscription: Subscription | null = null;
  private originalState: {
    disabled?: boolean;
    readonly?: boolean;
    display?: string;
    title?: string;
  } = {};

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private lockWebSocketService: RecordLockWebSocketService
  ) {}

  ngOnInit(): void {
    if (!this.recordId || !this.moduleCode || !this.businessUnit) {
      console.warn('TipLockProtectedDirective: Missing required parameters');
      return;
    }

    this.saveOriginalState();
    this.initializeProtection();
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  private saveOriginalState(): void {
    const element = this.elementRef.nativeElement;
    
    this.originalState = {
      disabled: element.disabled,
      readonly: element.readOnly,
      display: element.style.display,
      title: element.title
    };
  }

  private initializeProtection(): void {
    // Subscribe to lock status updates
    this.lockStatusSubscription = this.lockWebSocketService.lockStatus$.subscribe(() => {
      this.updateProtectionState();
    });

    // Subscribe to this record if not already subscribed
    this.lockWebSocketService.subscribeToRecord(this.recordId, this.moduleCode, this.businessUnit);

    // Initial protection state
    this.updateProtectionState();
  }

  private updateProtectionState(): void {
    const isLocked = this.lockWebSocketService.isRecordLocked(
      this.recordId, 
      this.moduleCode, 
      this.businessUnit
    );
    
    const isLockedByCurrentUser = this.lockWebSocketService.isRecordLockedByCurrentUser(
      this.recordId, 
      this.moduleCode, 
      this.businessUnit
    );

    if (isLocked && !isLockedByCurrentUser) {
      this.applyProtection();
    } else {
      this.removeProtection();
    }
  }

  private applyProtection(): void {
    const element = this.elementRef.nativeElement;
    const lockStatus = this.lockWebSocketService.getLockStatus(
      this.recordId, 
      this.moduleCode, 
      this.businessUnit
    );

    switch (this.protectionMode) {
      case 'disable':
        this.renderer.setProperty(element, 'disabled', true);
        this.renderer.addClass(element, 'tip-lock-protected-disabled');
        break;
        
      case 'readonly':
        if (element.type !== 'button' && element.tagName.toLowerCase() !== 'button') {
          this.renderer.setProperty(element, 'readOnly', true);
        } else {
          this.renderer.setProperty(element, 'disabled', true);
        }
        this.renderer.addClass(element, 'tip-lock-protected-readonly');
        break;
        
      case 'hide':
        this.renderer.setStyle(element, 'display', 'none');
        this.renderer.addClass(element, 'tip-lock-protected-hidden');
        break;
    }

    // Add lock tooltip if enabled
    if (this.showLockTooltip && lockStatus) {
      const lockerName = lockStatus.lockedByName || lockStatus.lockedBy || 'Another user';
      const tooltipText = `This field is locked by ${lockerName}`;
      this.renderer.setAttribute(element, 'title', tooltipText);
    }

    // Add visual indicator class
    this.renderer.addClass(element, 'tip-lock-protected');
  }

  private removeProtection(): void {
    const element = this.elementRef.nativeElement;

    // Restore original state
    switch (this.protectionMode) {
      case 'disable':
        this.renderer.setProperty(element, 'disabled', this.originalState.disabled || false);
        this.renderer.removeClass(element, 'tip-lock-protected-disabled');
        break;
        
      case 'readonly':
        if (element.type !== 'button' && element.tagName.toLowerCase() !== 'button') {
          this.renderer.setProperty(element, 'readOnly', this.originalState.readonly || false);
        } else {
          this.renderer.setProperty(element, 'disabled', this.originalState.disabled || false);
        }
        this.renderer.removeClass(element, 'tip-lock-protected-readonly');
        break;
        
      case 'hide':
        this.renderer.setStyle(element, 'display', this.originalState.display || '');
        this.renderer.removeClass(element, 'tip-lock-protected-hidden');
        break;
    }

    // Restore original tooltip
    if (this.showLockTooltip) {
      if (this.originalState.title) {
        this.renderer.setAttribute(element, 'title', this.originalState.title);
      } else {
        this.renderer.removeAttribute(element, 'title');
      }
    }

    // Remove visual indicator class
    this.renderer.removeClass(element, 'tip-lock-protected');
  }

  private cleanup(): void {
    if (this.lockStatusSubscription) {
      this.lockStatusSubscription.unsubscribe();
    }

    // Restore original state when directive is destroyed
    this.removeProtection();
  }
}