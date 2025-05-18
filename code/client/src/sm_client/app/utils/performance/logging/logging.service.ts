import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { LogLevel, LogCategory, LogEntry, LoggingConfig } from './logging.types';
// We'll use direct injection without tokens in our simplified version
import { v4 as uuidv4 } from 'uuid';
import { Observable, Subject } from 'rxjs';

/**
 * Simplified Logging Service for TIP Application
 * 
 * Core logging functionality with ITAR compliance features
 * Optimized for performance and security with minimal complexity
 * 
 * Usage:
 * ```typescript
 * // Basic usage
 * loggingService.info('User logged in', { userId: 123 });
 * 
 * // With category
 * loggingService.info('API request complete', { endpoint: '/api/data' }, LogCategory.NETWORK);
 * 
 * // Error logging
 * try {
 *   // some code that might throw
 * } catch (error) {
 *   loggingService.error('Operation failed', { recordId: 42 }, LogCategory.APPLICATION, error);
 * }
 * 
 * // Component-specific logging
 * const logger = loggingService.forComponent('UserProfileComponent');
 * logger.debug('Component initialized');
 * ```
 */
@Injectable({
  providedIn: 'root'
})
export class LoggingService implements OnDestroy {
  private readonly DEFAULT_CONFIG: LoggingConfig = {
    minLevel: LogLevel.INFO,
    enableConsole: true,
    enableServer: false,
    redactSensitiveInfo: true,
    batchSize: 50,
    flushInterval: 30000 // 30 seconds
  };

  private config: LoggingConfig;
  private readonly sessionId: string;
  private readonly appContext: Record<string, any>;
  private contextStack: Array<Record<string, any>> = [];
  private logStream = new Subject<LogEntry>();
  private flushTimer: number | null = null;
  private pendingLogs: LogEntry[] = [];
  
  // ITAR-sensitive fields that should be redacted
  private sensitiveFields = [
    'password', 'token', 'secret', 'apiKey', 'key', 'credential',
    'ssn', 'socialSecurity', 'creditCard', 'accountNumber', 'auth'
  ];

  /**
   * Observable stream of all logs
   */
  public readonly logs$: Observable<LogEntry> = this.logStream.asObservable();

  constructor(
    private zone: NgZone,
    // Simplified constructor - direct injection
    private configLoaderService?: any // We would import ConfigLoaderService here in a real implementation
  ) {
    // Set default configuration
    this.config = { ...this.DEFAULT_CONFIG };
    
    // Generate a unique session ID
    this.sessionId = uuidv4();
    
    // Initialize empty application context
    this.appContext = { application: 'TIP' };
    
    // Log service initialization with defaults
    this.info('Logging service initialized with defaults', null, LogCategory.SYSTEM);
    
    // Load configuration if the service is available
    if (this.configLoaderService) {
      try {
        this.configLoaderService.loadConfig().subscribe(
          config => {
            // Update configuration with values from server
            this.config = { ...this.DEFAULT_CONFIG, ...config };
            // Apply configuration changes
            this.setupLogging();
            this.info('Logging configuration updated from server', null, LogCategory.SYSTEM);
          },
          error => {
            console.warn('Failed to load logging config, using defaults', error);
          }
        );
      } catch (error) {
        console.warn('Error loading logging configuration', error);
      }
    }
  }

  /**
   * Log a debug message
   */
  debug(message: string, data?: any, category: LogCategory = LogCategory.APPLICATION, error?: Error): void {
    this.log(LogLevel.DEBUG, message, data, category, error);
  }

  /**
   * Log an informational message
   */
  info(message: string, data?: any, category: LogCategory = LogCategory.APPLICATION, error?: Error): void {
    this.log(LogLevel.INFO, message, data, category, error);
  }

  /**
   * Log a warning message
   */
  warn(message: string, data?: any, category: LogCategory = LogCategory.APPLICATION, error?: Error): void {
    this.log(LogLevel.WARN, message, data, category, error);
  }

  /**
   * Log an error message
   */
  error(message: string, data?: any, category: LogCategory = LogCategory.APPLICATION, error?: Error): void {
    this.log(LogLevel.ERROR, message, data, category, error);
  }

  /**
   * Create a component-specific logger
   */
  forComponent(componentName: string): LoggingContextWrapper {
    return new LoggingContextWrapper(this, { component: componentName });
  }

  /**
   * Push a context object onto the context stack
   */
  pushContext(context: Record<string, any>): void {
    this.contextStack.push(context);
  }

  /**
   * Pop the last context object from the context stack
   */
  popContext(): Record<string, any> | undefined {
    return this.contextStack.pop();
  }

