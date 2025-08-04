import { Subscription } from 'rxjs';

/**
 * SubSink is a collection class for managing RxJS subscriptions
 * 
 * This implementation provides a convenient way to unsubscribe from multiple
 * subscriptions at once, particularly useful for component cleanup in ngOnDestroy.
 * 
 * Usage:
 * ```typescript
 * private subs = new SubSink();
 * 
 * // Add subscriptions
 * this.subs.add(
 *   observable1.subscribe(),
 *   observable2.subscribe()
 * );
 * 
 * // Unsubscribe from all
 * ngOnDestroy() {
 *   this.subs.unsubscribe();
 * }
 * ```
 */
export class SubSink {
  private _subscriptions: Subscription[] = [];

  /**
   * Adds subscriptions to the tracked subscriptions array
   * 
   * @param subscriptions Subscriptions to be tracked
   */
  add(...subscriptions: Subscription[]): void {
    subscriptions.forEach(subscription => {
      if (subscription) {
        this._subscriptions.push(subscription);
      }
    });
  }

  /**
   * Unsubscribes from all tracked subscriptions and clears the array
   * With error handling to ensure all subscriptions are unsubscribed
   * even if some unsubscribe calls throw errors
   */
  unsubscribe(): void {
    let errors: any[] = [];
    
    // Attempt to unsubscribe from each subscription with error handling
    this._subscriptions.forEach(subscription => {
      if (subscription) {
        try {
          subscription.unsubscribe();
        } catch (err) {
          // Collect errors instead of throwing immediately
          errors.push(err);
        }
      }
    });

    // Clear the subscriptions array regardless of errors
    this._subscriptions = [];
    
    // If there were errors, log them in a consolidated error
    if (errors.length > 0) {
      console.error(`${errors.length} errors occurred during unsubscribe:`, errors);
    }
  }

  /**
   * Removes a specific subscription from the tracked array without unsubscribing
   * 
   * @param subscription The subscription to remove
   * @returns True if the subscription was found and removed, false otherwise
   */
  remove(subscription: Subscription): boolean {
    const index = this._subscriptions.indexOf(subscription);
    if (index !== -1) {
      this._subscriptions.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Returns the number of tracked subscriptions
   */
  get length(): number {
    return this._subscriptions.length;
  }

  /**
   * Checks if the SubSink contains a specific subscription
   * 
   * @param subscription The subscription to check
   * @returns True if the subscription is tracked, false otherwise
   */
  has(subscription: Subscription): boolean {
    return this._subscriptions.includes(subscription);
  }

  /**
   * Clears the subscription array without unsubscribing
   */
  clear(): void {
    this._subscriptions = [];
  }
}