import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Observable, Subject, timer } from 'rxjs';
import { debounceTime, throttleTime, distinctUntilChanged, shareReplay, bufferTime, filter } from 'rxjs/operators';

export interface PerformanceMetrics {
  lockOperations: number;
  webSocketMessages: number;
  uiUpdates: number;
  memoryUsage?: number;
  averageResponseTime: number;
}

@Injectable({
  providedIn: 'root'
})
export class LockPerformanceOptimizerService {
  private performanceMetrics$ = new BehaviorSubject<PerformanceMetrics>({
    lockOperations: 0,
    webSocketMessages: 0,
    uiUpdates: 0,
    averageResponseTime: 0
  });

  private operationTimes: number[] = [];
  private batchedUpdates$ = new Subject<any>();
  private deferredUpdates: Map<string, any> = new Map();
  private updateScheduled = false;

  // Configuration
  private readonly BATCH_UPDATE_INTERVAL = 100; // milliseconds
  private readonly DEBOUNCE_TIME = 300; // milliseconds
  private readonly THROTTLE_TIME = 1000; // milliseconds
  private readonly MAX_OPERATION_TIMES = 100; // Keep last 100 operation times

  constructor(private ngZone: NgZone) {
    this.initializeBatchProcessing();
    this.startPerformanceMonitoring();
  }

  /**
   * Optimize WebSocket message processing with batching and throttling
   */
  optimizeWebSocketUpdates<T>(source: Observable<T>): Observable<T[]> {
    return source.pipe(
      bufferTime(this.BATCH_UPDATE_INTERVAL),
      filter(batch => batch.length > 0),
      shareReplay(1)
    );
  }

  /**
   * Debounce rapid UI updates to prevent excessive DOM manipulation
   */
  optimizeUIUpdates<T>(source: Observable<T>): Observable<T> {
    return source.pipe(
      debounceTime(this.DEBOUNCE_TIME),
      distinctUntilChanged(),
      shareReplay(1)
    );
  }

  /**
   * Throttle frequent API calls
   */
  optimizeAPIRequests<T>(source: Observable<T>): Observable<T> {
    return source.pipe(
      throttleTime(this.THROTTLE_TIME, undefined, { leading: true, trailing: true }),
      shareReplay(1)
    );
  }

