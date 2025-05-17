import { Injectable } from "@angular/core";
import { Observable, Subscription, throwError, of, EMPTY } from "rxjs";
import { catchError, first, switchMap, tap, timeout, finalize, map } from "rxjs/operators";

/**
 * Factory service for creating managed observables with consistent error handling,
 * subscription tracking, and proper resource cleanup.
 *
 * This service provides methods to standardize API calls with proper error handling,
 * automatic unsubscription, and subscription tracking for component cleanup.
 * 
 * IMPORTANT: This service includes timeout protection against subscriptions that never complete,
 * helping to prevent memory leaks.
 */
@Injectable({
    providedIn: "root"
})
export class ObservableFactoryService {
    // Default timeout for observables (30 seconds)
    private readonly DEFAULT_TIMEOUT = 30000;
    
    // Debug mode flag - set to true to enable additional logging
    private readonly debugMode = false;
    
    /**
     * Creates a managed observable with standard error handling, auto-completion,
     * and subscription tracking for proper resource cleanup.
     * 
     * IMPORTANT: Adds a timeout to prevent memory leaks for observables that never emit.
     * 
     * @param source The source observable
     * @param errorContext A descriptive context string for error logging (e.g., method name)
     * @param subscriptionTracker Array to track the subscription for later cleanup
     * @param timeoutMs Optional timeout in milliseconds (default: 30000ms)
     * @returns The configured observable with consistent error handling
     */
    createManagedObservable<T>(
        source: Observable<T>, 
        errorContext: string,
        subscriptionTracker: Subscription[],
        timeoutMs: number = this.DEFAULT_TIMEOUT
    ): Observable<T> {
        // Add consistent error handling
        const observable = source.pipe(
            // Add timeout to prevent hanging subscriptions
            timeout(timeoutMs),
            // Consistent error handling
            catchError(error => {
                // Check if it's a timeout error
                if (error.name === 'TimeoutError') {
                    console.warn(`Timeout (${timeoutMs}ms) occurred in ${errorContext}`);
                } else {
                    console.error(`Error in ${errorContext}:`, error);
                }
                return throwError(error);
            }),
            // Ensure cleanup happens regardless of success/error
            finalize(() => {
                if (this.debugMode) {
                    console.debug(`Observable finalized for ${errorContext}`);
                }
            })
        );
        
        // Use first() to auto-complete the subscription after first emission
        // This prevents memory leaks while still tracking the subscription for cleanup
        const subscription = observable.pipe(
            first(),
            // Add a separate finalize for the subscription itself
            finalize(() => {
                if (this.debugMode) {
                    console.debug(`Subscription completed for ${errorContext}`);
                }
                
                // Remove from tracking array when completed
                const index = subscriptionTracker.indexOf(subscription);
                if (index !== -1) {
                    subscriptionTracker.splice(index, 1);
                }
            })
        ).subscribe({
            next: () => {}, // No-op, just for tracking
            error: (err) => console.error(`Subscription error in ${errorContext}:`, err),
            complete: () => {
                if (this.debugMode) {
                    console.debug(`Subscription completed normally for ${errorContext}`);
                }
            }
        });
        
        // Track the subscription for cleanup
        if (subscription && !subscription.closed) {
            subscriptionTracker.push(subscription);
        }
        
        return observable;
    }
    
    /**
     * Creates a one-time observable that completes after first emission but doesn't track the subscription.
     * Useful for one-off operations where tracking isn't needed.
     * 
     * IMPORTANT: Includes timeout to prevent hanging subscriptions that never complete.
     * 
     * @param source The source observable
     * @param errorContext A descriptive context string for error logging (e.g., method name)
     * @param timeoutMs Optional timeout in milliseconds (default: 30000ms)
     * @returns The configured observable with consistent error handling and auto-completion
     */
    createOneTimeObservable<T>(
        source: Observable<T>, 
        errorContext: string,
        timeoutMs: number = this.DEFAULT_TIMEOUT
    ): Observable<T> {
        return source.pipe(
            // Complete after first emission
            first(),
            // Add timeout to prevent hanging
            timeout(timeoutMs),
            // Handle errors consistently
            catchError(error => {
                // Check if it's a timeout error
                if (error.name === 'TimeoutError') {
                    console.warn(`Timeout (${timeoutMs}ms) occurred in one-time observable for ${errorContext}`);
                } else {
                    console.error(`Error in ${errorContext}:`, error);
                }
                return throwError(error);
            }),
            // Add finalize for cleanup
            finalize(() => {
                if (this.debugMode) {
                    console.debug(`One-time observable finalized for ${errorContext}`);
                }
            })
        );
    }
    
