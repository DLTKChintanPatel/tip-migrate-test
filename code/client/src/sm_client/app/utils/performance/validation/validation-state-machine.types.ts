/**
 * Types for the ValidationStateMachineService
 * 
 * This file defines the interfaces and types used by the validation state machine,
 * which provides a consistent way to handle input validation with proper
 * handling of race conditions between blur and debounced input events.
 */

/**
 * Possible states in the validation state machine
 */
export enum ValidationState {
  /**
   * No validation in progress
   */
  IDLE = 'idle',
  
  /**
   * User is typing and debounced input events are being processed
   */
  TYPING = 'typing',
  
  /**
   * Blur event occurred while typing, waiting for debounced input to complete
   */
  BLUR_PENDING = 'blur_pending',
  
  /**
   * Currently performing validation
   */
  VALIDATING = 'validating'
}

/**
 * Configuration options for creating a validation controller
 */
export interface ValidationControllerOptions<T> {
  /**
   * Function to perform full validation (typically on blur)
   * @param value The value to validate
   */
  onBlurValidation: (value: T) => void;
  
  /**
   * Function to perform lightweight validation (typically during typing)
   * @param value The value to validate
   */
  onLightweightValidation: (value: T) => void;
  
  /**
   * Optional debounce time in milliseconds (default: 300)
   */
  debounceTime?: number;
  
  /**
   * Optional safety margin in milliseconds to add to debounce time (default: 50)
   * This ensures timeout exceeds the debounce time even if it changes
   */
  safetyMargin?: number;
  
  /**
   * Optional state timeout in milliseconds (default: 1000)
   * Controls how long to wait before resetting a stuck state machine
   * Use a higher value for complex validation operations
   */
  stateTimeout?: number;
  
  /**
   * Optional function to log state transitions (useful for debugging)
   * @param fromState Previous state
   * @param toState New state
   * @param reason Reason for the transition
   */
  onStateTransition?: (fromState: ValidationState, toState: ValidationState, reason: string) => void;
  
  /**
   * Optional context name for logging
   */
  contextName?: string;
  
  /**
   * Optional callback when controller is destroyed
   * Used by ValidationStateMachineService for cleanup
   */
  onDestroy?: (controller: ValidationController<T>) => void;
}

/**
 * Queue item for validation operations
 */
export interface ValidationQueueItem<T> {
  /**
   * Whether the validation is from a blur event
   */
  isFromBlur: boolean;
  
  /**
   * The value to validate
   */
  value: T;
}

/**
 * Controller for managing input validation with proper handling of
 * race conditions between blur and debounced input events
 */
export interface ValidationController<T> {
  /**
   * Handle a blur event
   * @param value The current input value
   */
  handleBlur(value: T): void;
  
  /**
   * Handle a debounced input event
   * @param value The new input value
   */
  handleInput(value: T): void;
  
  /**
   * Get the current validation state
   */
  getCurrentState(): ValidationState;
  
  /**
   * Clean up resources (call in ngOnDestroy)
   */
  destroy(): void;
}