import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PerformanceConfigService } from './environment';

export interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  description?: string;
}

export interface ComponentRenderMetric {
  componentName: string;
  renderTime: number;
  timestamp: number;
}

export interface KeystrokeResponseMetric {
  componentName: string;
  inputId: string;
  responseTime: number;
  timestamp: number;
}

/**
 * Service for monitoring application performance
 * Used to measure and track performance metrics during optimization efforts
 */
@Injectable({
  providedIn: 'root'
})
export class PerformanceMonitorService implements OnDestroy {
  // Animation frame tracking with automatic cleanup
  private readonly animationFrameRegistry = new Map<number, {timestamp: number}>();
  private frameCleanupInterval: number | null = null;
  private metrics = new BehaviorSubject<PerformanceMetric[]>([]);
  private componentRenderMetrics = new BehaviorSubject<ComponentRenderMetric[]>([]);
  private keystrokeMetrics = new BehaviorSubject<KeystrokeResponseMetric[]>([]);

  constructor(private configService: PerformanceConfigService) {
    // Set up stale frame cleanup interval
    this.setupFrameCleanup();
  }
  
  /**
   * Set up automatic cleanup for stale animation frames
   */
  private setupFrameCleanup(): void {
    // Set an interval to periodically check for and clean up stale animation frames
    this.frameCleanupInterval = window.setInterval(() => {
      const now = Date.now();
      const staleThreshold = 10000; // 10 seconds
      
      // Check for and cancel stale animation frames
      const staleFrameIds: number[] = [];
      this.animationFrameRegistry.forEach((data, id) => {
        if (now - data.timestamp > staleThreshold) {
          try {
            cancelAnimationFrame(id);
          } catch (err) {
            // Ignore errors for stale frames
          }
          staleFrameIds.push(id);
        }
      });
      
      // Remove stale frames from registry
      staleFrameIds.forEach(id => {
        this.animationFrameRegistry.delete(id);
      });
    }, 30000); // Run every 30 seconds
  }
  
  /**
   * Clean up resources when service is destroyed
   */
  ngOnDestroy(): void {
    // Clean up the frame cleanup interval
    if (this.frameCleanupInterval !== null) {
      try {
        clearInterval(this.frameCleanupInterval);
      } catch (err) {
        // Ignore errors during cleanup
      }
      this.frameCleanupInterval = null;
    }
    
    // Cancel all tracked animation frames
    this.cleanup();
  }

  // Define log levels for more granular control
  readonly LOG_LEVELS = {
    NONE: 0,      // No logging
    ERROR: 1,     // Errors only
    WARNING: 2,   // Warnings and errors
    INFO: 3,      // Informational messages, warnings and errors
    DEBUG: 4,     // Detailed debug info, informational, warnings and errors
    VERBOSE: 5    // All logs including verbose debugging data
  };
  
  // Current log level - initialized from config when available
  private currentLogLevel: number = this.LOG_LEVELS.INFO;

  // Set up log categories for filtering
  private readonly LOG_CATEGORIES = {
    COMPONENT_RENDER: 'component-render',
    KEYSTROKE_RESPONSE: 'keystroke',
    CHANGE_DETECTION: 'change-detection',
    MEMORY: 'memory',
    DATA_PROCESSING: 'data',
    GENERAL: 'general'
  };

  // Performance thresholds for classification
  private readonly PERFORMANCE_THRESHOLDS = {
    CRITICAL: 200,   // >= 200ms is critical (red)
    WARNING: 100,    // >= 100ms is warning (yellow)
    GOOD: 50,        // >= 50ms is good (green)
    EXCELLENT: 0     // < 50ms is excellent (blue)
  };
  
  /**
   * Configure logging settings
   * @param enableLogging Whether to enable logging
   * @param logLevel Log level to use (0-5)
   */
  configureLogging(enableLogging: boolean, logLevel: number = this.LOG_LEVELS.INFO): void {
    // Set log level based on config if logging is enabled
    this.currentLogLevel = enableLogging ? 
      Math.max(0, Math.min(this.LOG_LEVELS.VERBOSE, logLevel)) : 
      this.LOG_LEVELS.NONE;
  }
  
  /**
   * Check if logging is enabled for a specific level
   * @param level Log level to check
   * @returns Whether logging is enabled for the specified level
   */
  private isLoggingEnabled(level: number): boolean {
    // Check if logging is enabled at all
    if (!this.configService.getCurrentConfig().enableConsoleLogging) {
      return false;
    }
    
    // Check if requested log level is enabled
    return level <= this.currentLogLevel;
  }

