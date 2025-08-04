import { environment } from '../../../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

/**
 * Static performance environment configuration
 * Using built-in constants instead of loading from server
 */
export const performanceEnvironment = {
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
 * Simplified configuration service that just returns static values
 * Maintains backward compatibility with existing code that expects this service
 */
@Injectable({
  providedIn: 'root'
})
export class PerformanceConfigService {
  // Simplified service that just returns the static configuration
  
  /**
   * Load configuration (now just returns static values)
   * @returns Observable that completes immediately with the config
   */
  loadConfig(): Observable<any> {
    // Simply return the static configuration
    return of(performanceEnvironment);
  }
  
  /**
   * Get the current configuration
   */
  getConfig(): Observable<any> {
    return of(performanceEnvironment);
  }
  
  /**
   * Get the current configuration synchronously (for immediate use)
   */
  getCurrentConfig(): any {
    return performanceEnvironment;
  }
}