  /**
   * Flush all pending logs to the server
   */
  flush(): Promise<void> {
    if (this.pendingLogs.length === 0 || !this.config.enableServer) {
      return Promise.resolve();
    }

    return new Promise<void>((resolve, reject) => {
      this.zone.runOutsideAngular(() => {
        try {
          const logsToSend = [...this.pendingLogs];
          this.pendingLogs = [];
          
          // Send logs to server
          const endpoint = this.config.serverEndpoint || '/api/logs';
          fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(logsToSend)
          })
          .then(response => {
            if (!response.ok) {
              throw new Error(`HTTP error ${response.status}`);
            }
            resolve();
          })
          .catch(error => {
            // On error, put logs back in the queue
            this.pendingLogs = [...logsToSend, ...this.pendingLogs];
            reject(error);
          });
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  /**
   * Main logging method for internal use
   */
  private log(
    level: LogLevel, 
    message: string, 
    data?: any, 
    category: LogCategory = LogCategory.APPLICATION,
    error?: Error,
    context?: Record<string, any>
  ): void {
    // Skip if below minimum level
    if (level < this.config.minLevel) {
      return;
    }

    try {
      // Create log entry
      const entry = this.createLogEntry(level, message, data, category, error, context);
      
      // Notify subscribers
      this.logStream.next(entry);
      
      // Log to console
      if (this.config.enableConsole) {
        this.logToConsole(entry);
      }
      
      // Queue for server delivery
      if (this.config.enableServer) {
        this.zone.runOutsideAngular(() => {
          try {
            this.pendingLogs.push(entry);
            
            // Auto-flush when batch size reached
            if (this.config.batchSize && this.pendingLogs.length >= this.config.batchSize) {
              this.flush().catch(error => {
                console.error('Error flushing logs:', error);
              });
            }
          } catch (error) {
            console.error('Error queuing log for server:', error);
          }
        });
      }
    } catch (error) {
      // Fallback if something goes wrong in our logging logic
      console.error('Logging error:', error);
    }
  }

  /**
   * Log to console with appropriate formatting
   */
  private logToConsole(entry: LogEntry): void {
    const timestamp = new Date(entry.timestamp).toLocaleTimeString();
    const prefix = `[${timestamp}] [${LogLevel[entry.level]}] [${entry.category}]`;
    
    const logData = entry.data ? [entry.data] : [];
    if (entry.error) {
      logData.push(entry.error);
    }
    
    switch (entry.level) {
      case LogLevel.DEBUG:
        console.debug(`${prefix} ${entry.message}`, ...logData);
        break;
      case LogLevel.INFO:
        console.info(`${prefix} ${entry.message}`, ...logData);
        break;
      case LogLevel.WARN:
        console.warn(`${prefix} ${entry.message}`, ...logData);
        break;
      case LogLevel.ERROR:
      default:
        console.error(`${prefix} ${entry.message}`, ...logData);
        break;
    }
  }

  /**
   * Create a standardized log entry
   */
  private createLogEntry(
    level: LogLevel,
    message: string,
    data?: any,
    category: LogCategory = LogCategory.APPLICATION,
    error?: Error,
    additionalContext?: Record<string, any>
  ): LogEntry {
    // Get current user information if available
    const user = this.getCurrentUser();
    
    // Merge context from all sources
    const mergedContext = {
      ...this.appContext,
      ...this.getMergedContextFromStack(),
      ...(additionalContext || {})
    };
    
    // Process error information if provided
    const errorInfo = error ? {
      name: error.name,
      message: error.message,
      stack: error.stack
    } : undefined;
    
    // Redact sensitive information if configured
    const processedData = this.config.redactSensitiveInfo && data 
      ? this.redactSensitiveInfo(data)
      : data;
    
    // Create the log entry
    return {
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      data: processedData,
      userId: user?.id,
      userName: user?.name,
      component: mergedContext.component,
      sessionId: this.sessionId,
      context: mergedContext,
      error: errorInfo
    };
  }

  /**
   * Merge context objects from stack
   */
  private getMergedContextFromStack(): Record<string, any> {
    if (this.contextStack.length === 0) {
      return {};
    }
    
    return this.contextStack.reduce(
      (merged, context) => ({ ...merged, ...context }),
      {}
    );
  }

  /**
   * Redact sensitive information from objects (ITAR compliance)
   */
  private redactSensitiveInfo(data: any): any {
    // Handle non-objects and null/undefined
    if (data === null || data === undefined || typeof data !== 'object') {
      return data;
    }
    
    // Handle arrays with proper deep cloning through recursion
    if (Array.isArray(data)) {
      return data.map(item => this.redactSensitiveInfo(item));
    }
    
    // Handle objects with proper deep cloning
    const result: Record<string, any> = {};
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        // Check if key contains sensitive field names
        if (this.sensitiveFields.some(field => 
            key.toLowerCase().includes(field.toLowerCase()))) {
          // Redact sensitive information
          result[key] = '***REDACTED***';
        } 
        // Recursively process nested objects
        else if (typeof data[key] === 'object' && data[key] !== null) {
          result[key] = this.redactSensitiveInfo(data[key]);
        }
        // Copy non-sensitive primitive values directly
        else {
          result[key] = data[key];
        }
      }
    }
    return result;
  }

  /**
   * Get current user information - meant to be overridden by application
   */
  protected getCurrentUser(): { id?: string, name?: string } | undefined {
    return undefined;
  }

  /**
   * Set up logging based on current configuration
   */
  private setupLogging(): void {
    // Cleanup existing resources
    if (this.flushTimer !== null) {
      window.clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    
    // Set up server logging if enabled
    if (this.config.enableServer) {
      this.setupPeriodicFlush();
      this.setupUnloadHandler();
    }
  }
  
  /**
   * Set up periodic flush for server logging
   */
  private setupPeriodicFlush(): void {
    // Run outside Angular zone to prevent change detection cycles
    this.zone.runOutsideAngular(() => {
      this.flushTimer = window.setInterval(() => {
        if (this.pendingLogs.length > 0) {
          this.flush().catch(error => {
            console.error('Error flushing logs:', error);
          });
        }
      }, this.config.flushInterval);
    });
  }

  /**
   * Set up handler for window unload to flush logs
   * 
   * Uses navigator.sendBeacon which is specifically designed for this use case.
   * The browser will attempt to send this data in the background even as the page unloads.
   * There is no way to know if the beacon was successfully delivered during unload,
   * as the page is being destroyed and we can't track the response.
   */
  private setupUnloadHandler(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('beforeunload', () => {
        if (this.pendingLogs.length > 0) {
          try {
            // Use navigator.sendBeacon for reliable delivery during page unload
            const endpoint = this.config.serverEndpoint || '/api/logs';
            const blob = new Blob([JSON.stringify(this.pendingLogs)], { type: 'application/json' });
            
            // sendBeacon returns boolean success for queuing, not delivery
            const queued = navigator.sendBeacon(endpoint, blob);
            
            // We can't actually handle failures here since page is unloading,
            // but this is useful for clarity in code review
            if (!queued) {
              // In a real implementation we might want to store logs in localStorage 
              // for sending on next load - but that's beyond scope of our minimal approach
            }
          } catch (error) {
            // We can't handle errors during page unload
            // Page is being destroyed and no UI is available to show errors
            // Any alert() would block unload and create poor UX
          }
        }
      });
    });
  }
  
  /**
   * Clean up resources when service is destroyed
   */
  ngOnDestroy(): void {
    try {
      // Flush any remaining logs
      if (this.pendingLogs.length > 0 && this.config.enableServer) {
        this.flush().catch(error => {
          console.error('Error flushing logs during service destruction:', error);
        });
      }
      
      // Clear timer
      if (this.flushTimer !== null) {
        window.clearInterval(this.flushTimer);
        this.flushTimer = null;
      }
      
      // Complete subject to prevent memory leaks
      this.logStream.complete();
    } catch (error) {
      console.error('Error during logging service cleanup:', error);
    }
  }
}

/**
 * Wrapper class for context-specific logging
 */
export class LoggingContextWrapper {
  constructor(
    private logger: LoggingService,
    private context: Record<string, any>
  ) {}

  debug(message: string, data?: any, category?: LogCategory, error?: Error): void {
    this.logger.pushContext(this.context);
    this.logger.debug(message, data, category, error);
    this.logger.popContext();
  }

  info(message: string, data?: any, category?: LogCategory, error?: Error): void {
    this.logger.pushContext(this.context);
    this.logger.info(message, data, category, error);
    this.logger.popContext();
  }

  warn(message: string, data?: any, category?: LogCategory, error?: Error): void {
    this.logger.pushContext(this.context);
    this.logger.warn(message, data, category, error);
    this.logger.popContext();
  }

  error(message: string, data?: any, category?: LogCategory, error?: Error): void {
    this.logger.pushContext(this.context);
    this.logger.error(message, data, category, error);
    this.logger.popContext();
  }

  withContext(additionalContext: Record<string, any>): LoggingContextWrapper {
    return new LoggingContextWrapper(
      this.logger,
      { ...this.context, ...additionalContext }
    );
  }
}