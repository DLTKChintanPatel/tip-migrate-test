# TIP Application Simplified Logging System

## Overview

The TIP Application Simplified Logging System provides a streamlined, security-focused logging solution for the TIP application. It is designed to balance performance, simplicity, and ITAR compliance requirements.

## Features

### Core Features

- **Log Level Filtering**: Configure minimum log level for different environments
- **Category-Based Organization**: Organize logs by module or functional area
- **Context-Aware Logging**: Track component, session, and contextual information
- **Sensitive Information Redaction**: Automatically redact sensitive data for ITAR compliance
- **Performance Optimization**: Zone management to minimize impact on UI responsiveness
- **Error Capture**: Proper capture and formatting of error information
- **Structured Logging**: Support for structured data with logs

### Security Features

- **Automatic Data Sanitization**: Built-in redaction of sensitive fields
- **ITAR Compliance**: Security-focused design for defense industry requirements
- **Minimal Data Exposure**: Only essential data is transferred between client and server
- **Rate Limiting**: Server-side protection against log flooding
- **Bounded Resource Usage**: Prevention of memory leaks and resource exhaustion

## Usage

### Basic Logging

```typescript
import { LoggingService, LogCategory } from '@app/utils/performance/logging';

@Component({...})
export class MyComponent {
  constructor(private loggingService: LoggingService) {}
  
  doSomething() {
    this.loggingService.info('Operation started', { id: 123 });
    
    try {
      // Some operation
      this.loggingService.info('Operation completed successfully');
    } catch (error) {
      this.loggingService.error('Operation failed', { id: 123 }, LogCategory.APPLICATION, error);
    }
  }
}
```

### Component-Specific Logging

```typescript
import { Component } from '@angular/core';
import { LoggingService } from '@app/utils/performance/logging';

@Component({...})
export class UserProfileComponent {
  private logger;
  
  constructor(loggingService: LoggingService) {
    // Create a logger with component context
    this.logger = loggingService.forComponent('UserProfileComponent');
  }
  
  ngOnInit() {
    this.logger.debug('Component initialized');
    this.logger.info('Loading user data');
  }
}
```

### Contextual Logging

```typescript
// Add additional context information for a specific operation
const transactionLogger = this.loggingService.withContext({ 
  transactionId: 'TX123', 
  userId: this.currentUser.id 
});

transactionLogger.info('Transaction started');
// Process transaction
transactionLogger.info('Transaction completed');
```

## Log Levels

The logging service supports four log levels:

| Level | Method | When to Use |
|-------|--------|-------------|
| DEBUG | `loggingService.debug()` | Detailed information for development |
| INFO | `loggingService.info()` | General operational information |
| WARN | `loggingService.warn()` | Potential issues or unexpected behavior |
| ERROR | `loggingService.error()` | Runtime errors and exceptional conditions |

## Log Categories

Logs can be categorized for better organization:

| Category | Use Case |
|----------|----------|
| APPLICATION | General application logs |
| NETWORK | API calls, network requests, etc. |
| SECURITY | Authentication, authorization, etc. |
| PERFORMANCE | Performance measurements |
| UI | User interface interactions |
| DATABASE | Database operations |
| AUTHENTICATION | Login/logout operations |
| BUSINESS_LOGIC | Business rule processing |
| MODULE_NC | Nonconformance module logs |
| MODULE_DM | Document Management module logs |
| MODULE_CA | Corrective Action module logs |

## Configuration

The logging service is configured with sensible defaults but can be adjusted through server configuration:

```typescript
{
  "minLevel": "INFO",          // Minimum level to log (DEBUG, INFO, WARN, ERROR)
  "enableConsole": true,       // Whether to output logs to the console
  "enableServer": false,       // Whether to send logs to the server
  "redactSensitiveInfo": true, // Always true for ITAR compliance
  "batchSize": 50,             // Number of logs to batch before sending to server
  "flushInterval": 30000       // Interval (ms) to flush logs to server
}
```

## Security Considerations

### Sensitive Data Redaction

The logging service automatically redacts fields containing these keywords:
- password
- token
- secret
- apiKey
- key
- credential
- ssn
- socialSecurity
- creditCard
- accountNumber
- auth

### Server-Side Security

The server implementation provides:
- Rate limiting to prevent abuse
- Data sanitization for ITAR compliance
- Bounded queue with discard policy to prevent resource exhaustion
- Thread pool management for non-blocking operation

## Best Practices

1. **Use appropriate log levels** - Don't log everything as ERROR or INFO
2. **Include context with logs** - Add IDs and relevant data to aid debugging
3. **Use structured logging** - Pass objects rather than concatenating strings
4. **Be mindful of sensitive data** - Avoid logging PII or credentials
5. **Log important lifecycle events** - Component initialization, major state changes
6. **Use component-specific loggers** - For better context and organization
7. **Include error objects** - When catching exceptions, include the error object in logs

For more detailed migration guidance, see [MIGRATION.md](./MIGRATION.md).