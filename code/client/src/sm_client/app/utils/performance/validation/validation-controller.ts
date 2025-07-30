import { ValidationController, ValidationControllerOptions, ValidationQueueItem, ValidationState } from './validation-state-machine.types';

/**
 * Implementation of ValidationController that manages the validation state machine
 * Handles race conditions between blur and debounced input events
 */
export class ValidationControllerImpl<T> implements ValidationController<T> {
  // Current state of the validation state machine
  private state: ValidationState = ValidationState.IDLE;
  
  // Queue for pending validation operations
  private validationQueue: ValidationQueueItem<T>[] = [];
  
  // Reference to the timeout for cleanup
  private stateTimeoutId: number | null = null;
  
  // Flag to track controller destruction
  private isDestroyed = false;
  
  // Default timeout constants
  private readonly DEFAULT_DEBOUNCE_TIME = 300;
  private readonly DEFAULT_SAFETY_MARGIN = 50;
  private readonly DEFAULT_STATE_TIMEOUT = 1000; // Max time to wait for state transitions
  
  // Configuration options
  private readonly onBlurValidation: (value: T) => void;
  private readonly onLightweightValidation: (value: T) => void;
  private readonly debounceTime: number;
  private readonly safetyMargin: number;
  private readonly stateTimeout: number;
  private readonly contextName: string;
  private readonly onStateTransition?: (fromState: ValidationState, toState: ValidationState, reason: string) => void;
  private readonly onDestroyCallback?: (controller: ValidationController<T>) => void;
  
  /**
   * Creates a new ValidationControllerImpl
   * @param options Configuration options
   */
  constructor(options: ValidationControllerOptions<T>) {
    this.onBlurValidation = options.onBlurValidation;
    this.onLightweightValidation = options.onLightweightValidation;
    this.debounceTime = options.debounceTime ?? this.DEFAULT_DEBOUNCE_TIME;
    this.safetyMargin = options.safetyMargin ?? this.DEFAULT_SAFETY_MARGIN;
    this.stateTimeout = options.stateTimeout ?? this.DEFAULT_STATE_TIMEOUT;
    this.onStateTransition = options.onStateTransition;
    this.contextName = options.contextName ?? 'ValidationController';
    this.onDestroyCallback = options.onDestroy;
    
    // Validate timeout values to ensure they're reasonable
    if (this.stateTimeout < 100) {
      console.warn(`[${this.contextName}] stateTimeout (${this.stateTimeout}ms) is very low, which may cause state machine issues. Using default ${this.DEFAULT_STATE_TIMEOUT}ms instead.`);
      this.stateTimeout = this.DEFAULT_STATE_TIMEOUT;
    }
  }
  
  /**
   * Handle a blur event
   * @param value The current input value
   */
  public handleBlur(value: T): void {
    if (this.isDestroyed) {
      return;
    }
    
    // Enqueue the blur validation
    this.enqueueValidation(true, value);
  }
  
  /**
   * Handle a debounced input event
   * @param value The new input value
   */
  public handleInput(value: T): void {
    if (this.isDestroyed) {
      return;
    }
    
    // Enqueue the input validation
    this.enqueueValidation(false, value);
  }
  
  /**
   * Get the current validation state
   */
  public getCurrentState(): ValidationState {
    return this.state;
  }
  
  /**
   * Clean up resources (call in ngOnDestroy)
   */
  public destroy(): void {
    // If already destroyed, skip
    if (this.isDestroyed) {
      return;
    }
    
    // Set destroyed flag first to prevent further operations
    this.isDestroyed = true;
    
    // Clear any pending timeouts
    if (this.stateTimeoutId !== null) {
      try {
        clearTimeout(this.stateTimeoutId);
      } catch (error) {
        console.warn(`[${this.contextName}] Error clearing timeout during controller destruction:`, error);
      }
      this.stateTimeoutId = null;
    }
    
    // Clear the validation queue
    this.validationQueue = [];
    
    // Reset state to IDLE
    this.state = ValidationState.IDLE;
    
    // Notify service of destruction if callback provided
    if (this.onDestroyCallback) {
      try {
        this.onDestroyCallback(this);
      } catch (error) {
        console.warn(`[${this.contextName}] Error calling onDestroy callback:`, error);
      }
    }
  }
  
  /**
   * Adds a validation request to the queue and processes it based on the current state
   * @param isFromBlur Whether validation is from blur event
   * @param value Current input value
   * @private
   */
  private enqueueValidation(isFromBlur: boolean, value: T): void {
    // Add to queue
    this.validationQueue.push({ isFromBlur, value });
    
    // Process queue based on current state
    this.processValidationQueue();
  }
  
