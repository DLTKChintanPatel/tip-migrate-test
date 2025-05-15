# Angular Performance Optimizations

This document outlines the performance optimization strategies implemented in the TIP application, particularly focused on the Nonconformance (NC) module components.

## Security Enhancements and Memory Leak Fixes (May 2025 Update)

Several critical improvements have been made to address memory leaks, race conditions, and error handling issues:

### 1. ObservableFactoryService Enhancements

The `ObservableFactoryService` has been enhanced with:

- **Timeout Protection**: Added timeout operator to prevent subscriptions that never complete
- **Finalize Operator**: Ensures cleanup code runs regardless of success/error path
- **Self-Cleaning Subscriptions**: Subscriptions now remove themselves from tracking arrays when complete
- **Consistent Error Handling**: Standardized error capture and reporting
- **Cleanup Utility**: New `cleanupSubscriptions` method for component destruction

```typescript
// Example of enhanced createManagedObservable
createManagedObservable<T>(
    source: Observable<T>, 
    errorContext: string,
    subscriptionTracker: Subscription[],
    timeoutMs: number = this.DEFAULT_TIMEOUT
): Observable<T> {
    const observable = source.pipe(
        timeout(timeoutMs),
        catchError(error => {
            // Handle timeout specifically
            if (error.name === 'TimeoutError') {
                console.warn(`Timeout (${timeoutMs}ms) occurred in ${errorContext}`);
            } else {
                console.error(`Error in ${errorContext}:`, error);
            }
            return throwError(error);
        }),
        finalize(() => {
            if (this.debugMode) {
                console.debug(`Observable finalized for ${errorContext}`);
            }
        })
    );
    
    // Subscription with self-cleaning
    const subscription = observable.pipe(
        first(),
        finalize(() => {
            // Remove from tracking when complete
            const index = subscriptionTracker.indexOf(subscription);
            if (index !== -1) {
                subscriptionTracker.splice(index, 1);
            }
        })
    ).subscribe({
        next: () => {}, // No-op
        error: (err) => console.error(`Subscription error in ${errorContext}:`, err)
    });
    
    // Track for cleanup
    if (subscription && !subscription.closed) {
        subscriptionTracker.push(subscription);
    }
    
    return observable;
}
```

### 2. Enhanced Change Detection Service

The `ChangeDetectionService` has been updated with safer change detection methods:

- **Safer Detection**: Added component destruction check and error handling
- **Unified Pattern**: Standardized approach across components
- **Logging**: Better error logging with component context

```typescript
// Enhanced detectChanges method
detectChanges(
  cdr: ChangeDetectorRef, 
  isDestroyed: boolean = false,
  componentName: string = 'unknown'
): boolean {
  // Skip if component is destroyed or no ChangeDetectorRef provided
  if (isDestroyed || !cdr) {
    return false;
  }
  
  try {
    cdr.detectChanges();
    return true;
  } catch (error) {
    console.error(`Error during change detection in ${componentName}:`, error);
    return false;
  }
}
```

### 3. Component Lifecycle Management

Improved component lifecycle management with:

- **Safer Cleanup**: Enhanced NgOnDestroy with comprehensive cleanup
- **Resource Tracking**: Tracking timers, subscriptions and other resources
- **Defensive Practices**: Checking component destruction state in async callbacks

```typescript
// Example ngOnDestroy implementation
ngOnDestroy(): void {
    // Set flag first to prevent any async operations from updating state
    this.isComponentDestroyed = true;
    
    try {
        // Use ObservableFactory helper for subscription cleanup
        if (this.observableFactory && this.serviceInstance?.subscriptions) {
            this.observableFactory.cleanupSubscriptions(this.serviceInstance.subscriptions);
        }
        
        // Cancel any pending operations
        if (this.cleanupTimers) {
            this.cleanupTimers.forEach(timerId => {
                if (typeof timerId === 'number') {
                    clearTimeout(timerId);
                }
            });
            this.cleanupTimers.length = 0;
        }
    } catch (err) {
        console.error('Error during component cleanup:', err);
    } finally {
        // Always call parent onDestroy
        super.onDestroy();
    }
}
```

### 4. Error Handling and Process Flow

Improved error handling:

- **Standardized Patterns**: Consistent error handling for async operations
- **User Feedback**: Better error messages and notification
- **Finalize Operator**: Ensures resource cleanup even after errors
- **UI Consistency**: Prevents UI getting stuck after errors
- **Component Safety**: Checks component status before updates

```typescript
// Example error handler
private handleOperationError(error: any, showFeedback: boolean = true): void {
    // Skip processing if component is already destroyed
    if (this.isComponentDestroyed) {
        return;
    }
    
    this.cdService.runInsideAngular(() => {
        // Reset processing state flags
        this.processingFlag = false;
        
        // Extract meaningful error message
        let errorMessage = error?.message || this.defaultErrorMessage;
        
        // Show user feedback
        if (showFeedback) {
            this.tipSharedService.messageDialogBoxService.show(
                errorMessage,
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
        }
        
        // Update UI
        this.detectChanges();
    });
}
```

## OnPush Change Detection

### Overview

Angular's default change detection strategy checks all components in the application whenever any data might have changed. This can lead to performance issues in large applications, particularly those with complex component hierarchies.

By implementing the `ChangeDetectionStrategy.OnPush` strategy, we instruct Angular to only check a component when:
- Its input references have changed (not just their properties)
- An event originated from the component or one of its children
- Change detection is explicitly triggered using `ChangeDetectorRef.markForCheck()` or `ChangeDetectorRef.detectChanges()`

### Implementation Pattern

The following pattern has been applied to the component classes:

1. **Component Decorator Updates**:
   ```typescript
   @Component({
     selector: 'component-selector',
     templateUrl: './template.html',
     changeDetection: ChangeDetectionStrategy.OnPush  // Add this line
   })
   ```

2. **Constructor Injection**:
   ```typescript
   constructor(
     // existing dependencies
     private cdr: ChangeDetectorRef,
     private cdService: ChangeDetectionService
   ) { /* ... */ }
   ```

3. **Component Destruction Flag**:
   ```typescript
   /** Flag to track component destruction state */
   private isComponentDestroyed = false;
   ```

4. **Manual Change Detection Method**:
   ```typescript
   /**
    * Manually trigger change detection when needed
    * This helps optimize change detection under OnPush strategy
    */
   private detectChanges(): void {
     if (!this.isComponentDestroyed) {
       this.cdr.detectChanges();
     }
   }
   ```

5. **NgOnDestroy Method Update**:
   ```typescript
   ngOnDestroy(): void {
     this.isComponentDestroyed = true;
     super.onDestroy();
   }
   ```

6. **Optimization Service Methods**:
   - `optimizedOperation`: For executing operations with optimal change detection
   - `runOutsideAngular`: For heavy operations that don't need to trigger change detection
   - `runInsideAngular`: For operations that need to update the UI after async work

### Method Optimization Patterns

Different types of methods require different optimization approaches:

1. **Simple Methods**:
   ```typescript
   methodName(): void {
     this.cdService.optimizedOperation(this.cdr, () => {
       // Method implementation
       this.detectChanges(); // Trigger change detection at the end
     });
   }
   ```

2. **Methods with Async Operations**:
   ```typescript
   methodWithAsync(): void {
     this.cdService.optimizedOperation(this.cdr, () => {
       // Sync operations
       
       // Run async operations outside Angular's zone
       this.cdService.runOutsideAngular(() => {
         asyncOperation().then(result => {
           // Update the model with results
           
           // Run UI updates inside Angular's zone
           this.cdService.runInsideAngular(() => {
             // UI operations
             this.detectChanges(); // Trigger change detection after UI updates
           });
         });
       });
     });
   }
   ```

3. **Methods with Promise Chains**:
   ```typescript
   methodWithPromises(): void {
     this.cdService.optimizedOperation(this.cdr, () => {
       this.cdService.runOutsideAngular(() => {
         promise1()
           .then(() => promise2())
           .then(() => {
             this.cdService.runInsideAngular(() => {
               // UI operations
               this.detectChanges();
             });
           })
           .catch(error => {
             this.cdService.runInsideAngular(() => {
               // Error handling
               this.detectChanges();
             });
           });
       });
     });
   }
   ```

## Optimized Components

The following components have been optimized with OnPush change detection and enhanced error handling:

### 1. ObservableFactoryService (Enhanced May 2025)

Location: `/src/sm_client/app/sharedTools/observableFactory.service.ts`

