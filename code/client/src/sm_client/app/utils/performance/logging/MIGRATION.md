# Migrating to the Simplified Logging Service

This document provides guidance for migrating from console-based logging to our streamlined logging service.

## Overview

Our simplified logging service offers significant advantages over direct console usage:

1. **Consistent formatting** with timestamps and context information
2. **Security-focused design** with automatic sensitive data redaction
3. **ITAR compliance** built into the core implementation
4. **Performance optimization** with zone management
5. **Context-aware logging** with component and session tracking
6. **Server integration** with efficient batch processing

## Setup

### Import and use the LoggingService in your components

```typescript
import { Component } from '@angular/core';
import { LoggingService, LogCategory } from 'src/sm_client/app/utils/performance/logging';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent {
  constructor(private loggingService: LoggingService) {
    this.loggingService.info('UserProfileComponent initialized', 
      { userId: 123 }, 
      LogCategory.MODULE_NC
    );
  }
}
```

## Migration Patterns

### Direct Console Calls

#### Before:

```typescript
console.log('User logged in:', user);
console.error('Failed to save data:', error);
```

#### After:

```typescript
this.loggingService.info('User logged in', { user: user });
this.loggingService.error('Failed to save data', { id: data.id }, LogCategory.APPLICATION, error);
```

### Component-Specific Logging

#### Before:

```typescript
console.log('[UserProfileComponent] Loading user data');
```

#### After:

```typescript
// Create a component-specific logger
private logger = this.loggingService.forComponent('UserProfileComponent');
this.logger.info('Loading user data');
```

### Error Logging

#### Before:

```typescript
try {
  // some operation
} catch (error) {
  console.error('Operation failed:', error);
  // handle error
}
```

#### After:

```typescript
try {
  // some operation
} catch (error) {
  this.loggingService.error('Operation failed', 
    { operation: 'saveData', id: record.id }, 
    LogCategory.BUSINESS_LOGIC, 
    error
  );
  // handle error
}
```

### Conditional Logging

#### Before:

```typescript
if (DEBUG_MODE) {
  console.log('Debug info:', data);
}
```

#### After:

```typescript
// The service automatically filters based on the configured log level
this.loggingService.debug('Debug info', data);
```

## Security & ITAR Compliance

The logging service automatically redacts sensitive information to comply with ITAR requirements. Fields containing any of the following words are automatically redacted:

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

For example:
```typescript
// This data
const data = { password: "secret123", userId: 42 };
this.loggingService.info("User updated", data);

// Will be logged as
// { password: "***REDACTED***", userId: 42 }
```

## Best Practices

1. **Use appropriate log levels** based on the information's importance:
   - `debug`: Detailed information useful during development
   - `info`: General information about application flow
   - `warn`: Potential issues that don't prevent the application from working
   - `error`: Errors that impact functionality

2. **Include context information** with your logs:
   - Record IDs for database operations
   - User IDs for user-specific operations
   - Business operation names for complex processes

3. **Use structured logging** instead of string concatenation:
   ```typescript
   // Don't:
   this.loggingService.info('User ' + userId + ' updated record ' + recordId);
   
   // Do:
   this.loggingService.info('User updated record', { userId, recordId });
   ```

4. **Categorize logs properly** to enable effective filtering:
   - Use the most specific category that applies
   - For cross-cutting concerns, use the APPLICATION category

5. **Avoid logging sensitive information** such as:
   - Passwords or tokens
   - Full credit card numbers
   - Personal identification information
   - The logging service will redact sensitive fields, but be cautious