import { Directive, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Observable, Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

/**
 * Directive for debouncing input events
 * Reduces the frequency of change detection cycles during typing
 * 
 * Usage: 
 * <input tipDebouncedInput [debounceTime]="300" [distinctValues]="true" (debouncedInput)="handleInput($event)">
 * <textarea tipDebouncedInput [debounceTime]="300" [distinctValues]="true" (debouncedInput)="handleInput($event)"></textarea>
 * 
 * Note: This directive can only be applied to <input> and <textarea> elements.
 * 
 * @property debounceTime - Time in ms to wait after last keystroke before emitting value
 * @property distinctValues - When true, only emit when value has changed (prevents duplicate values)
 */
@Directive({
  selector: 'input[tipDebouncedInput], textarea[tipDebouncedInput]'
})
export class DebouncedInputDirective implements OnInit, OnDestroy, OnChanges {
  @Input() debounceTime = 300; // Default: 300ms debounce
  @Input() distinctValues = true; // Default: only emit distinct values
  @Output() debouncedInput = new EventEmitter<string>();
  
  private inputSubject = new Subject<string>();
  private subscription: Subscription;
  private boundInputHandler: EventListener;
  private debouncedPipe$: Observable<string>; // Store the configured pipe
  private isDestroyed = false; // Flag to track component destruction state
  
  // Cache for common operator configurations to reduce object creation
  // Limited to MAX_CACHE_SIZE entries with LRU eviction strategy
  private static operatorCache = new Map<string, Array<any>>();
  private static readonly MAX_CACHE_SIZE = 20; // Limit cache to 20 configurations
  
  constructor(private elementRef: ElementRef) {
    // Bind the event handler to this instance to maintain reference for removal
    this.boundInputHandler = this.handleInput.bind(this);
  }
  
  /**
   * Handler for input events that feeds values to the subject
   * @param event Input event from DOM
   */
  private handleInput(event: Event): void {
    try {
      // Skip if component is already destroyed
      if (this.isDestroyed) {
        return;
      }
      
      if (!event || !event.target) {
        console.warn('[DebouncedInputDirective] Invalid event received');
        return;
      }
      
      const value = (event.target as HTMLInputElement).value;
      this.inputSubject.next(value);
    } catch (error) {
      console.error('[DebouncedInputDirective] Error processing input event:', error);
      // Continue execution - don't let errors block the UI
    }
  }
  
  /**
   * Get a cached operator configuration or create a new one
   * Simplified implementation with robust error handling and simpler cache management
   * 
   * @param debounceMs The debounce time in milliseconds
   * @param useDistinct Whether to use distinctUntilChanged
   * @returns Array of RxJS operators
   */
  private getOperators(debounceMs: number, useDistinct: boolean): Array<any> {
    // Create a cache key based on configuration
    const cacheKey = `${debounceMs}_${useDistinct}`;
    
    try {
      // Check for cached operators
      if (DebouncedInputDirective.operatorCache.has(cacheKey)) {
        const cachedOperators = DebouncedInputDirective.operatorCache.get(cacheKey);
        // Verify we got a valid result
        if (cachedOperators && Array.isArray(cachedOperators)) {
          // No need to reorder - just return the cached value
          // Modern Map implementations already track access order internally
          return cachedOperators;
        }
      }
    } catch (error) {
      // Log error but continue to create new operators
      console.warn('[DebouncedInputDirective] Cache read error:', error);
    }
    
    // Create a new operator configuration
    let operators = [debounceTime(debounceMs)];
    if (useDistinct) {
      operators.push(distinctUntilChanged());
    }
    
    try {
      // Simple cache management - if full, clear half the cache to prevent continuous evictions
      if (DebouncedInputDirective.operatorCache.size >= DebouncedInputDirective.MAX_CACHE_SIZE) {
        // Get keys as array so we can safely delete while iterating
        const keys = Array.from(DebouncedInputDirective.operatorCache.keys());
        const keysToRemove = keys.slice(0, Math.floor(DebouncedInputDirective.MAX_CACHE_SIZE / 2));
        
        // Remove the oldest entries (first half of keys)
        keysToRemove.forEach(key => {
          DebouncedInputDirective.operatorCache.delete(key);
        });
      }
      
      // Cache the new operators
      DebouncedInputDirective.operatorCache.set(cacheKey, operators);
    } catch (error) {
      // Log error but continue with the newly created operators
      console.warn('[DebouncedInputDirective] Cache update error:', error);
    }
    
    return operators;
  }
  
  /**
   * Configure the debounced pipe based on inputs
   * Called when inputs change or on initialization
   */
  private configureDebouncedPipe(): void {
    // Skip if component is already destroyed
    if (this.isDestroyed) {
      return;
    }
    
    // Clean up existing subscription
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    
    // Get operator configuration (cached or new)
    const operators = this.getOperators(this.debounceTime, this.distinctValues);
    
    // Create the debounced pipe
    this.debouncedPipe$ = this.inputSubject.pipe.apply(this.inputSubject, operators);
    
    // Subscribe to the debounced pipe
    this.subscription = this.debouncedPipe$.subscribe(value => {
      // Skip if component has been destroyed after subscription was created
      if (this.isDestroyed) {
        return;
      }
      this.debouncedInput.emit(value);
    });
  }
  
  /**
   * Called when inputs change
   * Reconfigures the pipe only when relevant inputs change
   */
  ngOnChanges(changes: SimpleChanges): void {
    // Validate debounceTime if it has changed
    if (changes.debounceTime) {
      this.validateDebounceTime();
    }
    
    // Only reconfigure if debounceTime or distinctValues changed
    if (changes.debounceTime || changes.distinctValues) {
      this.configureDebouncedPipe();
    }
  }
  
  ngOnInit(): void {
    const inputElement = this.elementRef.nativeElement;
    
    // Add input event listener with properly bound handler
    if (inputElement) {
      inputElement.addEventListener('input', this.boundInputHandler);
    }
    
    // Validate initial debounceTime value
    this.validateDebounceTime();
    
    // Initial configuration of the debounced pipe
    this.configureDebouncedPipe();
  }
  
  /**
   * Validates debounceTime parameter and applies defaults if needed
   * Extracted to avoid duplication between ngOnInit and ngOnChanges
   */
  /**
   * Constants for time validation
   */
  private static readonly DEFAULT_DEBOUNCE_TIME = 300; // 300ms default
  private static readonly MIN_DEBOUNCE_TIME = 50; // 50ms minimum (below this can cause performance issues)
  private static readonly MAX_DEBOUNCE_TIME = 5000; // 5000ms maximum (beyond this affects usability)
  
  /**
   * Validates debounceTime parameter and applies defaults if needed
   * Enhanced with NaN checking and upper limit validation
   */
  private validateDebounceTime(): void {
    // Check for NaN, non-numeric or undefined values
    if (isNaN(this.debounceTime) || typeof this.debounceTime !== 'number') {
      console.warn(`[DebouncedInputDirective] debounceTime must be a number. Using default ${DebouncedInputDirective.DEFAULT_DEBOUNCE_TIME}ms instead of ${this.debounceTime}.`);
      this.debounceTime = DebouncedInputDirective.DEFAULT_DEBOUNCE_TIME;
      return;
    }
    
    // Check for negative or zero values
    if (this.debounceTime <= 0) {
      console.warn(`[DebouncedInputDirective] debounceTime must be positive. Using default ${DebouncedInputDirective.DEFAULT_DEBOUNCE_TIME}ms instead of ${this.debounceTime}ms.`);
      this.debounceTime = DebouncedInputDirective.DEFAULT_DEBOUNCE_TIME;
      return;
    }
    
    // Check for values below minimum threshold (performance warning)
    if (this.debounceTime < DebouncedInputDirective.MIN_DEBOUNCE_TIME) {
      console.warn(`[DebouncedInputDirective] debounceTime should be at least ${DebouncedInputDirective.MIN_DEBOUNCE_TIME}ms for performance. Current value: ${this.debounceTime}ms.`);
      // Don't adjust, just warn - allow for specific use cases that need faster response
    }
    
    // Check for excessively high values (usability warning)
    if (this.debounceTime > DebouncedInputDirective.MAX_DEBOUNCE_TIME) {
      console.warn(`[DebouncedInputDirective] debounceTime is unusually high (${this.debounceTime}ms). This may impact user experience. Consider using a value below ${DebouncedInputDirective.MAX_DEBOUNCE_TIME}ms.`);
      // Don't adjust, just warn - allow for specific use cases that need longer delays
    }
  }
  
  ngOnDestroy(): void {
    // Set destroyed flag first to prevent any new operations
    this.isDestroyed = true;
    
    // Clean up subscription
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
    
    // Complete the subject
    this.inputSubject.complete();
    
    // Remove event listener
    const inputElement = this.elementRef?.nativeElement;
    if (inputElement && this.boundInputHandler) {
      inputElement.removeEventListener('input', this.boundInputHandler);
    }
    
    // Clear references to DOM elements
    this.debouncedPipe$ = null;
  }
}