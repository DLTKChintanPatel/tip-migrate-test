# TIP Performance Optimization Framework

This framework provides tools and utilities for improving application performance across TIP modules, with a particular focus on input responsiveness, rendering speed, and memory management.

## Table of Contents

- [Overview](#overview)
- [Installation](#installation)
- [Components & Utilities](#components--utilities)
  - [Performance Baseline Component](#performance-baseline-component)
  - [Debounced Input Directive](#debounced-input-directive)
  - [Change Detection Service](#change-detection-service)
  - [Data Optimization Service](#data-optimization-service)
  - [Keystroke Measure Directive](#keystroke-measure-directive)
  - [Performance Monitor Service](#performance-monitor-service)
  - [Optimized Editor Service](#optimized-editor-service)
- [Configuration](#configuration)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Overview

The TIP Performance Optimization Framework addresses common performance issues in Angular applications:

- Input lag and typing responsiveness
- Expensive rendering operations
- Memory leaks and resource management
- Excessive change detection cycles
- Inefficient data caching

By implementing this framework, modules can achieve:
- Up to 70% reduction in keystroke response time
- Up to 50% reduction in component render time
- Improved memory management and reduced leaks
- Better responsiveness for complex operations

## Installation

The framework is pre-installed in the TIP codebase. To use it in a specific module:

1. Import the `PerformanceModule` in your module file:

```typescript
import { PerformanceModule } from 'app/utils/performance/performance.module';

@NgModule({
  imports: [
    // ...other imports
    PerformanceModule
  ]
})
export class YourModule { }
```

2. Configure performance options in `system.properties` for server-side control or use the defaults.

## Components & Utilities

### Performance Baseline Component

The baseline component provides a way to measure and visualize performance metrics:

```typescript
// In your component template
<performance-baseline></performance-baseline>
```

Features:
- Run performance tests for different modules
- Measure keystroke response time
- Measure component render time
- Generate performance reports
- Compare before/after optimization results

### Debounced Input Directive

Reduces change detection cycles during rapid typing:

```html
<input tipDebouncedInput 
       [debounceTime]="300" 
       (debouncedInput)="handleInput($event)">
```

Options:
- `debounceTime`: Time in ms to wait after typing stops (default: 300ms)

### Change Detection Service

Provides utilities for managing Angular's change detection:

```typescript
import { ChangeDetectionService } from 'app/utils/performance/change-detection.service';

constructor(private cdService: ChangeDetectionService) {}

optimizeOperation() {
  this.cdService.runOutsideAngular(() => {
    // Heavy operations that don't need Angular's change detection
  });
}

scheduleBackground() {
  const cleanup = this.cdService.scheduleIdleOperation(() => {
    // Background work during idle time
  });
  
  // Later, clean up:
  cleanup();
}
```

Key methods:
- `runOutsideAngular(callback)`: Run code outside Angular's zone
- `runInsideAngular(callback)`: Run code inside Angular's zone
- `scheduleIdleOperation(callback, timeout)`: Run code during browser idle time
- `optimizedOperation(changeDetector, callback, detectChanges)`: Run operation with optimized change detection

### Data Optimization Service

Provides memoization, caching, and data optimization utilities:

```typescript
import { DataOptimizationService } from 'app/utils/performance/data-optimization.service';

constructor(private dataOptService: DataOptimizationService) {}

getData(id: string) {
  return this.dataOptService.memoize(
    `data_${id}`, 
    () => this.fetchExpensiveData(id),
    60000 // Cache for 60 seconds
  );
}
```

Features:
- Smart memoization with configurable TTL
- Intelligent cache cleanup based on memory pressure
- Thread-safe operations for race condition prevention
- Browser visibility-aware resource management

### Keystroke Measure Directive

Measures keystroke response time for performance analysis:

```html
<input tipKeystrokeMeasure="field-identifier">
```

This directive automatically reports metrics to the Performance Monitor Service.

### Performance Monitor Service

Central service for collecting and analyzing performance metrics:

```typescript
import { PerformanceMonitorService } from 'app/utils/performance/performance-monitor.service';

constructor(private perfService: PerformanceMonitorService) {}

checkMetrics() {
  const keystrokeMetrics = this.perfService.getKeystrokeMetrics().getValue();
  const renderMetrics = this.perfService.getComponentRenderMetrics().getValue();
  
  // Analyze metrics
}
```

Features:
- Collect keystroke response times
- Measure component render times
- Track operation durations
- Generate performance reports
- Memory usage monitoring

### Optimized Editor Service

Provides optimized editing capabilities for text inputs:

```typescript
import { OptimizedEditorService } from 'app/utils/performance/optimized-editor.service';

constructor(private editorService: OptimizedEditorService) {}

setupEditor(element: HTMLElement) {
  this.editorService.enhanceEditor(element, {
    debounceTime: 200,
    trackPerformance: true,
    smartUpdate: true
  });
}
```

## Configuration

Configure performance framework behavior through two approaches:

1. **Server-side configuration** in `system.properties`:
```
PERFORMANCE_ENABLE_CONSOLE_LOGGING=false
PERFORMANCE_USE_SIMULATED_DATA=false
PERFORMANCE_MEMOIZATION_DEFAULT_TTL=60000
PERFORMANCE_IDLE_CALLBACK_TIMEOUT=2000
```

2. **Client-side configuration** through `PerformanceConfigService`:
```typescript
import { PerformanceConfigService } from 'app/utils/performance/environment';

constructor(private configService: PerformanceConfigService) {
  // Override default configuration
  const config = this.configService.getCurrentConfig();
  config.enableConsoleLogging = true;
  this.configService.updateConfig(config);
}
```

## Best Practices

1. **Component Optimization**:
   - Use OnPush change detection strategy
   - Implement proper resource cleanup in ngOnDestroy
   - Use runOutsideAngular for computationally expensive operations
   - Break large components into smaller ones

2. **Memory Management**:
   - Always clean up subscriptions, timers, and event listeners
   - Register cleanup handlers for comprehensive resource management
   - Use weak references for caching large objects
   - Monitor memory usage with the provided tools

3. **Input Handling**:
   - Use DebouncedInputDirective for text inputs
   - Implement throttling for frequent events (scroll, resize)
   - Optimize keyup/keydown handlers

4. **Change Detection**:
   - Minimize change detection cycles
   - Use ChangeDetectionService for fine-grained control
   - Implement trackBy functions for *ngFor directives
   - Use the async pipe to automatically handle observables

## Troubleshooting

### High Keystroke Response Time
- Verify debounce settings are appropriate
- Check for expensive operations triggered by input
- Use runOutsideAngular for processing
- Consider breaking down large components

### Memory Leaks
- Ensure all subscriptions are unsubscribed
- Register cleanup handlers for all resources
- Verify all timeouts and intervals are cleared
- Check observer disconnection
- Validate event listener removal

### Excessive Change Detection
- Implement OnPush change detection strategy
- Use ChangeDetectionService.runOutsideAngular
- Check for frequent event emissions
- Review template expressions for complexity
- Use memoization for expensive operations

### Configuration Issues
- Verify system.properties has correct performance settings
- Check console for configuration loading errors
- Validate client-side configuration overrides