  /**
   * Processes the validation queue according to the state machine
   * @private
   */
  private processValidationQueue(): void {
    // If no items in queue, nothing to do
    if (this.validationQueue.length === 0) {
      return;
    }
    
    // Process based on current state
    switch (this.state) {
      case ValidationState.IDLE:
        // Process next item immediately
        this.processNextValidation();
        break;
        
      case ValidationState.TYPING:
        if (this.validationQueue.some(item => item.isFromBlur)) {
          // If there's a blur event in queue, transition to BLUR_PENDING
          this.transitionState(ValidationState.BLUR_PENDING, 'Blur event received while typing');
        }
        // Otherwise stay in TYPING state and wait for debounce to finish
        break;
        
      case ValidationState.BLUR_PENDING:
      case ValidationState.VALIDATING:
        // Already waiting for pending operations, no action needed
        break;
    }
  }
  
  /**
   * Processes the next validation in the queue
   * @private
   */
  private processNextValidation(): void {
    if (this.isDestroyed) {
      return;
    }
    
    // No items to process
    if (this.validationQueue.length === 0) {
      this.transitionState(ValidationState.IDLE, 'Queue empty');
      return;
    }
    
    // Get next item from queue
    const nextItem = this.validationQueue.shift();
    if (!nextItem) {
      this.transitionState(ValidationState.IDLE, 'No valid item found in queue');
      return;
    }
    
    // Update state
    this.transitionState(ValidationState.VALIDATING, 
      `Processing ${nextItem.isFromBlur ? 'blur' : 'input'} validation`);
    
    try {
      // Perform validation based on source
      if (nextItem.isFromBlur) {
        // Full validation for blur events
        this.onBlurValidation(nextItem.value);
      } else {
        // Lightweight validation for typing
        this.onLightweightValidation(nextItem.value);
      }
    } catch (error) {
      console.error(`[${this.contextName}] Error during validation:`, error);
    }
    
    // After validation, process any remaining items or return to IDLE
    // Use timeout to avoid deep call stack
    setTimeout(() => {
      if (this.isDestroyed) {
        return;
      }
      
      if (this.validationQueue.length > 0) {
        // Process next item
        this.processNextValidation();
      } else {
        // Return to IDLE state
        this.transitionState(ValidationState.IDLE, 'Queue processing complete');
      }
    }, 0);
  }
  
  /**
   * Transitions the state machine to a new state
   * @param newState The state to transition to
   * @param reason Reason for the transition (for logging)
   * @private
   */
  private transitionState(newState: ValidationState, reason: string): void {
    if (this.isDestroyed) {
      return;
    }
    
    // Clear any pending timeouts
    if (this.stateTimeoutId !== null) {
      clearTimeout(this.stateTimeoutId);
      this.stateTimeoutId = null;
    }
    
    // Log state transition if callback provided
    if (this.onStateTransition) {
      this.onStateTransition(this.state, newState, reason);
    }
    
    // Store previous state for special handling
    const oldState = this.state;
    
    // Update state
    this.state = newState;
    
    // Set safety timeout for states that might get stuck
    if (newState !== ValidationState.IDLE) {
      this.stateTimeoutId = window.setTimeout(() => {
        if (this.isDestroyed) {
          return;
        }
        
        console.warn(`[${this.contextName}] Validation state machine timeout in state: ${newState}. Resetting to IDLE. Consider increasing stateTimeout if this occurs frequently with complex validation.`);
        
        // Log state transition if callback provided
        if (this.onStateTransition) {
          this.onStateTransition(newState, ValidationState.IDLE, 'State timeout');
        }
        
        this.state = ValidationState.IDLE;
        this.stateTimeoutId = null;
        
        // Process any pending validations
        this.processValidationQueue();
      }, this.stateTimeout);
    }
    
    // Special handling for BLUR_PENDING
    if (newState === ValidationState.BLUR_PENDING) {
      // Wait for debounce time plus safety margin before processing
      const timeoutDuration = this.debounceTime + this.safetyMargin;
      this.stateTimeoutId = window.setTimeout(() => {
        if (this.isDestroyed) {
          return;
        }
        
        this.processNextValidation();
      }, timeoutDuration);
    }
    
    // Special handling when transitioning from TYPING to VALIDATING
    // which happens when debounced input is finalized
    if (oldState === ValidationState.TYPING && newState === ValidationState.VALIDATING) {
      // If there's a blur event waiting in the queue, transition to BLUR_PENDING after
      // we've finished the current validation
      const hasBlurEvent = this.validationQueue.some(item => item.isFromBlur);
      if (hasBlurEvent) {
        // After this validation, process the blur event
        setTimeout(() => {
          if (this.isDestroyed || this.state !== ValidationState.IDLE) {
            return;
          }
          
          this.transitionState(ValidationState.BLUR_PENDING, 'Processing queued blur after typing validation');
        }, 0);
      }
    }
  }
}