Key enhancements:
- Added timeout operator to prevent hanging subscriptions
- Implemented finalize operator for guaranteed cleanup
- Added self-cleaning subscriptions feature
- Created cleanupSubscriptions utility method
- Enhanced error handling with specific timeout detection
- Added createErrorHandler utility to reduce repetitive error handling code
- Added createServiceMethod utility to simplify service methods with standard body extraction pattern
- Improved code maintainability with reusable patterns

### 2. ChangeDetectionService (Enhanced May 2025)

Location: `/src/sm_client/app/utils/performance/change-detection.service.ts`

Key enhancements:
- Improved detectChanges method with component destruction check
- Added error handling for change detection
- Enhanced logging with component context
- Consolidated change detection pattern for consistency

### 3. NcClosure Component

Location: `/src/sm_client/app/components/nonconformance/ncClosure/ncClosure.component.ts`

Key optimized methods:
- `loadData()`
- `activate()`
- `process()`
- `dataModified()`
- UI event handlers

### 4. NcDiscrepancy Component (Enhanced May 2025)

Location: `/src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.component.ts`

Key enhancements:
- Fixed missing closing brace in loadData method
- Comprehensive error handling with user feedback
- Enhanced process method with finalize for guaranteed cleanup
- Implemented timer tracking with cleanupTimers
- Added robust ngOnDestroy with ObservableFactoryService integration
- Using standardized change detection pattern

Key optimized methods:
- `loadData()` - Fixed syntax error and added safety checks
- `process()` - Enhanced with finalize and error handling
- `detectChanges()` - Using service method with error handling
- `handleOperationError()` - Enhanced with better error information
- `ngOnDestroy()` - Comprehensive resource cleanup

### 5. NcDisposition Component (Enhanced May 2025)

Location: `/src/sm_client/app/components/nonconformance/ncDisposition/ncDisposition.component.ts`

Key enhancements:
- Added helper methods for creating managed timeouts and subscriptions
- Enhanced service with consistent observableFactory pattern for all service methods
- Implemented proper error handling with catchError for all observables
- Improved ngOnDestroy with comprehensive resource cleanup
- Added robust error handling to async operations
- Optimized with zone management (runOutsideAngular/runInsideAngular)
- Applied state capture pattern to prevent race conditions
- Removed duplicate implementations of helper methods

Key optimized methods:
- `createManagedTimeout()` - Safely creates timeouts with automatic cleanup
- `createManagedSubscription()` - Safely creates subscriptions with proper tracking
- `detectChanges()` - Safe change detection with component state checking
- `dataModified()` - Enhanced with managed timeout
- Multiple subscription handlers - Enhanced with error handling and zone optimization
- `ngOnDestroy()` - Comprehensive cleanup of all resources

Implementation details:
- All service methods now use the observableFactory pattern consistently
- All error handlers provide meaningful error messages
- Timer and subscription management follow the dual cleanup pattern (self-cleanup + ngOnDestroy cleanup)
- Improved code maintainability by removing duplicate implementations
- Service includes a cleanup method called by components during destruction

### 6. NcCauseCorrectiveAction Component (Enhanced May 2025)

Location: `/src/sm_client/app/components/nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component.ts`

Key enhancements:
- Implemented OnPush change detection strategy
- Added helper methods for managed resource tracking and cleanup
- Enhanced key methods with zone optimization patterns
- Added robust error handling to critical async operations
- Implemented component destruction checks to prevent race conditions
- Added state capture pattern for asynchronous operations
- Improved UI feedback during error conditions
- Fixed potential memory leaks in recurring operations

Key optimized methods:
- `saveData()` - Completely refactored with proper zone management, error handling, and state capture
- `setActiveRecord()` - Enhanced with component state checks and error handling
- `process()` - Optimized with zone management and proper error feedback
- Various event handlers - Updated to use managed subscriptions

Implementation details:
- Service methods use the observableFactory pattern consistently
- All async operations check component state before and after completion
- Optimized zone usage with runOutsideAngular for heavy operations
- UI updates properly run inside Angular zone with change detection
- Use of createManagedTimeout to replace unsafe setTimeout calls
- Comprehensive error handling with user feedback
- Proper resource cleanup in ngOnDestroy

### 7. NcApprovals Component (Enhanced May 2025)

Location: `/src/sm_client/app/components/nonconformance/ncApprovals/ncApprovals.component.ts`