  /**
   * Log a message if the specified level is enabled
   * @param level Log level (see LOG_LEVELS)
   * @param category Log category for filtering
   * @param message Message to log
   * @param data Additional data to log
   */
  private log(level: number, category: string, message: string, data?: any): void {
    if (!this.isLoggingEnabled(level)) {
      return;
    }
    
    const timestamp = new Date().toISOString().substr(11, 12); // HH:MM:SS.sss
    const prefix = `[Performance:${category}]`;
    
    switch (level) {
      case this.LOG_LEVELS.ERROR:
        console.error(`${prefix} ${message}`, data);
        break;
      case this.LOG_LEVELS.WARNING:
        console.warn(`${prefix} ${message}`, data);
        break;
      case this.LOG_LEVELS.INFO:
        console.info(`${prefix} ${message}`, data);
        break;
      case this.LOG_LEVELS.DEBUG:
        console.debug(`${prefix} ${message}`, data);
        break;
      case this.LOG_LEVELS.VERBOSE:
        console.log(`${prefix} ${timestamp} ${message}`, data);
        break;
      default:
        // Don't log anything for NONE
        break;
    }
  }
  
  /**
   * Classify performance metric severity based on value
   * @param value Performance metric value (ms)
   * @returns Log level for this metric
   */
  private classifyPerformanceMetric(value: number): number {
    if (value >= this.PERFORMANCE_THRESHOLDS.CRITICAL) {
      return this.LOG_LEVELS.ERROR;
    } else if (value >= this.PERFORMANCE_THRESHOLDS.WARNING) {
      return this.LOG_LEVELS.WARNING;
    } else if (value >= this.PERFORMANCE_THRESHOLDS.GOOD) {
      return this.LOG_LEVELS.INFO;
    } else {
      return this.LOG_LEVELS.DEBUG; // Excellent performance is just debug level
    }
  }

  /**
   * Record a generic performance metric
   * @param name Metric name
   * @param value Metric value (typically in milliseconds)
   * @param description Optional description
   * @param category Metric category (defaults to GENERAL)
   */
  recordMetric(
    name: string, 
    value: number, 
    description?: string,
    category: string = this.LOG_CATEGORIES.GENERAL
  ): void {
    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: Date.now(),
      description
    };

    // Store the metric
    const currentMetrics = this.metrics.getValue();
    this.metrics.next([...currentMetrics, metric]);
    
    // Log based on performance classification
    const logLevel = this.classifyPerformanceMetric(value);
    this.log(
      logLevel,
      category,
      `${name}: ${value}ms${description ? ' - ' + description : ''}`
    );
    
