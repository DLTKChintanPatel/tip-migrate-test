import { Injectable, NgZone, ApplicationRef, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { getIdleCallbackWindow, hasIdleCallback } from './window.interface';

/**
 * Service for optimizing change detection
 * Provides utilities for components using OnPush change detection strategy
 */
@Injectable({
  providedIn: 'root'
})
export class ChangeDetectionService implements OnDestroy {

  constructor(
    private ngZone: NgZone,
    private appRef: ApplicationRef
  ) {}

  /**
   * Run code outside Angular's change detection
   * Useful for operations that don't require UI updates
   * @param callback Function to run outside Angular
   */
  runOutsideAngular(callback: () => void): void {
    this.ngZone.runOutsideAngular(callback);
  }

  /**
   * Run code inside Angular's change detection zone
   * and optionally trigger application-wide change detection afterwards
   * 
   * When to use triggerChangeDetection:
   * - Set to true: When changes affect multiple components across the app
   * - Set to false (default): When changes only affect the current component
   *   and you'll use detectChanges() explicitly
   * 
   * @param callback Function to run inside Angular
   * @param triggerChangeDetection Whether to trigger application-wide change detection via appRef.tick() (default: false)
   *                               When false, you should call detectChanges() explicitly if needed
   */
  runInsideAngular(callback: () => void, triggerChangeDetection: boolean = false): void {
    this.ngZone.run(() => {
      callback();
      
      // Only trigger change detection if explicitly requested
      // This will run appRef.tick() which performs full app change detection
      // In most cases, component-level change detection with detectChanges() is preferred
      if (triggerChangeDetection) {
        this.appRef.tick();
      }
    });
  }

  /**
   * Manually trigger change detection for a component
   * Enhanced with component destruction check and error handling
   * 
   * @param cdr ChangeDetectorRef from component
   * @param isDestroyed Optional flag indicating if component is destroyed
   * @param componentName Optional name for error logging context
   * @returns true if change detection was triggered, false otherwise
   */
  detectChanges(
    cdr: ChangeDetectorRef, 
    isDestroyed: boolean = false,
    componentName: string = 'unknown'
  ): boolean {
    // Skip if component is destroyed or no ChangeDetectorRef provided
    if (isDestroyed || !cdr) {
      return false;
    }
    
    try {
      cdr.detectChanges();
      return true;
    } catch (error) {
      console.error(`Error during change detection in ${componentName}:`, error);
      return false;
    }
  }

  /**
   * Mark a component for check during next change detection cycle
   * Less aggressive than detectChanges()
   * @param cdr ChangeDetectorRef from component
   */
  markForCheck(cdr: ChangeDetectorRef): void {
    if (cdr) {
      cdr.markForCheck();
    }
  }

  /**
   * Detach a component from change detection
   * Use for components that rarely change
   * @param cdr ChangeDetectorRef from component
   */
  detach(cdr: ChangeDetectorRef): void {
    if (cdr) {
      cdr.detach();
    }
  }

  /**
   * Reattach a component to change detection
   * Use after detach() when updates are needed
   * @param cdr ChangeDetectorRef from component
   */
  reattach(cdr: ChangeDetectorRef): void {
    if (cdr) {
      cdr.reattach();
    }
  }

  /**
   * Optimize heavy operations with detach/reattach pattern
   * Protected with try/finally to ensure components are never left detached
   * @param cdr ChangeDetectorRef from component
   * @param callback Function containing heavy operations
   * @param detectChanges Whether to call detectChanges after reattaching (default: true)
   * @param errorCallback Optional callback to handle errors (prevents re-throwing)
   */
  optimizedOperation(
    cdr: ChangeDetectorRef, 
    callback: () => void, 
    detectChanges: boolean = true,
    errorCallback?: (error: any) => void
  ): void {
    if (!cdr) {
      // If no change detector provided, just run the callback
      try {
        callback();
      } catch (error) {
        if (errorCallback) {
          errorCallback(error);
        } else {
          console.error('Error during optimized operation:', error);
          // Without errorCallback, we still have to rethrow
          throw error;
        }
      }
      return;
    }
    
    let wasDetached = false;
    
    try {
      // Detach from change detection during operation
      cdr.detach();
      wasDetached = true;
      
      // Execute the callback
      callback();
    } catch (error) {
      // Log any errors but don't break the application
      console.error('Error during optimized operation:', error);
      
      // Call error callback if provided, otherwise rethrow
      if (errorCallback) {
        errorCallback(error);
      } else {
        // Re-throw the error so caller can handle it
        throw error;
      }
    } finally {
      // Ensure we always reattach the component, even if there was an error
      if (wasDetached) {
        // Reattach to change detection
        cdr.reattach();
        
        // Optionally trigger change detection
        if (detectChanges) {
          try {
            cdr.detectChanges();
          } catch (cdError) {
            console.error('Error during change detection:', cdError);
          }
        }
      }
    }
  }

  // Idle callback registry to track all active callbacks
  private static readonly activeIdleCallbacks = new Map<number, {
    cancelled: boolean, 
    timeoutId: number | null,
    registered: number, // timestamp for leak detection
  }>();
  
  // Optional timeout to cleanup stale callbacks (every 30 seconds)
  private static idleCallbackCleanupInterval: number | null = null;
  
  // Set up automatic cleanup for stale idle callbacks
  private setupIdleCallbackCleanup(): void {
    if (ChangeDetectionService.idleCallbackCleanupInterval === null && typeof window !== 'undefined') {
      ChangeDetectionService.idleCallbackCleanupInterval = window.setInterval(() => {
        const now = Date.now();
        const staleThreshold = 10000; // 10 seconds
        
        // Check for and cancel stale idle callbacks
        ChangeDetectionService.activeIdleCallbacks.forEach((data, id) => {
          if (now - data.registered > staleThreshold) {
            try {
              if (hasIdleCallback()) {
                const idleCallbackWindow = getIdleCallbackWindow();
                if (idleCallbackWindow) {
                  idleCallbackWindow.cancelIdleCallback(id);
                }
              }
              
              if (data.timeoutId !== null) {
                window.clearTimeout(data.timeoutId);
              }
            } catch (err) {
              // Ignore errors for stale callbacks
            }
            ChangeDetectionService.activeIdleCallbacks.delete(id);
          }
        });
      }, 30000); // Run every 30 seconds
    }
  }
  
  /**
   * Schedule component updates during browser idle periods
   * @param callback Function to run during idle time
   * @param timeout Optional timeout in ms (in case idle callback never triggers)
   * @returns A function that cancels the scheduled operation when called
   */
  scheduleIdleOperation(callback: () => void, timeout: number = 2000): () => void {
    // Initialize cleanup manager if not already done
    this.setupIdleCallbackCleanup();
    
    // Create variables to track cleanup state
    let idleCallbackId: number | null = null;
    let timeoutId: number | null = null;
    
    // Run outside Angular's zone to avoid triggering change detection
    this.runOutsideAngular(() => {
      if (hasIdleCallback()) {
        const idleCallbackWindow = getIdleCallbackWindow();
        if (idleCallbackWindow) {
          // Request idle callback with safety wrapper
          idleCallbackId = idleCallbackWindow.requestIdleCallback(
            (deadline) => {
              // Skip if callback has been marked as cancelled
              if (idleCallbackId !== null && 
                  ChangeDetectionService.activeIdleCallbacks.has(idleCallbackId) &&
                  ChangeDetectionService.activeIdleCallbacks.get(idleCallbackId)!.cancelled) {
                return;
              }
              
              // Remove from registry
              if (idleCallbackId !== null) {
                ChangeDetectionService.activeIdleCallbacks.delete(idleCallbackId);
              }
              
              try {
                // Execute callback
                callback();
              } catch (err) {
                console.error('Error in idle callback:', err);
              }
            }, 
            { timeout }
          );
          
          // Register in global tracking
          if (idleCallbackId) {
            ChangeDetectionService.activeIdleCallbacks.set(idleCallbackId, {
              cancelled: false,
              timeoutId: null,
              registered: Date.now(),
            });
          }
        }
      } else {
        // Fallback for browsers without requestIdleCallback
        timeoutId = window.setTimeout(() => {
          // Clear registry entry
          if (idleCallbackId !== null) {
            ChangeDetectionService.activeIdleCallbacks.delete(idleCallbackId);
          }
          
          try {
            // Execute callback
            callback();
          } catch (err) {
            console.error('Error in setTimeout fallback:', err);
          }
        }, 50);
        
        // Register in global tracking (assign a fake ID for timeout-based callbacks)
        idleCallbackId = timeoutId;
        if (idleCallbackId) {
          ChangeDetectionService.activeIdleCallbacks.set(idleCallbackId, {
            cancelled: false,
            timeoutId: timeoutId,
            registered: Date.now(),
          });
        }
      }
    });
    
    // Return cleanup function
    return () => {
      if (idleCallbackId === null) return;
      
      // Mark as cancelled in registry
      const entry = ChangeDetectionService.activeIdleCallbacks.get(idleCallbackId);
      if (entry) {
        entry.cancelled = true;
        
        // Clean up idle callback if it exists
        if (hasIdleCallback()) {
          const idleCallbackWindow = getIdleCallbackWindow();
          if (idleCallbackWindow) {
            idleCallbackWindow.cancelIdleCallback(idleCallbackId);
          }
        }
        
        // Clean up timeout fallback if it exists
        if (entry.timeoutId !== null) {
          window.clearTimeout(entry.timeoutId);
          entry.timeoutId = null;
        }
        
        // Remove from registry
        ChangeDetectionService.activeIdleCallbacks.delete(idleCallbackId);
      }
      
      idleCallbackId = null;
    };
  }
  
  // Track instance-specific timers and resources
  private instanceTimers: number[] = [];
  
  /**
   * Implement OnDestroy to clear instance resources and cleanup interval when the service is destroyed
   */
  ngOnDestroy(): void {
    // Clear instance-specific timers
    if (this.instanceTimers.length > 0) {
      this.instanceTimers.forEach(timerId => {
        if (typeof window !== 'undefined') {
          window.clearTimeout(timerId);
        }
      });
      this.instanceTimers = [];
    }
    
    // Call the static cleanup method to ensure all shared resources are released
    ChangeDetectionService.cleanupAllPendingOperations();
  }

  /**
   * Static cleanup method to cancel all pending operations
   * Call this when the application is shutting down
   */
  public static cleanupAllPendingOperations(): void {
    // Cancel all registered idle callbacks
    if (hasIdleCallback()) {
      const idleCallbackWindow = getIdleCallbackWindow();
      if (idleCallbackWindow) {
        ChangeDetectionService.activeIdleCallbacks.forEach((data, id) => {
          try {
            idleCallbackWindow.cancelIdleCallback(id);
            
            if (data.timeoutId !== null) {
              window.clearTimeout(data.timeoutId);
            }
          } catch (err) {
            // Ignore errors during cleanup
          }
        });
      }
    } else {
      // Fallback for browsers without requestIdleCallback
      ChangeDetectionService.activeIdleCallbacks.forEach((data) => {
        if (data.timeoutId !== null) {
          try {
            window.clearTimeout(data.timeoutId);
          } catch (err) {
            // Ignore errors during cleanup
          }
        }
      });
    }
    
    // Clear the registry
    ChangeDetectionService.activeIdleCallbacks.clear();
    
    // Clear the cleanup interval
    if (ChangeDetectionService.idleCallbackCleanupInterval !== null && typeof window !== 'undefined') {
      window.clearInterval(ChangeDetectionService.idleCallbackCleanupInterval);
      ChangeDetectionService.idleCallbackCleanupInterval = null;
    }
  }
}