Key enhancements:
- Implemented OnPush change detection strategy
- Using shared ResourceManagementService for resource management
- Enhanced service with ObservableFactoryService integration
- Added robust error handling with user feedback
- Implemented component state protection with isComponentDestroyed flag
- Used shared versions of createManagedTimeout and createManagedSubscription utilities
- Optimized key methods with zone management
- Enhanced ngOnDestroy with comprehensive cleanup

Key optimized methods:
- `loadData()` - Optimized with zone management and component state protection
- `loadNCApprovalsGrid()` - Enhanced with proper error handling
- `process()` - Refactored with race condition prevention and error handling
- `detectChanges()` - Using shared service for safe UI updates

Implementation details:
- All service methods updated to use observableFactory.createServiceMethod
- Added proper JSDoc comments for better code documentation
- Added subscription tracking in both component and service
- Added service cleanup method called during component destruction
- Implemented zone optimization with runOutsideAngular/runInsideAngular
- Added state capture pattern for preventing race conditions
- Enhanced error handling with consistent user feedback
- Added comprehensive cleanup in ngOnDestroy
- Removed duplicated utility methods in favor of shared ResourceManagementService

### 8. Nonconformance Component (Enhanced May 2025)

Location: `/src/sm_client/app/components/nonconformance/nonconformance.component.ts`

Key enhancements:
- Implemented OnPush change detection strategy
- Added ResourceManagementService integration
- Added component state protection with isComponentDestroyed flag
- Enhanced ngOnDestroy with comprehensive cleanup
- Added helper methods (createManagedTimeout, createManagedSubscription, detectChanges)
- Optimized ngAfterViewInit with zone management

Key optimized methods:
- `ngAfterViewInit()` - Enhanced with zone optimization and error handling
- `createManagedTimeout()` - Added for safe timeout management
- `createManagedSubscription()` - Added for safe subscription handling
- `detectChanges()` - Added for safe UI updates with component state checking
- Event subscriptions - Enhanced with zone management and component state protection

Implementation details:
- Using ResourceManagementService for centralized resource management
- Implemented zone optimization with runOutsideAngular/runInsideAngular
- Enhanced event subscriptions with proper cleanup
- Added comprehensive error handling with user feedback
- Implemented robust error recovery for async operations
- Standardized subscription tracking and cleanup pattern
- Added component state checking to prevent race conditions
- Reduced change detection cycles with OnPush strategy

### 9. ResourceManagementService (Added May 2025)

Location: `/src/sm_client/app/utils/performance/resource-management.service.ts`

Key features:
- Centralized management of component resources
- Standardized utility methods for timer and subscription management
- Prevention of code duplication across components
- Enhanced cleanup and resource tracking
- Thread-safe and race-condition-proof operations

Key methods:
- `createManagedTimeout()` - Safely creates and tracks timeouts with auto cleanup
- `createManagedSubscription()` - Safely creates and tracks RxJS subscriptions
- `detectChanges()` - Safely triggers change detection with component state checking
- `cleanupSubscriptions()` - Comprehensively cleans up subscription arrays
- `cleanupTimers()` - Safely removes all tracked timers

Implementation details:
- Uses LoggingService for environment-appropriate logging
- Implements component state checking to prevent race conditions
- Uses proper error handling with try/catch blocks
- Provides atomic operations for thread-safe resource tracking
- Ensures comprehensive cleanup of all managed resources

## Architecture Decisions

### 1. ObservableFactoryService Placement

We decided to enhance the existing `ObservableFactoryService` located in the `sharedTools` directory rather than creating a duplicate in `utils/performance` for the following reasons:

1. **Code Duplication Prevention**: Using the existing service prevents code duplication, which would otherwise increase maintenance overhead and risk inconsistencies.

2. **Developer Familiarity**: The existing implementation in sharedTools is already known to developers and in use throughout the application.

3. **Minimal Disruption**: Using the existing implementation minimizes changes to import paths across the codebase, reducing the risk of regression.

4. **Feature Completeness**: The existing implementation already provides all the required functionality for proper observable management and error handling.

### 2. Standard Error Handling Pattern

We've established a standard error handling pattern with these key principles:

1. **Early Exit**: Check component destruction state before processing
2. **UI Feedback**: Provide user-friendly error messages
3. **State Reset**: Ensure UI is not left in inconsistent state
4. **Logging**: Comprehensive error logging for debugging
5. **Error Context**: Include context information in error messages

