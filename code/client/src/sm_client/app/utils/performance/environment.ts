import { environment } from '../../../../environments/environment';
import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, timeout, finalize } from 'rxjs/operators';

/**
 * Default environment configuration for performance utilities
 * Will be overridden by values from system.properties when loaded
 */
export const defaultPerformanceEnvironment = {
  // Whether to log performance metrics to console - defaults to development only
  enableConsoleLogging: !environment.production,
  
  // Default maximum cache size for memoization
  defaultMaxCacheSize: 100,
  
  // Default sample rate for performance measurements
  defaultSampleRate: 5, // Measure 1 in 5 interactions
  
  // Whether to use simulated data for baseline component
  useSimulatedData: !environment.production,
  
  // Default debounce time for input fields
  defaultDebounceTime: 300,
  
  // Safety timeout for measurements (in milliseconds)
  safetyTimeout: 5000
};

/**
 * Service to load performance configuration from system.properties
 * Provides dynamic configuration that can be changed without rebuilding the app
 */
@Injectable({
  providedIn: 'root'
})
export class PerformanceConfigService implements OnDestroy {
  private configSubject = new BehaviorSubject<any>(defaultPerformanceEnvironment);
  private loaded = false;
  
  constructor(private http: HttpClient) {
    this.loadConfig();
  }
  
  /**
   * Clean up resources when service is destroyed
   */
  ngOnDestroy(): void {
    // Cancel any active HTTP request
    if (this.activeHttpSubscription) {
      this.activeHttpSubscription.unsubscribe();
      this.activeHttpSubscription = null;
    }
    
    // Clear subscriber references to prevent memory leaks
    this.pendingSubscribers = [];
  }
  
  // Flag to track if a config load is currently in progress
  private loadingInProgress = false;
  
  // Track pending subscribers waiting for config
  private pendingSubscribers: Array<{resolve: Function, reject: Function}> = [];
  
  /**
   * Atomic lock variables to prevent race conditions in configuration loading
   */
  private configLoadRequestCount = 0;
  private configLoadAttemptTimestamp = 0;
  private readonly CONFIG_LOAD_COOLDOWN = 50; // ms between load attempts
  
  /**
   * Load configuration from API that reads system.properties
   * Implements robust concurrent request handling with race condition prevention
   * @returns Observable that completes when config is loaded
   */
  loadConfig(): Observable<any> {
    // Return an observable that resolves when config is loaded
    return new Observable<any>(observer => {
      // If already loaded, immediately complete
      if (this.loaded) {
        observer.next(this.configSubject.getValue());
        observer.complete();
        return;
      }
      
      // Create subscription object
      const subscription = {
        resolve: (val: any) => {
          // Remove from pending list BEFORE completing to prevent memory leaks
          const index = this.pendingSubscribers.indexOf(subscription);
          if (index !== -1) {
            this.pendingSubscribers.splice(index, 1);
          }
          
          // Then complete the observer
          observer.next(val);
          observer.complete();
        },
        reject: (err: any) => {
          // Remove from pending list BEFORE completing to prevent memory leaks
          const index = this.pendingSubscribers.indexOf(subscription);
          if (index !== -1) {
            this.pendingSubscribers.splice(index, 1);
          }
          
          // Then error the observer
          observer.error(err);
        }
      };
      this.pendingSubscribers.push(subscription);
      
      // Increment request counter - atomic operation
      this.configLoadRequestCount++;
      
      // Start loading if not already in progress using advanced locking mechanism
      if (!this.loadingInProgress) {
        const now = Date.now();
        
        // Add cooldown between load attempts to prevent hammering the server
        // Also prevents multiple close-together requests from creating race conditions
        if (now - this.configLoadAttemptTimestamp >= this.CONFIG_LOAD_COOLDOWN) {
          this.loadingInProgress = true;
          this.configLoadAttemptTimestamp = now;
          
          // Schedule the actual API call to run in a separate tick
          // This ensures all synchronous subscribers are registered before we load
          setTimeout(() => this.fetchConfiguration(), 0);
        }
      }
      
      // Return unsubscribe function with cleanup
      return {
        unsubscribe: () => {
          // Remove this subscriber
          const index = this.pendingSubscribers.indexOf(subscription);
          if (index !== -1) {
            this.pendingSubscribers.splice(index, 1);
          }
          
          // Decrement request counter
          this.configLoadRequestCount--;
        }
      };
    });
  }
  
  // Track HTTP subscription for cleanup
  private activeHttpSubscription: any = null;

