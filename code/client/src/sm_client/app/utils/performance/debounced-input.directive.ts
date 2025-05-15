import { Directive, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

/**
 * Directive for debouncing input events
 * Reduces the frequency of change detection cycles during typing
 * 
 * Usage: 
 * <input tipDebouncedInput [debounceTime]="300" (debouncedInput)="handleInput($event)">
 */
@Directive({
  selector: '[tipDebouncedInput]'
})
export class DebouncedInputDirective implements OnInit, OnDestroy {
  @Input() debounceTime = 300; // Default: 300ms debounce
  @Output() debouncedInput = new EventEmitter<string>();
  
  private inputSubject = new Subject<string>();
  private subscription: Subscription;
  private boundInputHandler: EventListener;
  
  constructor(private elementRef: ElementRef) {
    // Bind the event handler to this instance to maintain reference for removal
    this.boundInputHandler = this.handleInput.bind(this);
  }
  
  /**
   * Handler for input events that feeds values to the subject
   * @param event Input event from DOM
   */
  private handleInput(event: Event): void {
    this.inputSubject.next((event.target as HTMLInputElement).value);
  }
  
  ngOnInit(): void {
    const inputElement = this.elementRef.nativeElement;
    
    // Add input event listener with properly bound handler
    if (inputElement) {
      inputElement.addEventListener('input', this.boundInputHandler);
    }
    
    // Subscribe to debounced inputs
    this.subscription = this.inputSubject.pipe(
      debounceTime(this.debounceTime),
      distinctUntilChanged()
    ).subscribe(value => {
      this.debouncedInput.emit(value);
    });
  }
  
  ngOnDestroy(): void {
    // Clean up subscription
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    
    // Complete the subject
    this.inputSubject.complete();
    
    // Remove event listener
    const inputElement = this.elementRef?.nativeElement;
    if (inputElement && this.boundInputHandler) {
      inputElement.removeEventListener('input', this.boundInputHandler);
    }
  }
}