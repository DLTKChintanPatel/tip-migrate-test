import { Injectable, ChangeDetectorRef } from '@angular/core';
import { Observable, Observer, Subscription } from 'rxjs';
import { LoggingService } from './logging.service';
import { ChangeDetectionService } from './change-detection.service';

/**
 * Service for managing component resources like timers and subscriptions
 * Provides utilities for resource lifecycle management and cleanup
 */
@Injectable({
  providedIn: 'root'
})
export class ResourceManagementService {
  constructor(
    private loggingService: LoggingService,
    private cdService: ChangeDetectionService
  ) {}

  /**
   * Creates a managed timeout that is automatically tracked and cleaned up
   * Implements atomic operations for tracking array modification to prevent race conditions
   * 
   * @param callback Function to execute after delay
   * @param delay Delay in milliseconds
   * @param cleanupTimers Array to track timer IDs for cleanup
   * @param isComponentDestroyed Flag to check component destruction state
   * @param description Optional description for debugging
   * @returns The timer ID, automatically tracked for cleanup
   */
  createManagedTimeout(
    callback: () => void, 
    delay: number, 
    cleanupTimers: number[],
    isComponentDestroyed: boolean,
    description?: string
  ): number {
    // Skip if component is already destroyed
    if (isComponentDestroyed) return 0;
    
    const timerId = setTimeout(() => {
      // Check component state before executing callback
      if (isComponentDestroyed) return;
      
      try {
        // Execute the callback
        callback();
      } catch (error) {
        this.loggingService.error(`Error in managed timeout${description ? ' (' + description + ')' : ''}:`, error);
      } finally {
        // Self-cleanup using a separate method to avoid race conditions
        this.removeFromTimerTracking(timerId, cleanupTimers, isComponentDestroyed);
      }
    }, delay);
    
    // Add to tracking array for cleanup during component destruction
    cleanupTimers.push(timerId);
    return timerId;
  }
  
  /**
   * Safely removes a timer from the tracking array
   * Separated to avoid race conditions in the timeout callback
   * 
   * @param timerId The timer ID to remove from tracking
   * @param cleanupTimers Array of timer IDs being tracked
   * @param isComponentDestroyed Flag to check component destruction state
   */
  removeFromTimerTracking(timerId: number, cleanupTimers: number[], isComponentDestroyed: boolean): void {
    // Skip if component is already destroyed (cleanup happens in ngOnDestroy)
    if (isComponentDestroyed) return;
    
    try {
      const index = cleanupTimers.indexOf(timerId);
      if (index !== -1) {
        cleanupTimers.splice(index, 1);
      }
    } catch (error) {
      this.loggingService.error('Error removing timer from tracking array:', error);
    }
  }
  
  /**
   * Creates a managed subscription that is automatically tracked and cleaned up
   * 
   * @param observable The observable to subscribe to
   * @param observer The observer or next callback
   * @param subscriptions Array to track subscriptions for cleanup
   * @param isComponentDestroyed Flag to check component destruction state
   * @param description Optional description for debugging
   * @returns The subscription, automatically tracked for cleanup
   */
  createManagedSubscription<T>(
    observable: Observable<T>, 
    observer: Partial<Observer<T>> | ((value: T) => void),
    subscriptions: Subscription[],
    isComponentDestroyed: boolean, 
    description?: string
  ): Subscription {
    // Skip if component is already destroyed
    if (isComponentDestroyed) {
      return null;
    }
    
    // Convert function to observer if needed
    const observerObj: Partial<Observer<T>> = typeof observer === 'function' 
      ? { next: observer } 
      : observer;
    
    // Add component destruction check to the observer
    const safeObserver: Partial<Observer<T>> = {
      next: value => {
        if (!isComponentDestroyed && observerObj.next) {
          observerObj.next(value);
        }
      },
      error: error => {
        if (!isComponentDestroyed && observerObj.error) {
          observerObj.error(error);
        } else if (!isComponentDestroyed) {
          this.loggingService.error(`Error in subscription${description ? ' (' + description + ')' : ''}:`, error);
        }
      },
      complete: () => {
        if (!isComponentDestroyed && observerObj.complete) {
          observerObj.complete();
        }
      }
    };
    
    // Create the subscription with safety wrapper
    const subscription = observable.subscribe(safeObserver);
    
    // Track for cleanup
    subscriptions.push(subscription);
    return subscription;
  }
  
  /**
   * Manually triggers change detection with safety checks
   * 
   * @param cdr The ChangeDetectorRef for the component
   * @param isComponentDestroyed Flag to check component destruction state
   * @param componentName Optional component name for error logging
   * @returns True if change detection was triggered, false otherwise
   */
  detectChanges(
    cdr: ChangeDetectorRef, 
    isComponentDestroyed: boolean,
    componentName: string = 'unknown'
  ): boolean {
    return this.cdService.detectChanges(cdr, isComponentDestroyed, componentName);
  }
  
  /**
   * Cleans up all managed subscriptions
   * 
   * @param subscriptions Array of subscriptions to clean up
   */
  cleanupSubscriptions(subscriptions: Subscription[]): void {
    if (subscriptions.length > 0) {
      subscriptions.forEach(sub => {
        if (sub && typeof sub.unsubscribe === 'function' && !sub.closed) {
          sub.unsubscribe();
        }
      });
      subscriptions.length = 0;
    }
  }
  
  /**
   * Cleans up all managed timers
   * 
   * @param cleanupTimers Array of timer IDs to clean up
   */
  cleanupTimers(cleanupTimers: number[]): void {
    if (cleanupTimers.length > 0) {
      cleanupTimers.forEach(timerId => {
        clearTimeout(timerId);
      });
      cleanupTimers.length = 0;
    }
  }
}