  /**
   * Internal method to fetch configuration from the server
   */
  private fetchConfiguration(): void {
    // Cancel any existing HTTP request
    if (this.activeHttpSubscription) {
      this.activeHttpSubscription.unsubscribe();
      this.activeHttpSubscription = null;
    }
    
    // Decide whether to try loading from backend or use defaults immediately
    if (!environment.production) {
      // In development, just use defaults and avoid the 404 error
      console.log('Development environment detected - using default performance configuration');
      setTimeout(() => this.handleConfigLoadError(null), 0);
      return;
    }
    
    // Only attempt to load from backend in production
    this.activeHttpSubscription = this.http.get('/api/system/properties?prefix=PERFORMANCE_')
      .pipe(
        // Add 3 second timeout
        timeout(3000),
        // Catch HTTP errors and continue with defaults
        catchError(error => {
          console.warn('Could not load performance configuration, using defaults', error);
          return of({}); // Return empty object to continue with defaults
        }),
        // Ensure subscription is cleared when complete or error
        finalize(() => {
          this.activeHttpSubscription = null;
        })
      )
      .subscribe(
        (props: any) => this.handleConfigLoadSuccess(props),
        error => {
          this.handleConfigLoadError(error);
        }
      );
  }
  
  /**
   * Handle successful loading of configuration
   */
  private handleConfigLoadSuccess(props: any): void {
    try {
      // Create new config by extending defaults with loaded properties
      const config = { ...defaultPerformanceEnvironment };
      
      // Type guard to ensure props is an object
      if (!props || typeof props !== 'object') {
        throw new Error('Invalid configuration format: properties must be an object');
      }
      
      // Define a function to safely get string property values
      const getSafeStringProp = (obj: Record<string, any>, key: string): string | undefined => {
        if (obj && typeof obj === 'object' && obj.hasOwnProperty(key) && obj[key] !== null && obj[key] !== undefined) {
          return String(obj[key]); // Always convert to string for safety
        }
        return undefined;
      };
            
      // Map properties from backend to our config with proper type safety
      const consoleLoggingValue = getSafeStringProp(props, 'PERFORMANCE_ENABLE_CONSOLE_LOGGING');
      if (consoleLoggingValue !== undefined) {
        config.enableConsoleLogging = consoleLoggingValue === 'TRUE';
      }
      
      const safetyTimeoutValue = getSafeStringProp(props, 'PERFORMANCE_SAFETY_TIMEOUT');
      if (safetyTimeoutValue !== undefined) {
        const timeout = parseInt(safetyTimeoutValue, 10);
        if (!isNaN(timeout) && isFinite(timeout) && timeout > 0) {
          config.safetyTimeout = Math.min(timeout, 30000); // Cap at 30s for safety
        }
      }
      
      const cacheSizeValue = getSafeStringProp(props, 'PERFORMANCE_DEFAULT_MAX_CACHE_SIZE');
      if (cacheSizeValue !== undefined) {
        const cacheSize = parseInt(cacheSizeValue, 10);
        if (!isNaN(cacheSize) && isFinite(cacheSize) && cacheSize > 0) {
          // Set reasonable boundaries
          config.defaultMaxCacheSize = Math.min(Math.max(cacheSize, 10), 10000);
        }
      }
      
      const debounceTimeValue = getSafeStringProp(props, 'PERFORMANCE_DEFAULT_DEBOUNCE_TIME');
      if (debounceTimeValue !== undefined) {
        const debounceTime = parseInt(debounceTimeValue, 10);
        if (!isNaN(debounceTime) && isFinite(debounceTime) && debounceTime > 0) {
          // Set reasonable boundaries
          config.defaultDebounceTime = Math.min(Math.max(debounceTime, 10), 5000);
        }
      }
      
      const simulatedDataValue = getSafeStringProp(props, 'PERFORMANCE_USE_SIMULATED_DATA');
      if (simulatedDataValue !== undefined) {
        config.useSimulatedData = simulatedDataValue === 'TRUE';
      }
      
      // Update the config
      this.configSubject.next(config);
      
      // Mark as loaded and notify all pending subscribers
      this.loaded = true;
      this.loadingInProgress = false;
      
      // Notify all pending subscribers
      for (const subscriber of this.pendingSubscribers) {
        subscriber.resolve(config);
      }
      this.pendingSubscribers = [];
    } catch (err) {
      console.error('Error processing performance configuration:', err);
      this.handleConfigLoadError(err);
    }
  
  }
  
  /**
   * Handle errors in config loading
   */
  private handleConfigLoadError(error: any): void {
    console.warn('Failed to load performance configuration, using defaults', error);
    
    // Mark as loaded with defaults
    this.loaded = true;
    this.loadingInProgress = false;
    
    // Notify all pending subscribers with default config
    const defaultConfig = this.configSubject.getValue();
    for (const subscriber of this.pendingSubscribers) {
      subscriber.resolve(defaultConfig);
    }
    this.pendingSubscribers = [];
  }
  
  /**
   * Get the current configuration
   */
  getConfig(): Observable<any> {
    return this.configSubject.asObservable();
  }
  
  /**
   * Get the current configuration synchronously (for immediate use)
   */
  getCurrentConfig(): any {
    return this.configSubject.getValue();
  }
}

// For backward compatibility, export the current configuration
// This will be the default initially and will update when loaded
export const performanceEnvironment = defaultPerformanceEnvironment;