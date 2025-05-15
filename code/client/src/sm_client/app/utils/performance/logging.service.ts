import { Injectable } from '@angular/core';

/**
 * Logging levels for application-wide consistent logging
 */
export enum LogLevel {
  TRACE = 0,
  DEBUG = 1,
  INFO = 2,
  WARN = 3,
  ERROR = 4,
  NONE = 5
}

/**
 * Environment configuration for the logging service
 */
export interface LoggingConfig {
  minLevel: LogLevel;
  enableConsole: boolean;
  redactSensitiveInfo: boolean;
  format?: string;
}

/**
 * Application-wide logging service
 * 
 * This service provides a centralized way to handle logging throughout the application
 * with environment-aware configuration (dev/staging/production).
 * 
 * TODO: Phase 2 - Enhance with remote logging capabilities
 * TODO: Phase 2 - Add log aggregation and analysis features
 * TODO: Phase 2 - Implement contextual logging with component/module identification
 */
@Injectable({
  providedIn: 'root'
})
export class LoggingService {
  private config: LoggingConfig = {
    minLevel: LogLevel.INFO, // Default level
    enableConsole: true,     // Enable console logging by default
    redactSensitiveInfo: false // Don't redact in development
  };

  /**
   * Configure the logging service
   * @param config Logging configuration
   */
  configure(config: Partial<LoggingConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Check if logging is enabled for the specified level
   * @param level Log level to check
   */
  isEnabled(level: LogLevel): boolean {
    return level >= this.config.minLevel && this.config.enableConsole;
  }

  /**
   * Log a message at TRACE level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  trace(message: any, ...optionalParams: any[]): void {
    this.log(LogLevel.TRACE, message, ...optionalParams);
  }

  /**
   * Log a message at DEBUG level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  debug(message: any, ...optionalParams: any[]): void {
    this.log(LogLevel.DEBUG, message, ...optionalParams);
  }

  /**
   * Log a message at INFO level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  info(message: any, ...optionalParams: any[]): void {
    this.log(LogLevel.INFO, message, ...optionalParams);
  }

  /**
   * Log a message at WARN level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  warn(message: any, ...optionalParams: any[]): void {
    this.log(LogLevel.WARN, message, ...optionalParams);
  }

  /**
   * Log a message at ERROR level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  error(message: any, ...optionalParams: any[]): void {
    this.log(LogLevel.ERROR, message, ...optionalParams);
  }

  /**
   * Generic logging method
   * @param level Log level
   * @param message Message or object to log
   * @param optionalParams Additional parameters
   */
  private log(level: LogLevel, message: any, ...optionalParams: any[]): void {
    if (!this.isEnabled(level)) {
      return;
    }

    // Process and potentially redact sensitive information
    const processedMessage = this.processSensitiveInfo(message);
    const processedParams = optionalParams.map(param => this.processSensitiveInfo(param));

    // Log to console based on level
    switch (level) {
      case LogLevel.TRACE:
      case LogLevel.DEBUG:
        console.debug(processedMessage, ...processedParams);
        break;
      case LogLevel.INFO:
        console.info(processedMessage, ...processedParams);
        break;
      case LogLevel.WARN:
        console.warn(processedMessage, ...processedParams);
        break;
      case LogLevel.ERROR:
        console.error(processedMessage, ...processedParams);
        break;
    }
  }

  /**
   * Process potentially sensitive information
   * @param data Data to process
   * @returns Processed data with sensitive information redacted if configured
   */
  private processSensitiveInfo(data: any): any {
    // Return quickly if redaction is disabled or data is primitive
    if (!this.config.redactSensitiveInfo || 
        data === null || 
        data === undefined || 
        typeof data !== 'object') {
      return data;
    }

    // Clone the data to avoid modifying the original
    const clonedData = Array.isArray(data) 
      ? [...data] 
      : { ...data };

    // List of field names that might contain sensitive information
    const sensitiveFields = [
      'password', 'token', 'secret', 'apiKey', 'key', 'credential', 
      'ssn', 'socialSecurity', 'creditCard', 'accountNumber'
    ];

    // Process object or array recursively
    if (Array.isArray(clonedData)) {
      return clonedData.map(item => this.processSensitiveInfo(item));
    } else {
      // Check for sensitive fields and redact them
      for (const key in clonedData) {
        if (clonedData.hasOwnProperty(key)) {
          if (sensitiveFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
            clonedData[key] = '***REDACTED***';
          } else if (typeof clonedData[key] === 'object' && clonedData[key] !== null) {
            clonedData[key] = this.processSensitiveInfo(clonedData[key]);
          }
        }
      }
      return clonedData;
    }
  }
}