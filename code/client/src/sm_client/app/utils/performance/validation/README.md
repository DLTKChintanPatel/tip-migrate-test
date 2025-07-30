# Validation State Machine

## Overview

The Validation State Machine provides a robust, reusable solution for managing input validation with proper handling of race conditions between blur and debounced input events. It follows a state machine pattern to ensure validation occurs in the correct order and prevents duplicate processing.

## Problem It Solves

When implementing debounced input fields with OnPush change detection, developers often encounter these challenges:

1. **Race conditions** between blur events and debounced input events
2. **Duplicate validations** when both events fire nearly simultaneously
3. **Complex state management** needed to track validation status
4. **Resource cleanup** to prevent memory leaks
5. **Inconsistent implementations** across different components

This service provides a centralized, reusable solution that handles all these concerns elegantly.

## State Machine Design

The validation state machine has four states:

1. **IDLE**: No validation in progress
2. **TYPING**: User is typing (debounced input active)
3. **BLUR_PENDING**: Blur occurred, waiting for any pending debounced input
4. **VALIDATING**: Performing validation

The state transitions follow these rules:

```
IDLE → TYPING → VALIDATING → IDLE
  ↓        ↓
  ↓        ↓
  ↓     BLUR_PENDING → VALIDATING → IDLE
  ↓
VALIDATING → IDLE
```

## Usage

### 1. Import the Module

In your app's root module:

```typescript
import { ValidationModule } from 'src/sm_client/app/utils/performance/validation';

@NgModule({
  imports: [
    // ... other imports
    ValidationModule.forRoot()
  ],
  // ...
})
export class AppModule {}
```

In feature modules:

```typescript
import { ValidationModule } from 'src/sm_client/app/utils/performance/validation';

@NgModule({
  imports: [
    // ... other imports
    ValidationModule.forFeature()
  ],
  // ...
})
export class MyFeatureModule {}
```

### 2. Inject the Service

```typescript
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ValidationStateMachineService, ValidationController } from 'src/sm_client/app/utils/performance/validation';

@Component({
  selector: 'my-component',
  templateUrl: './my-component.html'
})
export class MyComponent implements OnInit, OnDestroy {
  // Track input value
  inputValue: string = '';
  
  // Create controller
  private inputValidationController: ValidationController<string>;
  
  constructor(private validationService: ValidationStateMachineService) {
    // Create validation controller
    this.inputValidationController = this.validationService.createValidationController<string>({
      onBlurValidation: (value) => this.performFullValidation(value),
      onLightweightValidation: (value) => this.performQuickValidation(value),
      contextName: 'MyInputValidation',
      debounceTime: 300, // Optional, defaults to 300ms
      safetyMargin: 50   // Optional, defaults to 50ms
    });
  }
  
  // Full validation - called on blur
  private performFullValidation(value: string): void {
    // Perform expensive validation operations
    // Call server validation, update UI, etc.
  }
  
  // Lightweight validation - called during typing
  private performQuickValidation(value: string): void {
    // Perform quick, local-only validation
    // Update visual indicators, but avoid expensive operations
  }
  
  // Handler for debounced input
  onInputChanged(value: string): void {
    // Update model
    this.inputValue = value;
    
    // Pass to validation controller
    this.inputValidationController.handleInput(value);
  }
  
  // Handler for blur event
  onInputBlur(): void {
    // Pass current value to validation controller
    this.inputValidationController.handleBlur(this.inputValue);
  }
  
  ngOnDestroy(): void {
    // Clean up resources
    this.inputValidationController.destroy();
  }
}
```

### 3. Connect to the Template

```html
<input [ngModel]="inputValue" 
       (blur)="onInputBlur()" 
       tipDebouncedInput 
       [debounceTime]="300" 
       (debouncedInput)="onInputChanged($event)">
```

## Benefits

1. **Centralized Logic**: Complex validation state management is handled in one place
2. **Race Condition Prevention**: Proper handling of blur and debounced input events
3. **Consistent Implementation**: Standard pattern across all components
4. **Memory Leak Prevention**: Built-in resource cleanup
5. **Testability**: Easier to write unit tests for validation logic
6. **Debugging Support**: State transition logging and controller registry
7. **Scalability**: Works with any input type, not just strings

## Implementation Details

### ValidationController

The validation controller is responsible for:

1. Tracking the current state of the validation
2. Managing the queue of validation operations
3. Transitioning between states based on events
4. Executing validation callbacks at the appropriate time
5. Cleaning up resources when destroyed

### Timeout Management

The controller uses multiple timeout mechanisms:

1. **State Safety Timeout**: Prevents getting stuck in non-IDLE states
2. **BLUR_PENDING Timeout**: Waits for debounced input to complete before processing blur
3. **Queue Processing Timeout**: Prevents deep call stacks during queue processing

### Error Handling

The controller has comprehensive error handling to ensure:

1. Validation errors don't crash the application
2. The state machine can recover from exceptions
3. Errors are properly logged for debugging

## Advanced Usage

### State Transition Logging

For debugging complex validation issues, you can monitor state transitions:

```typescript
this.inputValidationController = this.validationService.createValidationController<string>({
  // ... other options
  onStateTransition: (fromState, toState, reason) => {
    console.debug(`Validation state changed: ${fromState} → ${toState} (${reason})`);
  }
});
```

### Multiple Input Fields

For forms with multiple input fields, create a controller for each:

```typescript
this.usernameController = this.validationService.createValidationController({
  onBlurValidation: (value) => this.validateUsername(value),
  onLightweightValidation: (value) => this.quickCheckUsername(value),
  contextName: 'UsernameValidation'
});

this.passwordController = this.validationService.createValidationController({
  onBlurValidation: (value) => this.validatePassword(value),
  onLightweightValidation: (value) => this.quickCheckPassword(value),
  contextName: 'PasswordValidation'
});
```

