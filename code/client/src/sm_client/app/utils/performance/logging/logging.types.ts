/**
 * Logging levels for the application
 * The order is important - higher numbers are more severe
 */
export enum LogLevel {
  TRACE = 0,  // Keeping for backward compatibility
  DEBUG = 1,
  INFO = 2,
  WARN = 3,
  ERROR = 4,
  FATAL = 5,  // Keeping for backward compatibility
  NONE = 6    // Keeping for backward compatibility
}

/**
 * Log categories for module-based filtering
 */
export enum LogCategory {
  APPLICATION = 'app',
  NETWORK = 'network',
  SECURITY = 'security',
  PERFORMANCE = 'performance',
  UI = 'ui',
  DATABASE = 'database',
  AUTHENTICATION = 'auth',
  BUSINESS_LOGIC = 'business',
  MODULE_NC = 'nonconformance',
  MODULE_DM = 'documentManagement',
  MODULE_CA = 'correctiveAction',
  MODULE_IP = 'inspectionProcess',
  MODULE_SFE = 'shopFloorExecution',
  MODULE_AM = 'auditManagement',
  SYSTEM = 'system',
  // Adding these for compatibility with existing code
  'editor' = 'editor',
  'editor-templates' = 'editor-templates'
}

/**
 * Log entry structure for storing and transmitting logs
 */
export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  category: LogCategory;
  message: string;
  data?: any;
  userId?: string;
  userName?: string;
  component?: string;
  sessionId?: string;
  context?: Record<string, any>;
  error?: {
    name?: string;
    message?: string;
    stack?: string;
  };
}

/**
 * Configuration for the logging system
 */
export interface LoggingConfig {
  /** Minimum log level to process */
  minLevel: LogLevel;
  
  /** Whether to enable console logging */
  enableConsole: boolean;
  
  /** Whether to enable server logging */
  enableServer?: boolean;
  
  /** Server endpoint for logging */
  serverEndpoint?: string;
  
  /** Whether to redact sensitive information (ITAR compliance) */
  redactSensitiveInfo?: boolean;
  
  /** Number of log entries to batch before sending to server */
  batchSize?: number;
  
  /** Interval in milliseconds to flush logs to server */
  flushInterval?: number;
  
  /** Optional application context to include with every log */
  context?: Record<string, any>;
  
  /** Logging format template (for backward compatibility) */
  format?: string;
}

/**
 * Interface for logger implementations (for backward compatibility)
 */
export interface ILogger {
  /**
   * Log a message
   * @param entry Log entry to record
   */
  log(entry: LogEntry): void;
  
  /**
   * Flush any pending logs
   */
  flush(): Promise<void>;
}