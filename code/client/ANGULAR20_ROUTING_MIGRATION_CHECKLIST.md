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

### 3a. Update navigate to navigateWithReload when followed by window.location.reload()
- **Context**: When `navigate` is followed by `window.location.reload()` or `.then(() => window.location.reload())`
- **Old Pattern**: `this.navigate([url], params).then(() => window.location.reload())`
- **New Pattern**: `this.navigateWithReload([url], params)`
- **Action**: Remove `window.location.reload()` call completely

### 4. Remove convertStateToRoute function definitions
- **Remove**: `convertStateToRoute` function from components (except `baseComponentController`)
- **Keep**: Only the `convertStateToRoute` function in `baseComponentController`

### 4.1 Replace convertStateToRoute() calls with actual URLs
- **Context**: Find all usage of `convertStateToRoute()` function calls in code and templates
- **Old Pattern**: `this.navigate([convertStateToRoute('app.module.component')], params)`
- **New Pattern**: `this.navigate(['/app/module/component'], params)`
- **Template Example (OLD)**: `[routerLink]="[convertStateToRoute('app.nctypesetup.popup')]"`
- **Template Example (NEW)**: `[routerLink]="['/app/nctypesetup/popup']"`
- **Action**:
  1. Search for all `convertStateToRoute(` usage in TypeScript and HTML files
  2. Look up the state name in `stateToRouteMap` or the corresponding `.state.ts` file to find the correct URL
  3. Replace the function call with the actual URL string
  4. Remove any hidden spans used solely for parent route activation (e.g., `<span [routerLink]="[convertStateToRoute('parent.route')]" style="display: none"></span>`)
- **Note**: After migration, `convertStateToRoute()` should only be called from `baseComponentController`, never directly in component code or templates

### 5. Replace legacy state URLs with mapped route URLs
- **Context**: Replace old state-based URLs (e.g., `app.sourceinspection.sourcenccriteriaselect`) with mapped route URLs
- **Reference**: Check `stateToRouteMap` under navigation service for correct mappings
- **Example**: Replace `app.sourceinspection.sourcenccriteriaselect` with `/app/source-inspection/sourcenccriteriaselect`
- **Validation**: For `this.navigate` calls with raw URLs like `/app/source-inspection/sourcenccriteriaselect`, verify the URL exists in `stateToRouteMap`
- **Action**: If URL not found in `stateToRouteMap`, research and find the appropriate correct URL

### 6. Replace state URLs in conditional statements and comparisons
- **Context**: Replace state-based URLs in conditional statements with mapped route URLs
- **Reference**: Check `stateToRouteMap` under navigation service for correct mappings
- **Example**: Replace `this.siState == "app.sourceinspection.sourcenccriteriaselect"` with `this.siState == "/app/source-inspection/sourcenccriteriaselect"`
- **Action**: Find all state URL comparisons and replace with corresponding route URLs from `stateToRouteMap`

### 7. Verify and add missing routes to app-routing.module.ts
- **Context**: After completing all changes, verify that all URLs found in components exist in the routes under `app-routing.module.ts`
- **Action**: If any URL does not exist in the routes, add the correct route with the correct component
- **Example**: The URL `/app/source-inspection/sourcenccriteriaselect` does not have any route in `app-routing.module.ts` and needs to be added
- **Process**:
  1. Check all `this.navigate(['/url'])` calls in components
  2. Verify each URL exists in `app-routing.module.ts`
  3. Add missing routes with proper component mapping
  4. Ensure lazy loading is maintained where applicable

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

### Navigation with Reload
```typescript
// OLD
this.navigate(['/app/transfer'], params).then(() => window.location.reload());

// NEW
this.navigateWithReload(['/app/transfer'], params);

// OLD
this.navigate(['/app/wostatus'], {}).then(() => window.location.reload());

// NEW
this.navigateWithReload(['/app/wostatus'], {});
```

### Replace convertStateToRoute() Calls
```typescript
// TypeScript Example
// OLD
this.navigate([convertStateToRoute('app.nctypesetup.popup')], { id: 123 });

// NEW - Look up URL in stateToRouteMap or .state.ts file
this.navigate(['/app/nctypesetup/popup'], { id: 123 });

// Template Example
// OLD
<a [routerLink]="[convertStateToRoute('app.nctypesetup.validation')]">
    Validation
</a>

// NEW
<a [routerLink]="['/app/nctypesetup/validation']">
    Validation
</a>

// Hidden Span Pattern (REMOVE COMPLETELY)
// OLD
<span [routerLink]="[convertStateToRoute('app.nctypesetup.nctypesetupcodeusage')]" style="display: none"></span>
<a [routerLink]="[convertStateToRoute('app.nctypesetup.nctypesetupcodeusage.force')]">
    Code Usage
</a>

// NEW - Use parent route with routerLinkActiveOptions instead
<li routerLinkActive="active" [routerLinkActiveOptions]="{exact: false}">
    <a [routerLink]="['/app/nctypesetup/nctypesetupcodeusage']">
        Code Usage
    </a>
</li>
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

### State URL Comparisons
```typescript
// OLD
if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
    // do something
}

