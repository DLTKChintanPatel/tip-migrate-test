import { Subscription, Observable, Observer } from 'rxjs';
import { SubSink } from './subsink';

/**
 * Interface for components that need to track and manage resources like subscriptions, timers, etc.
 * Provides a standard API for resource management across components.
 */
export interface ResourceAwareComponent {
  /**
   * Flag to track component destruction state
   */
  isComponentDestroyed: boolean;
  
  /**
   * SubSink instance for subscription management
   */
  subscriptions: SubSink;
  
  /**
   * Array to track timer IDs
   */
  timers: number[];
  
  /**
   * Array to track animation frame IDs
   */
  animationFrames: number[];
  
  /**
   * Creates a managed subscription that is automatically tracked and cleaned up
   * @param observable The observable to subscribe to
   * @param observerOrNext The observer or next function
   * @param error Optional error handler
   * @param complete Optional completion handler
   * @returns The created subscription
   */
  createManagedSubscription<T>(
    observable: Observable<T>,
    observerOrNext: Observer<T> | ((value: T) => void),
    error?: (error: any) => void,
    complete?: () => void
  ): Subscription;
  
  /**
   * Creates a managed timeout that is automatically cleaned up
   * @param callback Function to execute after the timeout
   * @param delay Timeout duration in milliseconds
   * @returns The timer ID
   */
  createManagedTimeout(
    callback: () => void,
    delay: number
  ): number;
  
  /**
   * Creates a managed animation frame that is automatically cleaned up
   * @param callback Function to execute on the next animation frame
   * @returns The animation frame ID
   */
  createManagedAnimationFrame(
    callback: FrameRequestCallback
  ): number;
  
  /**
   * Cleans up all managed resources
   * Should be called in ngOnDestroy
   */
  cleanupResources(): void;
}