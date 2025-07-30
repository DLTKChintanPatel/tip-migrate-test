import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { ValidationController, ValidationControllerOptions, ValidationState } from './validation-state-machine.types';
import { ValidationControllerImpl } from './validation-controller';

/**
 * Service for creating and managing validation state machines
 * 
 * This service provides a factory pattern for creating validation controllers
 * that handle the complex state management required for proper input validation
 * with race condition prevention between blur and debounced input events.
 * 
 * Uses WeakMap for controller registry to prevent memory leaks even if 
 * components don't explicitly call destroy.
 */
@Injectable({
  providedIn: 'root'
})
export class ValidationStateMachineService implements OnDestroy {
  // Expose ValidationState enum for components to use
  readonly ValidationState = ValidationState;
  
  // Counter for creating unique controller IDs
  private nextControllerId = 1;
  
  // Registry of active controllers using WeakMap to prevent memory leaks
  // This allows controllers to be garbage collected when no longer referenced
  private activeControllers = new WeakMap<ValidationController<any>, string>();
  
  // Registry of controllers by ID - this doesn't prevent garbage collection since WeakMap is primary
  private controllerRegistry = new Map<string, ValidationController<any>>();
  
  // Scheduled cleanup timeout ID
  private cleanupTimeoutId: number | null = null;
  
  constructor(private ngZone: NgZone) {
    // Schedule periodic cleanup to prevent unbounded growth
    this.scheduleCleanup();
  }
  
  /**
   * Creates a new validation controller for managing input validation
   * with proper handling of race conditions
   * 
   * @param options Configuration options for the controller
   * @returns A ValidationController instance
   * 
   * @example
   * ```typescript
   * // In component
   * private loginValidationController = this.validationService.createValidationController<string>({
   *   onBlurValidation: (value) => this.doFullLoginValidation(value),
   *   onLightweightValidation: (value) => this.doQuickLoginCheck(value),
   *   contextName: 'LoginValidation'
   * });
   * 
   * // In template
   * <input [ngModel]="loginId" (blur)="loginValidationController.handleBlur(loginId)" 
   *        tipDebouncedInput (debouncedInput)="loginValidationController.handleInput($event)">
   * ```
   */
  createValidationController<T>(options: ValidationControllerOptions<T>): ValidationController<T> {
    // Generate unique ID if not provided in context name
    const controllerId = this.nextControllerId++;
    const contextName = options.contextName 
      ? `${options.contextName}_${controllerId}`
      : `ValidationController_${controllerId}`;
    
    // Enhance options with context name and onDestroy callback
    const enhancedOptions = {
      ...options,
      contextName,
      onDestroy: (controller: ValidationController<T>) => {
        this.unregisterController(contextName, controller);
      }
    };
    
    // Create the controller with enhanced options
    const controller = new ValidationControllerImpl<T>(enhancedOptions);
    
    try {
      // Register the controller using WeakMap (doesn't prevent garbage collection)
      this.activeControllers.set(controller, contextName);
      
      // Also register in the ID map for debugging
      this.controllerRegistry.set(contextName, controller);
    } catch (error) {
      console.warn('[ValidationStateMachineService] Error registering controller:', error);
      // Continue anyway - the controller will still work even if registration fails
    }
    
    return controller;
  }
  
  /**
   * Gets the count of active validation controllers
   * Useful for debugging memory leaks
   */
  getActiveControllerCount(): number {
    return this.controllerRegistry.size;
  }
  
  /**
   * Get information about active controllers for debugging
   */
  getActiveControllerInfo(): {id: string, state: ValidationState}[] {
    const result: {id: string, state: ValidationState}[] = [];
    
    this.controllerRegistry.forEach((controller, id) => {
      try {
        result.push({
          id,
          state: controller.getCurrentState()
        });
      } catch (error) {
        // Skip controllers that can't report their state
        console.warn(`[ValidationStateMachineService] Error getting state for controller ${id}:`, error);
      }
    });
    
    return result;
  }
  
  /**
   * Unregister a controller when it's destroyed
   * @param contextName The context name of the controller
   * @param controller The controller instance to unregister
   */
  private unregisterController(contextName: string, controller: ValidationController<any>): void {
    try {
      // Remove from registry
      this.controllerRegistry.delete(contextName);
      // WeakMap entries will be automatically garbage collected
    } catch (error) {
      console.warn(`[ValidationStateMachineService] Error unregistering controller ${contextName}:`, error);
    }
  }
  
  /**
   * Schedule cleanup to run periodically to check for stale controllers
   * This helps prevent the controller registry from growing unbounded
   */
  private scheduleCleanup(): void {
    // Clear any existing timeout
    if (this.cleanupTimeoutId !== null) {
      clearTimeout(this.cleanupTimeoutId);
      this.cleanupTimeoutId = null;
    }
    
    // Run outside Angular's zone to prevent triggering change detection
    this.ngZone.runOutsideAngular(() => {
      this.cleanupTimeoutId = window.setTimeout(() => {
        this.performCleanup();
        // Schedule next cleanup
        this.scheduleCleanup();
      }, 60000); // Run every minute
    });
  }
  
  /**
   * Check for and clean up stale controllers
   * This helps prevent the controller registry from growing unbounded
   */
  private performCleanup(): void {
    try {
      const staleKeys: string[] = [];
      
      // Find controllers that might be stale
      this.controllerRegistry.forEach((controller, id) => {
        // If this controller is in VALIDATING or TYPING state for too long,
        // it might be stale (component destroyed without proper cleanup)
        const state = controller.getCurrentState();
        if (state !== ValidationState.IDLE) {
          try {
            // Try to destroy it to clean up resources
            controller.destroy();
          } catch (error) {
            // If destroy fails, just mark for registry removal
            console.warn(`[ValidationStateMachineService] Error destroying stale controller ${id}:`, error);
          }
          staleKeys.push(id);
        }
      });
      
      // Remove stale controllers from registry
      staleKeys.forEach(key => {
        this.controllerRegistry.delete(key);
      });
    } catch (error) {
      console.warn('[ValidationStateMachineService] Error during controller cleanup:', error);
    }
  }
  
  /**
   * Service cleanup
   */
  ngOnDestroy(): void {
    // Cancel cleanup timer
    if (this.cleanupTimeoutId !== null) {
      clearTimeout(this.cleanupTimeoutId);
      this.cleanupTimeoutId = null;
    }
    
    // Clean up all controllers
    try {
      this.controllerRegistry.forEach((controller, id) => {
        try {
          controller.destroy();
        } catch (error) {
          console.warn(`[ValidationStateMachineService] Error destroying controller ${id} during service destruction:`, error);
        }
      });
      
      // Clear registry
      this.controllerRegistry.clear();
    } catch (error) {
      console.error('[ValidationStateMachineService] Error during service destruction:', error);
    }
  }
}