// NEW - Check stateToRouteMap in navigation service
if (this.siState == "/app/source-inspection/sourcenccriteriaselect") {
    // do something
}

// EXAMPLE - Multiple state comparisons
// OLD
if (this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectchcreate") {
    // handle shop floor execution
} else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
    // handle inspection result
}

// NEW
if (this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate") {
    // handle shop floor execution
} else if (this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult") {
    // handle inspection result
}
```

### Route Verification and Addition
```typescript
// STEP 1: Check if route exists in app-routing.module.ts
// Look for route definition like:
{
  path: 'source-inspection/sourcenccriteriaselect',
  component: SourceInspectionCriteriaSelectComponent,
  canActivate: [AuthGuard, ModuleAccessGuard]
}

// STEP 2: If route doesn't exist, add it
// Example of adding missing route:
{
    path: 'source-inspection',
    loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent)
}

// STEP 3: Verify lazy loading structure
// Ensure the module has proper routing configuration
const routes: Routes = [
  {
    path: 'sourcenccriteriaselect',
    component: SourcenCriteriaSelectComponent
  }
];
```

### Conditional URL Verification
```typescript
// CRITICAL: Check for URLs used in conditional statements
// These are often missed in direct navigation searches

// SEARCH PATTERN: this\.siState\s*(==|!=)\s*['\"].*['\"]
// EXAMPLE FINDINGS:
if (this.siState == "/app/sourceinspection/sourcenccriteriaselect") {
    this.navigate(['/app/sourceinspection/sourceresults']);
} else if (this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate") {
    this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
}

// VERIFICATION: Ensure all conditional URLs exist in app-routing.module.ts
// ADD MISSING ROUTES:
{
  path: 'source-inspection',
  loadComponent: () => import('./components/sourceInspection/sourceInspection.component'),
  children: [
    {
      path: 'sourcenccriteriaselect',
      loadComponent: () => import('./components/sourceInspection/sourceNcCriteriaSelect/sourceNcCriteriaSelect.component')
    }
  ]
}

{
  path: 'shop-floor-execution',
  loadComponent: () => import('./components/shopFloorExecution/shopFloorExecution.component'),
  children: [
    {
      path: 'sfetestinspect',
      children: [
        {
          path: 'sfetestinspectnccreate',
          loadComponent: () => import('./components/shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component')
        }
      ]
    }
  ]
}
```

## Components to Update
This checklist applies to all Angular components that use routing, particularly:
- Components using `router.navigate`
- Components with `navigate` calls inside `subscribeToEventQueueService` events

## Verification Steps
1. Search for `this.router.navigate` patterns
2. Search for `queryParams:` usage
3. Search for `navigate` calls inside `subscribeToEventQueueService`
3a. Search for `window.location.reload()` after `navigate` calls and replace with `navigateWithReload`
4. Search for `convertStateToRoute` function definitions (remove except from baseComponentController)
4a. **Search for `convertStateToRoute(` usage in all TypeScript and HTML files**
   - Search pattern: `convertStateToRoute\(`
   - Replace with actual URLs from `stateToRouteMap` or `.state.ts` files
   - Remove hidden spans used for parent route activation
   - Example searches:
     - TypeScript: `this.navigate([convertStateToRoute(`
     - HTML templates: `[routerLink]="[convertStateToRoute(`
     - Event handlers: `(click)="navigate([convertStateToRoute(`
5. Search for legacy state URLs (e.g., `app.module.component`) and replace with mapped route URLs
6. Search for state URL comparisons in conditional statements and replace with route URLs
7. Validate raw URLs in `this.navigate` calls exist in `stateToRouteMap`
8. **CRITICAL**: Check URLs in conditional statements (e.g., `this.siState == "/app/..."`)
   - Search for: `this\.siState\s*(==|!=)\s*['\"].*['\"]`
   - These URLs are also used for navigation but may be missed in direct navigate() calls
   - Verify all conditional URLs exist in app-routing.module.ts
9. Verify all URLs in components exist as routes in `app-routing.module.ts`
10. Add missing routes to `app-routing.module.ts` with correct component mappings
11. For parent tabs with child routes, use `[routerLinkActiveOptions]="{exact: false}"` to keep parent active
12. Test navigation functionality after changes
13. Verify query parameters are properly passed and received