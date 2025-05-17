# Subscription Management Guide

## Overview

This document describes the recommended approach for managing RxJS subscriptions in Angular components to prevent memory leaks and ensure proper cleanup.

## The Problem

Unmanaged subscriptions can lead to several issues:

1. **Memory Leaks**: If subscriptions aren't properly unsubscribed when components are destroyed, they continue to exist in memory.
2. **Zombie Events**: Destroyed components may continue to receive and process events.
3. **Performance Degradation**: Accumulating subscriptions can impact application performance.

## Recommended Solution: SubSink

We recommend using the SubSink pattern for unified subscription management:

```typescript
import { Component, OnDestroy } from '@angular/core';
import { SubSink } from 'subsink'; // or implement your own

@Component({
  selector: 'app-example',
  templateUrl: './example.component.html'
})
export class ExampleComponent implements OnDestroy {
  private subs = new SubSink();
  
  constructor(private someService: SomeService) {
    // Add subscriptions to SubSink
    this.subs.add(
      this.someService.getData().subscribe(data => {
        // Handle data
      })
    );
    
    // You can add multiple subscriptions
    this.subs.add(
      this.someService.getMoreData().subscribe(),
      this.someService.getEvenMoreData().subscribe()
    );
  }
  
  ngOnDestroy() {
    // One call unsubscribes from all subscriptions
    this.subs.unsubscribe();
  }
}
```

## SubSink Implementation

If the SubSink library is not available, you can implement your own:

```typescript
export class SubSink {
  private _subscriptions: Subscription[] = [];
  
  add(...subscriptions: Subscription[]) {
    this._subscriptions.push(...subscriptions);
  }
  
  unsubscribe() {
    this._subscriptions.forEach(sub => {
      if (sub && typeof sub.unsubscribe === 'function') {
        try {
          sub.unsubscribe();
        } catch (error) {
          console.error('Error unsubscribing:', error);
        }
      }
    });
    this._subscriptions = [];
  }
}
```

## Error Handling

Always include proper error handling during unsubscription:

```typescript
ngOnDestroy() {
  try {
    this.subs.unsubscribe();
  } catch (error) {
    console.error('Error during unsubscription cleanup:', error);
  }
}
```

## Best Practices

1. **Always implement OnDestroy**: Every component with subscriptions should implement OnDestroy.
2. **Create subscriptions in ngOnInit**: Avoid creating subscriptions in the constructor.
3. **Use takeUntil alternative**: For advanced cases, consider the takeUntil pattern with a destroy subject.
4. **Check for null**: Always verify subscriptions exist before unsubscribing.
5. **Document complex cases**: Add comments for subscriptions with complex lifecycles.
6. **Use async pipe**: When possible, prefer the async pipe in templates to avoid manual subscription management.

## Nested Subscriptions

For nested subscriptions, maintain a hierarchical structure:

```typescript
this.subs.add(
  this.outerObservable.subscribe(outerData => {
    const innerSub = this.innerObservable(outerData).subscribe();
    this.subs.add(innerSub); // Add inner subscription to the sink
  })
);
```

## Implementation Example

See the NonconformanceCommon controller and its components for practical implementations of this pattern.