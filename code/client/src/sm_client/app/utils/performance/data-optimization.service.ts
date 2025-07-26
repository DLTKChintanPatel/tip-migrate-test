import { Injectable } from '@angular/core';
import { PerformanceConfigService } from './environment';

/**
 * Service providing utilities for optimizing data operations
 * Focuses on efficient object updates and reducing deep cloning
 */
@Injectable({
  providedIn: 'root'
})
export class DataOptimizationService {
  // Cache configuration 
  private totalObjectCacheEntries: number = 0;
  private readonly GLOBAL_OBJECT_CACHE_LIMIT: number = 10000;
  private readonly CACHE_CLEANUP_INTERVAL: number = 60000; // 1 minute
  private lastCacheCleanupTime: number = Date.now();
  
  // Track all memoized function caches for global cleanup
  private allObjectCaches: Map<string, any>[] = [];
  private cacheMonitoringInterval: number | null = null;
  private cleanupInProgress = false;

  // Global registry to track all service instances for static cleanup
  private static readonly INSTANCE_REGISTRY: Set<DataOptimizationService> = new Set<DataOptimizationService>();

  // Static initializer to set up global cleanup
  static {
    if (typeof window !== 'undefined') {
      // Handle window unload event to clean up all instances
      window.addEventListener('beforeunload', DataOptimizationService.cleanupAllInstances);
      
      // Handle page visibility changes globally
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', DataOptimizationService.handleGlobalVisibilityChange);
      }
    }
  }
  
  /**
   * Static method to remove global event listeners
   * Should be called when the application shuts down
   */
  public static removeGlobalEventListeners(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', DataOptimizationService.cleanupAllInstances);
    }
    
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', DataOptimizationService.handleGlobalVisibilityChange);
    }
  }
  
  // Global cleanup handler
  private static cleanupAllInstances = (): void => {
    DataOptimizationService.INSTANCE_REGISTRY.forEach(instance => {
      try {
        instance.cleanup();
      } catch (err) {
        // Silently handle errors during global cleanup
      }
    });
  }
  
  // Global visibility change handler
  private static handleGlobalVisibilityChange = (): void => {
    if (document && document.visibilityState === 'visible') {
      // Clean up all instances when page becomes visible
      DataOptimizationService.INSTANCE_REGISTRY.forEach(instance => {
        try {
          instance.cleanupAllCaches();
        } catch (err) {
          // Silently handle errors during global cleanup
        }
      });
    }
  }
  
  constructor(private configService: PerformanceConfigService) {
    // Register this instance
    DataOptimizationService.INSTANCE_REGISTRY.add(this);
    
    // Set up cache monitoring
    this.setupCacheMonitoring();
    
    // Add window visibility change listener to trigger cleanup when tab becomes visible again
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }
  
  /**
   * Set up cache monitoring with cleanup on component destruction
   */
  private setupCacheMonitoring(): void {
    // Clear any existing interval
    if (this.cacheMonitoringInterval !== null) {
      clearInterval(this.cacheMonitoringInterval);
    }
    
    // Set up periodic cache cleanup to prevent memory leaks
    if (typeof window !== 'undefined') {
      this.cacheMonitoringInterval = window.setInterval(() => {
        if (!this.cleanupInProgress && 
            Date.now() - this.lastCacheCleanupTime >= this.CACHE_CLEANUP_INTERVAL) {
          this.cleanupAllCaches();
        }
      }, Math.min(this.CACHE_CLEANUP_INTERVAL / 4, 15000)); // Max every 15s
    }
  }
  
  /**
   * Visibility change handler - trigger cleanup when tab becomes visible again
   */
  private handleVisibilityChange = (): void => {
    if (document && document.visibilityState === 'visible') {
      this.cleanupAllCaches();
    }
  }
  
  /**
   * Public cleanup method that components can call
   * Services don't have their ngOnDestroy called by Angular
   */
  public cleanup(): void {
    // Remove from instance registry
    DataOptimizationService.INSTANCE_REGISTRY.delete(this);
    
    // Clear monitoring interval
    if (this.cacheMonitoringInterval !== null) {
      try {
        clearInterval(this.cacheMonitoringInterval);
      } catch (err) {
        // Silently handle errors
      }
      this.cacheMonitoringInterval = null;
    }
    
    // Remove visibility change listener
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
    
    // Final cache cleanup
    this.cleanupAllCaches();
  }
  
  /**
   * Global cache cleanup to prevent unbounded memory growth
   */
  private cleanupQueue: Array<() => void> = [];
  private isProcessingQueue = false;
  
  // Add memory pressure detection
  private lastMemoryUsage = 0;
  private memoryPressureThreshold = 0.9; // 90% of available memory
  
  /**
   * Check if system is under memory pressure
   * @returns true if under memory pressure
   */
  private checkMemoryPressure(): boolean {
    try {
      // Chrome-specific memory API check with proper type guard
      if (typeof performance !== 'undefined' && 
          performance && 
          'memory' in performance && 
          performance.memory) {
          
        // Chrome's non-standard memory API
        const chromeMemory = performance.memory as {
          usedJSHeapSize: number;
          jsHeapSizeLimit: number;
          totalJSHeapSize: number;
        };
        
        // Calculate memory usage percentage
        const usageRatio = chromeMemory.usedJSHeapSize / chromeMemory.jsHeapSizeLimit;
        
        // Check for significant increase in memory usage (>10% jump)
        const previousUsage = this.lastMemoryUsage;
        this.lastMemoryUsage = usageRatio;
        
        // Return true if either threshold exceeded or significant jump
        return usageRatio > this.memoryPressureThreshold || 
               (previousUsage > 0 && usageRatio > previousUsage * 1.1);
      }
      
      // Fallback for non-Chrome browsers
      // Use cache size as a proxy for memory pressure
      const cacheRatio = this.totalObjectCacheEntries / this.GLOBAL_OBJECT_CACHE_LIMIT;
      
      // Consider under pressure if cache is over 85% full
      if (cacheRatio > 0.85) {
        return true;
      }
      
      // Alternative: use DOM node count as a rough heuristic
      if (typeof document !== 'undefined' && document.querySelectorAll) {
        try {
          // Count all elements as a rough gauge of memory consumption
          const nodeCount = document.querySelectorAll('*').length;
          
          // Arbitrary threshold based on typical app sizes (adjust based on app)
          return nodeCount > 5000;
        } catch (e) {
          // Ignore errors from DOM query
        }
      }
      
      // Default fallback based on time since last cleanup
      const timeSinceCleanup = Date.now() - this.lastCacheCleanupTime;
      return timeSinceCleanup > this.CACHE_CLEANUP_INTERVAL * 2;
    } catch (err) {
      // If any error occurs, be conservative and return false
      return false;
    }
  }
  
  private cleanupAllCaches(): void {
    // Instead of skipping if cleanup is in progress, queue this operation
    if (this.cleanupInProgress) {
      this.cleanupQueue.push(() => this.cleanupAllCaches());
      return;
    }
    
    // Set synchronization flag
    this.cleanupInProgress = true;
    
    try {
      // Check if cleanup is needed based on cache size
      if (this.totalObjectCacheEntries < this.GLOBAL_OBJECT_CACHE_LIMIT * 0.7) {
        return;
      }
      
      // Target reducing to 60% of limit
      const targetEntries = Math.floor(this.GLOBAL_OBJECT_CACHE_LIMIT * 0.6);
      
      // Process each cache and remove oldest entries first
      for (const cache of this.allObjectCaches) {
        if (this.totalObjectCacheEntries <= targetEntries) {
          break; // Stop if we've pruned enough
        }
        
        if (cache.size > 0) {
          // Simple LRU implementation - sort by timestamp and remove oldest
          const entries = Array.from(cache.entries())
            .sort((a, b) => (a[1].timestamp || 0) - (b[1].timestamp || 0));
          
          // Calculate how many entries to remove (about 30% of this cache)
          const entriesToRemove = Math.max(1, Math.ceil(cache.size * 0.3));
          
          // Remove oldest entries
          for (let i = 0; i < entriesToRemove && i < entries.length; i++) {
            cache.delete(entries[i][0]);
            this.totalObjectCacheEntries--;
          }
        }
      }
    } catch (error) {
      // Log error but don't throw to avoid breaking the application
      if (this.configService.getCurrentConfig().enableConsoleLogging) {
        console.error('[Performance] Error during cache cleanup:', error);
      }
    } finally {
      // Always release the synchronization flag
      this.cleanupInProgress = false;
      this.lastCacheCleanupTime = Date.now();
      
      // Process next queued cleanup if any
      this.processCleanupQueue();
    }
  }
  
  private processCleanupQueue(): void {
    // Avoid recursive queue processing
    if (this.isProcessingQueue) return;
    
    // Check if we have pending operations
    if (this.cleanupQueue.length === 0) return;
    
    this.isProcessingQueue = true;
    
    try {
      // Get the next operation from queue
      const nextOperation = this.cleanupQueue.shift();
      if (nextOperation) {
        // Execute the operation
        nextOperation();
      }
    } finally {
      this.isProcessingQueue = false;
      
      // If we still have operations, schedule them for next tick
      if (this.cleanupQueue.length > 0) {
        setTimeout(() => this.processCleanupQueue(), 0);
      }
    }
  }

  /**
   * Update a property in an object using immutable pattern
   * Uses structural sharing instead of deep cloning
   * @param obj Source object
   * @param key Property key to update
   * @param value New value
   * @returns New object with updated property
   */
  updateProperty<T>(obj: T, key: keyof T, value: any): T {
    if (obj[key] === value) {
      return obj; // Return original if no change
    }
    return { ...obj, [key]: value };
  }

  /**
   * Update an item in an array using immutable pattern
   * @param array Source array
   * @param index Index of item to update
   * @param updater Function that returns updated item
   * @returns New array with updated item
   */
  updateArrayItem<T>(array: T[], index: number, updater: (item: T) => T): T[] {
    if (index < 0 || index >= array.length) {
      return array; // Return original if index out of bounds
    }
    return [
      ...array.slice(0, index),
      updater(array[index]),
      ...array.slice(index + 1)
    ];
  }

  /**
   * Create a memoized version of a function with LRU cache management
   * @param fn Function to memoize
   * @param maxCacheSize Maximum cache size per function instance
   * @returns Memoized function with same signature as original
   */
  memoize<T>(fn: (...args: any[]) => T, maxCacheSize?: number): (...args: any[]) => T {
    // Default max cache size from configuration or use 100
    maxCacheSize = maxCacheSize || this.configService.getCurrentConfig().defaultMaxCacheSize || 100;
    
    // Add bounds checking for cache size (between 10 and 1000)
    maxCacheSize = Math.max(10, Math.min(maxCacheSize, 1000));
    
    // Create cache with LRU tracking
    const cache = new Map<string, {value: T, timestamp: number, accessCount: number}>();
    
    // Add this cache to the global tracking
    this.allObjectCaches.push(cache);
    
    // Helper function to check if value is object
    const isObject = (value: any): boolean => value !== null && typeof value === 'object';
    
    // Return the memoized function
    return (...args) => {
      try {
        const now = Date.now();
        
        // Generate a more reliable cache key
        const key = args.map((arg, index) => {
          // Use stable index for object identity instead of indexOf
          return isObject(arg) ? `obj_${index}_${Object.prototype.toString.call(arg)}` : String(arg);
        }).join('|');
        
        // Check if we have a cached result
        if (cache.has(key)) {
          const entry = cache.get(key)!;
          
          // Update access metadata
          entry.timestamp = now;
          entry.accessCount = (entry.accessCount || 0) + 1;
          
          return entry.value;
        }
        
        // Check if we need to clean up this cache before adding a new entry
        if (cache.size >= maxCacheSize) {
          // Simple LRU eviction - find oldest entry
          let oldestKey = key;
          let oldestTime = now;
          
          for (const [entryKey, entry] of cache.entries()) {
            if (entry.timestamp < oldestTime) {
              oldestTime = entry.timestamp;
              oldestKey = entryKey;
            }
          }
          
          // Remove oldest entry if found
          if (oldestKey !== key) {
            cache.delete(oldestKey);
            this.totalObjectCacheEntries--;
          }
        }
        
        // Calculate result
        const result = fn(...args);
        
        // Store in cache with metadata
        cache.set(key, {
          value: result,
          timestamp: now,
          accessCount: 1
        });
        
        // Update total entry count
        this.totalObjectCacheEntries++;
        
        // Trigger global cleanup if we're close to the limit
        if (this.totalObjectCacheEntries > this.GLOBAL_OBJECT_CACHE_LIMIT * 0.9) {
          this.cleanupAllCaches();
        }
        
        return result;
      } catch (error) {
        // Fallback to uncached execution on error
        return fn(...args);
      }
    };
  }

  /**
   * Performs a shallow equal comparison of objects
   * Much faster than deep equality checks
   * @param obj1 First object
   * @param obj2 Second object
   * @returns True if objects are shallowly equal
   */
  shallowEqual(obj1: any, obj2: any): boolean {
    if (obj1 === obj2) {
      return true;
    }

    if (typeof obj1 !== 'object' || obj1 === null || 
        typeof obj2 !== 'object' || obj2 === null) {
      return false;
    }

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) {
      return false;
    }

    for (const key of keys1) {
      if (!obj2.hasOwnProperty(key) || obj1[key] !== obj2[key]) {
        return false;
      }
    }

    return true;
  }

  /**
   * Creates a shallow copy of an object with only selected properties
   * Useful for extracting just needed fields to avoid deep cloning
   * @param obj Source object
   * @param keys Properties to include in result
   * @returns New object with only selected properties
   */
  pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
    return keys.reduce((result, key) => {
      if (obj.hasOwnProperty(key)) {
        result[key] = obj[key];
      }
      return result;
    }, {} as Pick<T, K>);
  }

  /**
   * Performs a batched update to avoid multiple change detection cycles
   * @param updates Functions that perform updates
   * @param callback Optional callback after all updates
   */
  batchUpdates(updates: (() => void)[], callback?: () => void): void {
    // Execute all updates synchronously in a batch
    updates.forEach(update => update());
    
    // Execute callback if provided
    if (callback) {
      callback();
    }
  }
}