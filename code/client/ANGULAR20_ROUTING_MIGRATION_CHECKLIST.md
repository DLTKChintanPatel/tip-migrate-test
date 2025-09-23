# Angular 20 Routing Migration Checklist

## Navigation Method Updates

### 1. Replace router.navigate with navigate
- **Old Pattern**: `this.router.navigate([url], { queryParams: params })`
- **New Pattern**: `this.navigate([url], params)`

### 2. Remove queryParams from navigate function
- Remove the `queryParams` wrapper object
- Pass parameters directly as the second argument

### 3. Update navigate to navigateWithReload inside subscribeToEventQueueService
- **Context**: When `navigate` is used inside `subscribeToEventQueueService` event handlers
- **Old Pattern**: `this.navigate([url], params)` inside event subscription
- **New Pattern**: `this.navigateWithReload([url], params)` inside event subscription

### 4. Remove convertStateToRoute function definitions
- **Remove**: `convertStateToRoute` function from components (except `baseComponentController`)
- **Keep**: Only the `convertStateToRoute` function in `baseComponentController`

### 5. Remove unused state.ts files
- **Action**: Remove `state.ts` files associated with components if no usage found
- **Check**: Verify no references exist before deletion

### 6. Replace legacy state URLs with mapped route URLs
- **Context**: Replace old state-based URLs (e.g., `app.sourceinspection.sourcenccriteriaselect`) with mapped route URLs
- **Reference**: Check `stateToRouteMap` under navigation service for correct mappings
- **Example**: Replace `app.sourceinspection.sourcenccriteriaselect` with `/app/source-inspection/sourcenccriteriaselect`
- **Validation**: For `this.navigate` calls with raw URLs like `/app/source-inspection/sourcenccriteriaselect`, verify the URL exists in `stateToRouteMap`
- **Action**: If URL not found in `stateToRouteMap`, research and find the appropriate correct URL

## Migration Examples

### Basic Navigation
```typescript
// OLD
this.router.navigate(['/complaint-handling/evaluation'], {
    queryParams: { id: complaintId, mode: 'edit' }
});

// NEW
this.navigate(['/complaint-handling/evaluation'], {
    id: complaintId,
    mode: 'edit'
});
```

### Navigation inside subscribeToEventQueueService
```typescript
// OLD
this.subscribeToEventQueueService(event => {
    if (event.type === 'navigate') {
        this.navigate(['/some-route'], params);
    }
});

// NEW
this.subscribeToEventQueueService(event => {
    if (event.type === 'navigate') {
        this.navigateWithReload(['/some-route'], params);
    }
});
```

### State URL to Route URL Mapping
```typescript
// OLD
this.navigate(['app.sourceinspection.sourcenccriteriaselect'], params);

// NEW - Check stateToRouteMap in navigation service
this.navigate(['/app/source-inspection/sourcenccriteriaselect'], params);

// VALIDATION - Verify raw URLs exist in stateToRouteMap
// If this.navigate(['/app/source-inspection/sourcenccriteriaselect']) is used,
// confirm '/app/source-inspection/sourcenccriteriaselect' exists in stateToRouteMap
// If not found, research the correct URL mapping
```

## Components to Update
This checklist applies to all Angular components that use routing, particularly:
- All CH (Complaint Handling) module components
- Components using `router.navigate`
- Components with `navigate` calls inside `subscribeToEventQueueService` events

## Verification Steps
1. Search for `this.router.navigate` patterns
2. Search for `queryParams:` usage
3. Search for `navigate` calls inside `subscribeToEventQueueService`
4. Search for `convertStateToRoute` function definitions (remove except from baseComponentController)
5. Search for unused `state.ts` files and remove if no references found
6. Search for legacy state URLs (e.g., `app.module.component`) and replace with mapped route URLs
7. Validate raw URLs in `this.navigate` calls exist in `stateToRouteMap`
8. Test navigation functionality after changes
9. Verify query parameters are properly passed and received