    // Add verbose details at highest log level
    if (this.isLoggingEnabled(this.LOG_LEVELS.VERBOSE)) {
      this.log(
        this.LOG_LEVELS.VERBOSE,
        category,
        'Metric details:',
        metric
      );
    }
  }

  /**
   * Record component render time
   * @param componentName Name of the component
   * @param renderTime Time taken to render (ms)
   */
  recordComponentRender(componentName: string, renderTime: number): void {
    const metric: ComponentRenderMetric = {
      componentName,
      renderTime,
      timestamp: Date.now()
    };

    const currentMetrics = this.componentRenderMetrics.getValue();
    this.componentRenderMetrics.next([...currentMetrics, metric]);
    
    // Use granular logging system instead of direct console logs
    const logLevel = this.classifyPerformanceMetric(renderTime);
    this.log(
      logLevel,
      this.LOG_CATEGORIES.COMPONENT_RENDER,
      `Component render - ${componentName}: ${renderTime}ms`
    );
  }

  /**
   * Record keystroke response time
   * @param componentName Name of the component
   * @param inputId Identifier for the input element
   * @param responseTime Time taken to respond to keystroke (ms)
   */
  recordKeystrokeResponse(componentName: string, inputId: string, responseTime: number): void {
    const metric: KeystrokeResponseMetric = {
      componentName,
      inputId,
      responseTime,
      timestamp: Date.now()
    };

    const currentMetrics = this.keystrokeMetrics.getValue();
    this.keystrokeMetrics.next([...currentMetrics, metric]);
    
    // Use granular logging system instead of direct console logs
    const logLevel = this.classifyPerformanceMetric(responseTime);
    this.log(
      logLevel,
      this.LOG_CATEGORIES.KEYSTROKE_RESPONSE,
      `Keystroke response - ${componentName}:${inputId}: ${responseTime}ms`
    );
  }

  /**
   * Start measuring time for an operation
   * @returns Start time in milliseconds
   */
  startMeasurement(): number {
    return performance.now();
  }

  /**
   * End measurement and return elapsed time
   * @param startTime Start time from startMeasurement()
   * @returns Elapsed time in milliseconds
   */
  endMeasurement(startTime: number): number {
    return performance.now() - startTime;
  }

  /**
   * Get all recorded metrics
   */
  getMetrics(): Observable<PerformanceMetric[]> {
    return this.metrics.asObservable();
  }

  /**
   * Get component render metrics
   */
  getComponentRenderMetrics(): Observable<ComponentRenderMetric[]> {
    return this.componentRenderMetrics.asObservable();
  }

  /**
   * Get keystroke response metrics
   */
  getKeystrokeResponseMetrics(): Observable<KeystrokeResponseMetric[]> {
    return this.keystrokeMetrics.asObservable();
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics.next([]);
    this.componentRenderMetrics.next([]);
    this.keystrokeMetrics.next([]);
  }

  /**
   * Measure component render time
   * @param callback Function that renders the component
   * @param componentName Name of the component
   * @returns Cleanup function to cancel measurement if component unmounts
   */
  measureComponentRender(callback: () => void, componentName: string): () => void {
    const startTime = this.startMeasurement();
    callback();
    
    // Use requestAnimationFrame to wait for render to complete
    const frameId = requestAnimationFrame((timestamp) => {
      // Remove from tracking registry
      this.animationFrameRegistry.delete(frameId);
      
      try {
        const renderTime = this.endMeasurement(startTime);
        this.recordComponentRender(componentName, renderTime);
      } catch (err) {
        console.error('Error recording component render time:', err);
      }
    });
    
    // Add to registry with timestamp for tracking
    this.animationFrameRegistry.set(frameId, {timestamp: Date.now()});
    
    // Return cleanup function
    return () => {
      if (this.animationFrameRegistry.has(frameId)) {
        try {
          cancelAnimationFrame(frameId);
        } catch (err) {
          // Silently handle errors during cancellation
        } finally {
          // Always remove from registry
          this.animationFrameRegistry.delete(frameId);
        }
      }
    };
  }
  
  /**
   * Clean up all active animation frames
   * Call this during application shutdown or navigation
   */
  cleanup(): void {
    // Cancel all pending animation frames
    if (this.animationFrameRegistry.size > 0) {
      const frames = Array.from(this.animationFrameRegistry.keys());
      
      for (const frameId of frames) {
        try {
          cancelAnimationFrame(frameId);
        } catch (err) {
          // Silently handle errors
        } finally {
          this.animationFrameRegistry.delete(frameId);
        }
      }
    }
    
    // Clear metrics if needed
    this.metrics.next([]);
    this.componentRenderMetrics.next([]);
    this.keystrokeMetrics.next([]);
  }

  /**
   * Create a performance report based on collected metrics
   * @returns Report as string
   */
  generatePerformanceReport(): string {
    const allMetrics = this.metrics.getValue();
    const componentMetrics = this.componentRenderMetrics.getValue();
    const keystrokeMetrics = this.keystrokeMetrics.getValue();
    
    let report = '# Performance Metrics Report\n\n';
    report += `Generated: ${new Date().toISOString()}\n\n`;
    
    // General metrics summary
    report += '## General Metrics\n\n';
    if (allMetrics.length > 0) {
      report += '| Metric | Average | Min | Max | Count |\n';
      report += '|--------|---------|-----|-----|-------|\n';
      
      // Group metrics by name
      const metricsByName = allMetrics.reduce((acc, metric) => {
        if (!acc[metric.name]) {
          acc[metric.name] = [];
        }
        acc[metric.name].push(metric);
        return acc;
      }, {} as Record<string, PerformanceMetric[]>);
      
      // Generate summary for each metric group
      Object.entries(metricsByName).forEach(([name, metrics]) => {
        const values = metrics.map(m => m.value);
        const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        report += `| ${name} | ${avg.toFixed(2)}ms | ${min.toFixed(2)}ms | ${max.toFixed(2)}ms | ${values.length} |\n`;
      });
    } else {
      report += '*No general metrics recorded*\n\n';
    }
    
    // Component render metrics
    report += '\n## Component Render Times\n\n';
    if (componentMetrics.length > 0) {
      report += '| Component | Average | Min | Max | Count |\n';
      report += '|-----------|---------|-----|-----|-------|\n';
      
      // Group metrics by component name
      const metricsByComponent = componentMetrics.reduce((acc, metric) => {
        if (!acc[metric.componentName]) {
          acc[metric.componentName] = [];
        }
        acc[metric.componentName].push(metric);
        return acc;
      }, {} as Record<string, ComponentRenderMetric[]>);
      
      // Generate summary for each component
      Object.entries(metricsByComponent).forEach(([component, metrics]) => {
        const values = metrics.map(m => m.renderTime);
        const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        report += `| ${component} | ${avg.toFixed(2)}ms | ${min.toFixed(2)}ms | ${max.toFixed(2)}ms | ${values.length} |\n`;
      });
    } else {
      report += '*No component render metrics recorded*\n\n';
    }
    
    // Keystroke response metrics
    report += '\n## Keystroke Response Times\n\n';
    if (keystrokeMetrics.length > 0) {
      report += '| Component:Input | Average | Min | Max | Count |\n';
      report += '|----------------|---------|-----|-----|-------|\n';
      
      // Group metrics by component and input
      const metricsByInput = keystrokeMetrics.reduce((acc, metric) => {
        const key = `${metric.componentName}:${metric.inputId}`;
        if (!acc[key]) {
          acc[key] = [];
        }
        acc[key].push(metric);
        return acc;
      }, {} as Record<string, KeystrokeResponseMetric[]>);
      
      // Generate summary for each input
      Object.entries(metricsByInput).forEach(([input, metrics]) => {
        const values = metrics.map(m => m.responseTime);
        const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        report += `| ${input} | ${avg.toFixed(2)}ms | ${min.toFixed(2)}ms | ${max.toFixed(2)}ms | ${values.length} |\n`;
      });
    } else {
      report += '*No keystroke response metrics recorded*\n\n';
    }
    
    return report;
  }
}