  /**
   * Track lock operation performance
   */
  trackLockOperation<T>(operation: () => Promise<T>): Promise<T> {
    const startTime = performance.now();
    
    return operation().then(result => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      this.recordOperationTime(duration);
      this.incrementMetric('lockOperations');
      
      return result;
    }).catch(error => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      this.recordOperationTime(duration);
      this.incrementMetric('lockOperations');
      
      throw error;
    });
  }

  /**
   * Batch UI updates to reduce rendering overhead
   */
  scheduleUIUpdate(key: string, updateData: any): void {
    this.deferredUpdates.set(key, updateData);
    
    if (!this.updateScheduled) {
      this.updateScheduled = true;
      
      this.ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          this.ngZone.run(() => {
            this.processBatchedUpdates();
          });
        }, this.BATCH_UPDATE_INTERVAL);
      });
    }
  }

  /**
   * Optimize memory usage by cleaning up stale references
   */
  optimizeMemoryUsage(): void {
    // Clean up operation times array if it gets too large
    if (this.operationTimes.length > this.MAX_OPERATION_TIMES) {
      this.operationTimes = this.operationTimes.slice(-this.MAX_OPERATION_TIMES / 2);
    }

    // Clean up deferred updates that are too old
    this.cleanupStaleUpdates();

    // Trigger garbage collection hint (if available)
    if ((window as any).gc) {
      (window as any).gc();
    }
  }

  /**
   * Get current performance metrics
   */
  getPerformanceMetrics(): Observable<PerformanceMetrics> {
    return this.performanceMetrics$.asObservable();
  }

  /**
   * Check if system is under high load
   */
  isUnderHighLoad(): boolean {
    const metrics = this.performanceMetrics$.value;
    const avgResponseTime = metrics.averageResponseTime;
    
    // Consider high load if average response time > 1000ms
    // or if there are many pending operations
    return avgResponseTime > 1000 || 
           this.deferredUpdates.size > 50;
  }

  /**
   * Get optimization recommendations based on current performance
   */
  getOptimizationRecommendations(): string[] {
    const recommendations: string[] = [];
    const metrics = this.performanceMetrics$.value;

    if (metrics.averageResponseTime > 500) {
      recommendations.push('Consider increasing debounce time for UI updates');
    }

    if (this.deferredUpdates.size > 20) {
      recommendations.push('High number of pending UI updates - consider reducing update frequency');
    }

    if (metrics.webSocketMessages > 100) {
      recommendations.push('High WebSocket message volume - consider implementing message filtering');
    }

    if (this.isUnderHighLoad()) {
      recommendations.push('System under high load - consider enabling performance mode');
    }

    return recommendations;
  }

  /**
   * Enable performance mode with more aggressive optimizations
   */
  enablePerformanceMode(): void {
    // Increase debounce and throttle times
    console.log('Performance mode enabled - applying aggressive optimizations');
    
    // You could modify the intervals here or emit an event
    // that other services can listen to for adjusting their behavior
  }

  /**
   * Disable performance mode
   */
  disablePerformanceMode(): void {
    console.log('Performance mode disabled - reverting to normal optimizations');
  }

  /**
   * Create a performance-optimized observable for frequently updating data
   */
  createOptimizedObservable<T>(
    source: Observable<T>,
    options: {
      debounce?: number;
      throttle?: number;
      distinctUntilChanged?: boolean;
      shareReplay?: boolean;
    } = {}
  ): Observable<T> {
    let optimized = source;

    if (options.debounce) {
      optimized = optimized.pipe(debounceTime(options.debounce));
    }

    if (options.throttle) {
      optimized = optimized.pipe(throttleTime(options.throttle));
    }

    if (options.distinctUntilChanged !== false) {
      optimized = optimized.pipe(distinctUntilChanged());
    }

    if (options.shareReplay !== false) {
      optimized = optimized.pipe(shareReplay(1));
    }

    return optimized;
  }

  private initializeBatchProcessing(): void {
    this.batchedUpdates$.pipe(
      bufferTime(this.BATCH_UPDATE_INTERVAL),
      filter(batch => batch.length > 0)
    ).subscribe(batch => {
      this.processBatch(batch);
    });
  }

  private processBatchedUpdates(): void {
    if (this.deferredUpdates.size > 0) {
      const updates = Array.from(this.deferredUpdates.entries());
      this.deferredUpdates.clear();
      
      // Process all batched updates
      updates.forEach(([key, data]) => {
        this.batchedUpdates$.next({ key, data });
      });
      
      this.incrementMetric('uiUpdates', updates.length);
    }
    
    this.updateScheduled = false;
  }

  private processBatch(batch: any[]): void {
    // Emit batched updates
    batch.forEach(update => {
      // Process individual update
      this.processUpdate(update);
    });
  }

  private processUpdate(update: any): void {
    // This would be implemented based on specific update types
    console.log('Processing batched update:', update);
  }

  private recordOperationTime(duration: number): void {
    this.operationTimes.push(duration);
    
    if (this.operationTimes.length > this.MAX_OPERATION_TIMES) {
      this.operationTimes.shift();
    }
    
    // Update average response time
    const avg = this.operationTimes.reduce((sum, time) => sum + time, 0) / this.operationTimes.length;
    const currentMetrics = this.performanceMetrics$.value;
    
    this.performanceMetrics$.next({
      ...currentMetrics,
      averageResponseTime: avg
    });
  }

  private incrementMetric(metric: keyof PerformanceMetrics, amount: number = 1): void {
    const currentMetrics = this.performanceMetrics$.value;
    const newMetrics = { ...currentMetrics };
    
    if (typeof newMetrics[metric] === 'number') {
      (newMetrics[metric] as number) += amount;
    }
    
    this.performanceMetrics$.next(newMetrics);
  }

  private startPerformanceMonitoring(): void {
    // Monitor memory usage if available
    if ('memory' in performance) {
      timer(0, 5000).subscribe(() => {
        const memory = (performance as any).memory;
        if (memory) {
          const currentMetrics = this.performanceMetrics$.value;
          this.performanceMetrics$.next({
            ...currentMetrics,
            memoryUsage: memory.usedJSHeapSize / 1024 / 1024 // MB
          });
        }
      });
    }

    // Periodic cleanup
    timer(0, 30000).subscribe(() => {
      this.optimizeMemoryUsage();
    });
  }

  private cleanupStaleUpdates(): void {
    // For now, just clear all deferred updates older than 5 seconds
    // In a real implementation, you'd track timestamps
    if (this.deferredUpdates.size > 100) {
      this.deferredUpdates.clear();
    }
  }
}