import { Component, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { Observable, Subscription, Subject, Observer } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { SubSink } from './subsink';
import { ResourceAwareComponent } from './resource-aware.interface';
import { LoggingService } from '../performance/logging.service';

/**
 * BaseResourceComponent provides common functionality for components with built-in resource management
 * 
 * Features:
 * - Built-in subscription management with SubSink
 * - Timer and animation frame tracking for automatic cleanup
 * - Managed resource creation methods to prevent memory leaks
 * - Component destruction state tracking for race condition prevention
 * - Destruction subject for RxJS takeUntil pattern
 */
@Component({
  template: '',
  selector: 'base-resource-component'
})
export abstract class BaseResourceComponent implements OnInit, OnDestroy, ResourceAwareComponent {
  /**
   * Flag to track component destruction state
   * Used to prevent race conditions in async operations
   */
  isComponentDestroyed: boolean = false;
  
  /**
   * Subject that emits when the component is destroyed
   * Used with takeUntil operator for automatic subscription management
   */
  protected readonly destroy$ = new Subject<void>();
  
  /**
   * SubSink instance for subscription management
   */
  subscriptions: SubSink = new SubSink();
  
  /**
   * Array to track timer IDs
   */
  timers: number[] = [];
  
  /**
   * Array to track animation frame IDs
   */
  animationFrames: number[] = [];

  /**
   * Provides a default no-op logger when no logging service is injected
   */
  private get logger(): any {
    return this.loggingService || {
      error: () => {},
      warn: () => {},
      info: () => {},
      debug: () => {},
      trace: () => {}
    };
  }

  /**
   * Constructor with required ChangeDetectorRef and optional LoggingService
   */
  constructor(
    protected cdr: ChangeDetectorRef,
    private loggingService?: LoggingService
  ) {}
  
  /**
   * Initialize component
   * Override in derived classes
   */
  ngOnInit(): void {
    // Clear the destruction flag when component initializes
    this.isComponentDestroyed = false;
  }
  
  /**
   * Clean up all managed resources on component destruction
   * This includes subscriptions, timers, and animation frames
   */
  ngOnDestroy(): void {
    try {
      // Set destruction flag first to prevent race conditions
      this.isComponentDestroyed = true;
      
      // Emit on the destroy subject to trigger takeUntil completions
      this.destroy$.next();
      this.destroy$.complete();
      
      // Clean up all managed resources
      this.cleanupResources();
    } catch (error) {
      // Log error but don't rethrow to ensure ngOnDestroy completes
      this.logger.error('Error during component cleanup:', error);
    }
  }
  
  /**
   * Creates a managed subscription that is automatically tracked and cleaned up
   * 
   * @param observable The observable to subscribe to
   * @param observerOrNext The observer or next function
   * @param error Optional error handler
   * @param complete Optional completion handler
   * @returns The created subscription
   */
  /**
   * Creates a managed subscription that automatically completes when component is destroyed
   * This method uses the takeUntil pattern with the destroy$ subject
   * 
   * @param observable The observable to subscribe to with automatic lifecycle management
   * @returns The modified observable that completes on component destruction
   */
  protected autoUnsubscribe<T>(observable: Observable<T>): Observable<T> {
    return observable.pipe(takeUntil(this.destroy$));
  }

  createManagedSubscription<T>(
    observable: Observable<T>,
    observerOrNext: Observer<T> | ((value: T) => void),
    error?: (error: any) => void,
    complete?: () => void
  ): Subscription {
    // Apply takeUntil operator to auto-unsubscribe when component is destroyed
    const safeObservable = this.autoUnsubscribe(observable);
    
    // Create the subscription based on the parameters
    let subscription: Subscription;
    
    // Capture component state for race condition prevention
    const componentState = {
      isDestroyed: this.isComponentDestroyed
    };
    
    if (typeof observerOrNext === 'function') {
      subscription = safeObservable.subscribe(
        (value) => {
          // Skip if component was destroyed during async operation
          if (componentState.isDestroyed || this.isComponentDestroyed) return;
          
          // Call the next handler
          observerOrNext(value);
        },
        (err) => {
          // Skip if component was destroyed during async operation
          if (componentState.isDestroyed || this.isComponentDestroyed) return;
          
          // Call the error handler if provided
          if (error) {
            error(err);
          } else {
            this.logger.error('Error in subscription:', err);
          }
        },
        () => {
          // Skip if component was destroyed during async operation
          if (componentState.isDestroyed || this.isComponentDestroyed) return;
          
          // Call the complete handler if provided
          if (complete) {
            complete();
          }
        }
      );
    } else {
      // Create a subscription with an observer object
      const observer = observerOrNext;
      const originalNext = observer.next;
      const originalError = observer.error;
      const originalComplete = observer.complete;
      
      // Wrap the observer methods to check for component destruction
      const wrappedObserver = {
        next: originalNext ? (value: T) => {
          if (!componentState.isDestroyed && !this.isComponentDestroyed) {
            originalNext.call(observer, value);
          }
        } : undefined,
        
        error: originalError ? (err: any) => {
          if (!componentState.isDestroyed && !this.isComponentDestroyed) {
            originalError.call(observer, err);
          }
        } : undefined,
        
        complete: originalComplete ? () => {
          if (!componentState.isDestroyed && !this.isComponentDestroyed) {
            originalComplete.call(observer);
          }
        } : undefined
      };
      
      // Create the subscription with the wrapped observer
      subscription = safeObservable.subscribe(wrappedObserver);
    }
    
    // Add the subscription to the SubSink
    this.subscriptions.add(subscription);
    
    return subscription;
  }
  
  /**
   * Creates a managed timeout that is automatically cleaned up
   * 
   * @param callback Function to execute after the timeout
   * @param delay Timeout duration in milliseconds
   * @returns The timer ID
   */
  createManagedTimeout(callback: () => void, delay: number): number {
    // Capture component state for race condition prevention
    const componentState = {
      isDestroyed: this.isComponentDestroyed
    };
    
    // Create a wrapped callback that checks component state
    const wrappedCallback = () => {
      // Skip if component is destroyed (check both captured and current state)
      if (componentState.isDestroyed || this.isComponentDestroyed) return;
      
      try {
        // Execute the callback
        callback();
      } catch (error) {
        // Log error but don't rethrow
        this.logger.error('Error in timeout callback:', error);
      } finally {
        // Remove the timer ID from the tracked timers
        const index = this.timers.indexOf(timerId);
        if (index !== -1) {
          this.timers.splice(index, 1);
        }
      }
    };
    
    // Create the timeout
    const timerId = window.setTimeout(wrappedCallback, delay);
    
    // Track the timer ID
    this.timers.push(timerId);
    
    return timerId;
  }
  
  /**
   * Creates a managed animation frame that is automatically cleaned up
   * 
   * @param callback Function to execute on the next animation frame
   * @returns The animation frame ID
   */
  createManagedAnimationFrame(callback: FrameRequestCallback): number {
    // Capture component state for race condition prevention
    const componentState = {
      isDestroyed: this.isComponentDestroyed
    };
    
    // Create a wrapped callback that checks component state
    const wrappedCallback = (timestamp: number) => {
      // Skip if component is destroyed (check both captured and current state)
      if (componentState.isDestroyed || this.isComponentDestroyed) return;
      
      try {
        // Execute the callback
        callback(timestamp);
      } catch (error) {
        // Log error but don't rethrow
        this.logger.error('Error in animation frame callback:', error);
      } finally {
        // Remove the animation frame ID from the tracked frames
        const index = this.animationFrames.indexOf(frameId);
        if (index !== -1) {
          this.animationFrames.splice(index, 1);
        }
      }
    };
    
    // Request the animation frame
    const frameId = window.requestAnimationFrame(wrappedCallback);
    
    // Track the animation frame ID
    this.animationFrames.push(frameId);
    
    return frameId;
  }
  
  /**
   * Detects changes safely, with component destruction check
   * 
   * @returns True if changes were detected, false otherwise
   */
  detectChanges(): boolean {
    // Skip if component is destroyed
    if (this.isComponentDestroyed) return false;
    
    // Skip if ChangeDetectorRef is not available
    if (!this.cdr) return false;
    
    try {
      // Detect changes
      this.cdr.detectChanges();
      return true;
    } catch (error) {
      // Log error but don't rethrow
      this.logger.error('Error during change detection:', error);
      return false;
    }
  }
  
  /**
   * Cleans up all managed resources
   * This includes subscriptions, timers, and animation frames
   */
  cleanupResources(): void {
    // Clean up subscriptions
    try {
      this.subscriptions.unsubscribe();
    } catch (error) {
      this.logger.error('Error cleaning up subscriptions:', error);
    }
    
    // Clean up timers
    try {
      this.timers.forEach(timerId => {
        window.clearTimeout(timerId);
      });
      this.timers = [];
    } catch (error) {
      this.logger.error('Error cleaning up timers:', error);
    }
    
    // Clean up animation frames
    try {
      this.animationFrames.forEach(frameId => {
        window.cancelAnimationFrame(frameId);
      });
      this.animationFrames = [];
    } catch (error) {
      this.logger.error('Error cleaning up animation frames:', error);
    }
  }
}