### Form-wide Validation

For form-wide validation that depends on multiple fields:

```typescript
// Create controller for the entire form
this.formValidationController = this.validationService.createValidationController<FormValues>({
  onBlurValidation: (formValues) => this.validateEntireForm(formValues),
  onLightweightValidation: (formValues) => this.quickCheckForm(formValues),
  contextName: 'FormValidation'
});

// In event handlers
onFieldChanged(fieldName: string, value: any): void {
  // Update form values
  this.formValues[fieldName] = value;
  
  // Pass entire form values to controller
  this.formValidationController.handleInput(this.formValues);
}
```

## Best Practices

1. **Create controllers in the constructor** to ensure they're ready when the component initializes
2. **Use the contextName option** to make debugging easier
3. **Always call destroy() in ngOnDestroy** to prevent memory leaks
4. **Keep validation methods focused** - clear separation between full and lightweight validation
5. **Avoid heavy processing in lightweight validation** - it should complete quickly
6. **Consider UI feedback** in both validation methods for good user experience

## Real-World Example: Nonconformance List Component

The following example shows how we refactored the Nonconformance List component from using a custom validation state machine to using our reusable ValidationStateMachineService:

### Before Refactoring

```typescript
// Custom enum and state machine implementation
private enum ValidationState {
    IDLE = 'idle',
    TYPING = 'typing',
    BLUR_PENDING = 'blur_pending',
    VALIDATING = 'validating'
}

// Component state
private validationState: ValidationState = ValidationState.IDLE;
private validationQueue: {isFromBlur: boolean, value: string}[] = [];
private stateTimeoutId: number | null = null;
private readonly DEFAULT_DEBOUNCE_TIME = 300;
private readonly SAFETY_MARGIN = 50;
private readonly STATE_TIMEOUT = 1000;

// Blur handler
verifyLogin(): void {
    this.enqueueValidation(true, this.physAcctObj.loginId || '');
}

// Debounced input handler
onLoginIdChanged(value: string): void {
    this.ngZone.runOutsideAngular(() => {
        this.physAcctObj.loginId = value;
        this.enqueueValidation(false, value);
        this.batchDetectChanges();
    });
}

// Complex state machine implementation with multiple helper methods
private enqueueValidation(isFromBlur: boolean, value: string): void {
    // Add to queue
    this.validationQueue.push({ isFromBlur, value });
    
    // Process queue based on current state
    this.processValidationQueue();
}

private processValidationQueue(): void {
    // State machine logic...
}

private processNextValidation(): void {
    // Queue processing logic...
}

private transitionState(newState: ValidationState): void {
    // State transition logic...
}

// Validation methods
private performLightweightValidation(): void {
    // Validation logic...
}

private doVerifyLogin(): void {
    // Full validation logic...
}

// Cleanup in ngOnDestroy
ngOnDestroy(): void {
    // Set destroyed flag to prevent further operations
    this.isDestroyed = true;
    
    // Clean up state machine resources
    if (this.stateTimeoutId !== null) {
        clearTimeout(this.stateTimeoutId);
        this.stateTimeoutId = null;
    }
    
    // Other cleanup...
    this.validationQueue = [];
    this.validationState = ValidationState.IDLE;

    super.onDestroy();
}
```

### After Refactoring

```typescript
// Import the service and interfaces
import { ValidationStateMachineService, ValidationController, ValidationState } from 'src/sm_client/app/utils/performance/validation';

// Single controller property
private loginValidationController: ValidationController<string>;

// Inject the service in constructor
constructor(
    // Other injections...
    private validationService: ValidationStateMachineService
) {
    // Other initialization...
}

// Initialize controller in ngOnInit
ngOnInit(): void {
    super.onInit();
    // Other initialization...
    
    // Initialize validation controller for login ID input
    this.loginValidationController = this.validationService.createValidationController<string>({
        onBlurValidation: (value) => this.doVerifyLogin(),
        onLightweightValidation: (value) => this.performLightweightValidation(value),
        debounceTime: 300,
        safetyMargin: 50
    });
    
    // Other initialization...
}

// Simplified blur handler
verifyLogin(): void {
    this.loginValidationController.handleBlur(this.physAcctObj.loginId || '');
}

// Simplified input handler
onLoginIdChanged(value: string): void {
    this.ngZone.runOutsideAngular(() => {
        this.physAcctObj.loginId = value;
        this.loginValidationController.handleInput(value);
        this.batchDetectChanges();
    });
}

// Validation methods remain focused on their core responsibility
private performLightweightValidation(value: string): void {
    // Validation logic without state management concerns
}

private doVerifyLogin(): void {
    // Full validation logic without state management concerns
}

// Cleanup in ngOnDestroy
ngOnDestroy(): void {
    // Other cleanup...
    
    // No explicit cleanup needed for validation controller
    // The service manages controller lifecycle
    
    super.onDestroy();
}
```

### Benefits of the Refactoring

1. **Reduced Code**: Removed ~100 lines of state machine code
2. **Improved Maintainability**: State management logic is centralized in the service
3. **Enhanced Readability**: Component code focuses on business logic instead of state management
4. **Consistent Approach**: Same pattern can be easily applied to other components
5. **Better Testability**: Easier to write unit tests without complex state machine setup

## Performance Considerations

1. The ValidationStateMachineService is provided at the root level as a singleton
2. ValidationController instances are lightweight and garbage collected when no longer referenced
3. The state machine uses minimal timeout operations to reduce overhead
4. Operator caching reduces object creation during validation

## Compatibility

This module works alongside the DebouncedInputDirective and is specifically designed to complement OnPush change detection strategies.