### 3. Enhanced NgOnDestroy Pattern

The enhanced NgOnDestroy pattern follows these principles:

1. **Early Flag Setting**: Set isComponentDestroyed flag first to prevent race conditions
2. **Utility Method**: Use ObservableFactoryService.cleanupSubscriptions when possible
3. **Resource Tracking**: Track all resources (subscriptions, timers) that need cleanup
4. **Error Handling**: Catch errors during cleanup to prevent component destruction failures
5. **Finally Block**: Always call parent.onDestroy() in a finally block

All components using OnPush change detection should follow these patterns for consistency and reliability.

## Benefits

These optimizations provide several benefits:

1. **Reduced CPU Usage**: By minimizing unnecessary change detection cycles
2. **Improved UI Responsiveness**: By offloading heavy operations to run outside Angular's zone
3. **Better Memory Management**: By properly handling component destruction and subscription cleanup
4. **More Predictable Performance**: Through controlled change detection
5. **Improved User Experience**: Through faster rendering and input response
6. **Reduced Memory Leaks**: Through standardized subscription tracking and cleanup
7. **Enhanced Stability**: Through comprehensive error handling and recovery
8. **Simplified Maintenance**: Through standardized patterns and utilities
9. **Better Debugging**: Through improved logging and context information
10. **More Reliable Cleanup**: Through robust component destruction handling

## Next Steps

### Immediate Optimization Tasks

The following components are scheduled for OnPush optimization with the enhanced patterns:

1. ✅ NcDisposition Component (Completed May 2025)
2. ✅ NcCauseCorrectiveAction Component (Completed May 2025)
3. ✅ NcApprovals Component (Completed May 2025)
4. ✅ Nonconformance Component (parent) (Completed May 2025)

Additional performance optimizations will include:
- Input debouncing for critical form fields
- Rich text editor optimizations
- Performance measurement and documentation
- ✅ Standardized timer and subscription management via ResourceManagementService
- Application of these patterns to additional modules

### Future Architectural Improvements

After completing the current optimization work, the following architectural improvements are planned:

1. **Component Refactoring (HIGH)**
   - Break down large components like ncDiscrepancy (3,000+ lines) into smaller, focused components
   - Extract logical groupings (form handling, validation, data loading)
   - Create proper component hierarchy with single responsibilities
   - Improve state management between components

2. **Enhanced Resource Management (MEDIUM)**
   - Implement application-level lifecycle hooks for consistent resource tracking
   - Create a centralized registry for callbacks, timers, and subscriptions
   - Ensure all resources are properly cleaned up when the application shuts down
   - Add diagnostic tools for resource leak detection

3. **Standardized Error Handling (MEDIUM)**
   - Create a unified error handling service
   - Standardize error handling across all async operations
   - Implement consistent error reporting and recovery mechanisms
   - Add error categorization and prioritization

4. **Improved Logging System (LOW)**
   - Replace direct console calls with a configurable logging service
   - Implement environment-aware logging (dev/staging/production)
   - Add log severity levels and filtering capabilities
   - Ensure sensitive information is never logged in production

These architectural improvements will require separate planning and implementation efforts, but will build upon the current optimization work.

## Implementation Guidelines for Developers

When implementing these patterns in new components or enhancing existing ones:

1. **Component Declaration**:
   - Add `isComponentDestroyed` flag
   - Add `cleanupTimers` array
   - Import and inject ObservableFactoryService

2. **Async Operations**:
   - Use `createManagedObservable` for all API calls
   - Use `finalize` operator for all critical operations
   - Check `isComponentDestroyed` before updating state in callbacks

3. **Change Detection**:
   - Use `cdService.detectChanges()` instead of direct cdr calls
   - Pass component name and isDestroyed flag for better error handling

4. **Error Handling**:
   - Implement `handleOperationError` following the standard pattern
   - Reset UI state flags in error handlers
   - Provide meaningful error messages to users

5. **Resource Cleanup**:
   - Use the enhanced ngOnDestroy pattern
   - Track all timers in cleanupTimers array
   - Use `observableFactory.cleanupSubscriptions` for subscription cleanup

By following these guidelines, we ensure consistent implementation and maximum benefit from the performance optimizations.