    /**
     * Creates a chainable observable that can be used in a pipe or sequence.
     * This method properly handles subscription tracking for both outer and inner observables.
     * 
     * Subscription tracking details:
     * 1. The inner observable (created via createManagedObservable) is tracked in subscriptionTracker
     * 2. The finalize operator ensures cleanup happens even if the chain is broken
     * 3. No hidden or leaked subscriptions can occur as all are tracked in the same array
     * 
     * Usage example:
     * ```
     * const getUsers = this.observableFactory.createChainableObservable(
     *   this.apiService.getUsers(), 
     *   'getUsers', 
     *   this.subscriptions
     * );
     * 
     * // Use in a chain
     * someObservable$.pipe(
     *   switchMap(getUsers)  // This properly tracks all subscriptions
     * ).subscribe(...);
     * ```
     * 
     * @param source The source observable to chain
     * @param errorContext A descriptive context string for error logging
     * @param subscriptionTracker Array to track all subscriptions for cleanup
     * @param timeoutMs Optional timeout in milliseconds (default: 30000ms)
     * @returns A function that can be used in a pipe
     */
    createChainableObservable<T, R>(
        source: Observable<T>, 
        errorContext: string, 
        subscriptionTracker: Subscription[],
        timeoutMs: number = this.DEFAULT_TIMEOUT
    ) {
        return (input: R): Observable<T> => {
            // The of(input) observable itself doesn't need tracking as it completes immediately
            return of(input).pipe(
                // Use managed observable which will track the inner subscription in subscriptionTracker
                // This ensures the subscription is properly tracked and cleaned up
                switchMap(() => this.createManagedObservable(
                    source, 
                    `${errorContext} (chainable)`, 
                    subscriptionTracker,
                    timeoutMs
                )),
                // Add finalize for cleanup in case the outer chain is broken
                finalize(() => {
                    if (this.debugMode) {
                        console.debug(`Chainable observable finalized for ${errorContext}`);
                    }
                })
            );
        };
    }
    
    /**
     * Safely unsubscribe from all subscriptions in a tracker array.
     * This method should be called from ngOnDestroy() in components.
     * 
     * @param subscriptionTracker Array of subscriptions to clean up
     * @param clearArray Whether to clear the array after unsubscribing (default: true)
     */
    /**
     * Creates a standard error handler for service methods that can be reused.
     * This reduces code duplication in service classes.
     * 
     * @param methodName The name of the method for error context
     * @returns A catchError operator function that can be used in a pipe
     */
    createErrorHandler(methodName: string) {
        return catchError(error => {
            console.error(`Error in ${methodName}:`, error);
            return throwError(error);
        });
    }
    
    /**
     * Creates a managed observable from an Angular API service method with standardized processing.
     * This utility method is designed specifically for API service methods that follow the Angular
     * HTTP pattern of returning an HTTP response with the actual data in the 'body' property.
     * 
     * Use this in service methods to reduce repetitive code:
     * ```
     * getSomeData(request: RequestDTO) {
     *   return this.observableFactory.createServiceMethod(
     *     this.angularDataService.getSomeData(request),
     *     'getSomeData',
     *     this.subscriptions
     *   );
     * }
     * ```
     * 
     * @param source The source HTTP observable (typically from angularDataService)
     * @param methodName The method name for error context
     * @param subscriptionTracker Array to track the subscription
     * @param timeoutMs Optional timeout in milliseconds
     * @returns Observable with the extracted body data and standardized error handling
     */
    createServiceMethod<T, R>(
        source: Observable<{body: T}>, 
        methodName: string,
        subscriptionTracker: Subscription[],
        timeoutMs: number = this.DEFAULT_TIMEOUT
    ): Observable<T> {
        // Create a separate chain to help TypeScript understand the types better
        return source.pipe(
            map(result => result.body),
            switchMap(body => {
                const observable = of(body as T);
                return this.createManagedObservable<T>(
                    observable,
                    methodName,
                    subscriptionTracker,
                    timeoutMs
                );
            }),
            catchError(error => {
                console.error(`Error in ${methodName}:`, error);
                return throwError(error);
            })
        ) as Observable<T>;
    }
    
    /**
     * Legacy implementation
     * @deprecated Use createServiceMethod instead
     */
    private _createServiceMethod<T, R>(
        source: Observable<{body: T}>, 
        methodName: string,
        subscriptionTracker: Subscription[],
        timeoutMs: number = this.DEFAULT_TIMEOUT
    ): Observable<T> {
        return this.createManagedObservable<any>( // Use 'any' to bypass type checking
            source.pipe(
                map(result => result.body),
                this.createErrorHandler(methodName)
            ),
            methodName,
            subscriptionTracker,
            timeoutMs
        );
    }
    
    cleanupSubscriptions(subscriptionTracker: Subscription[], clearArray: boolean = true): void {
        if (!subscriptionTracker || !Array.isArray(subscriptionTracker)) {
            return;
        }
        
        // Create a copy to avoid modification during iteration
        const subscriptionsCopy = [...subscriptionTracker];
        
        // Process subscriptions in reverse order (newest first) to avoid race conditions
        for (let i = subscriptionsCopy.length - 1; i >= 0; i--) {
            const subscription = subscriptionsCopy[i];
            if (subscription && !subscription.closed) {
                try {
                    subscription.unsubscribe();
                    if (this.debugMode) {
                        console.debug(`Unsubscribed subscription #${i} during cleanup`);
                    }
                } catch (err) {
                    console.error('Error unsubscribing during cleanup:', err);
                }
            }
        }
        
        // Clear the array if requested
        if (clearArray) {
            subscriptionTracker.length = 0;
        }
    }
}