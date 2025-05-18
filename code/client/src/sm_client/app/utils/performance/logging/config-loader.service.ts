import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError, timeout, retry } from 'rxjs/operators';
import { LoggingConfig, LogLevel } from './logging.types';

/**
 * Default logging configuration
 */
export const DEFAULT_LOGGING_CONFIG: LoggingConfig = {
  minLevel: LogLevel.INFO,
  enableConsole: true,
  enableServer: false,
  serverEndpoint: '/api/logs',
  redactSensitiveInfo: true,  // Default to true for ITAR compliance
  batchSize: 50,
  flushInterval: 30000, // 30 seconds
  context: {
    application: 'TIP'
  }
};

/**
 * Simple service to load logging configuration from the server
 */
@Injectable({
  providedIn: 'root'
})
export class LoggingConfigLoaderService {
  private readonly CONFIG_ENDPOINT = '/api/config/logging';
  private readonly TIMEOUT = 5000; // 5 seconds

  constructor(private http: HttpClient) {}

  /**
   * Load logging configuration from the server
   */
  loadConfig(): Observable<LoggingConfig> {
    return this.http.get<any>(this.CONFIG_ENDPOINT).pipe(
      timeout(this.TIMEOUT),
      retry(1),
      map(response => this.processServerConfig(response)),
      catchError((error: HttpErrorResponse) => {
        console.warn(`Failed to load logging configuration: ${error.message}. Using defaults.`);
        return of(DEFAULT_LOGGING_CONFIG);
      })
    );
  }

  /**
   * Process server configuration response
   */
  private processServerConfig(serverConfig: any): LoggingConfig {
    // Start with default config
    const config = { ...DEFAULT_LOGGING_CONFIG };
    
    if (!serverConfig) {
      return config;
    }
    
    try {
      // Only process whitelisted config properties for security
      if (serverConfig.LOGGING_MIN_LEVEL) {
        config.minLevel = this.parseLogLevel(serverConfig.LOGGING_MIN_LEVEL);
      }
      
      if (serverConfig.LOGGING_ENABLE_CONSOLE !== undefined) {
        config.enableConsole = this.parseBoolean(serverConfig.LOGGING_ENABLE_CONSOLE);
      }
      
      if (serverConfig.LOGGING_ENABLE_SERVER !== undefined) {
        config.enableServer = this.parseBoolean(serverConfig.LOGGING_ENABLE_SERVER);
      }
      
      if (serverConfig.LOGGING_BATCH_SIZE) {
        const batchSize = this.parseNumber(serverConfig.LOGGING_BATCH_SIZE, 50);
        // Enforce reasonable limits for security
        config.batchSize = Math.min(Math.max(10, batchSize), 200);
      }
      
      if (serverConfig.LOGGING_FLUSH_INTERVAL) {
        const interval = this.parseNumber(serverConfig.LOGGING_FLUSH_INTERVAL, 30000);
        // Enforce reasonable limits for performance
        config.flushInterval = Math.min(Math.max(5000, interval), 60000);
      }
      
      // ALWAYS enable redaction for ITAR compliance regardless of server config
      config.redactSensitiveInfo = true;
      
    } catch (error) {
      console.error('Error processing server configuration:', error);
      return DEFAULT_LOGGING_CONFIG;
    }
    
    return config;
  }

  /**
   * Parse log level from string
   */
  private parseLogLevel(levelString: string): LogLevel {
    switch (levelString.toUpperCase()) {
      case 'DEBUG':
        return LogLevel.DEBUG;
      case 'INFO':
        return LogLevel.INFO;
      case 'WARN':
        return LogLevel.WARN;
      case 'ERROR':
        return LogLevel.ERROR;
      default:
        return LogLevel.INFO;
    }
  }

  /**
   * Parse boolean from string or boolean
   */
  private parseBoolean(value: any): boolean {
    if (typeof value === 'boolean') {
      return value;
    }
    
    if (typeof value === 'string') {
      return value.toLowerCase() === 'true';
    }
    
    return Boolean(value);
  }

  /**
   * Parse number from string or number
   */
  private parseNumber(value: any, defaultValue: number): number {
    if (typeof value === 'number') {
      return value;
    }
    
    if (typeof value === 'string') {
      const parsed = parseInt(value, 10);
      return isNaN(parsed) ? defaultValue : parsed;
    }
    
    return defaultValue;
  }
}