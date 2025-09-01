# Migration Notes for Future Developers

**Document Version:** 1.0  
**Created:** September 1, 2025  
**Migration Status:** Complete  

## Quick Reference Guide

### Navigation Pattern Changes
```typescript
// ❌ OLD (UI-Router - DO NOT USE)
this.navigationService.goToState('app.dashboard.list', {filter: 'active'});

// ✅ NEW (Angular Router - USE THIS)
this.router.navigate(['/app/dashboard/list'], {queryParams: {filter: 'active'}});

// ✅ LEGACY COMPATIBILITY (Temporary Bridge)
this.router.navigate([this.navigationService.getRouteForState('app.dashboard.list')], 
                     {queryParams: {filter: 'active'}});
```

### Parameter Access Changes
```typescript
// ❌ OLD (UI-Router - DO NOT USE)
const params = this.$stateParams;

// ✅ NEW (Angular Router - USE THIS)
const params = this.activatedRoute.snapshot.queryParams;

// ✅ FOR REACTIVE UPDATES
this.activatedRoute.queryParams.subscribe(params => {
    // Handle parameter changes
});
```

### State File Status
All `.state.ts` files now contain:
- **Commented UI-Router definitions** (preserved for reference)
- **Angular Router equivalent documentation** 
- **Navigation usage examples**
- **Legacy compatibility instructions**

## Component Development Guidelines

### Required Imports for Navigation
```typescript
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

// For legacy state name compatibility (temporary)
import { NavigationService } from '../services/navigation.service';
```

### Constructor Injection Pattern
```typescript
constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private navigationService: NavigationService // For legacy compatibility
) {}
```

### Standalone Component Pattern
All new components MUST use standalone pattern:
```typescript
@Component({
    selector: 'app-example',
    standalone: true,
    imports: [CommonModule, FormsModule, /* specific imports only */],
    templateUrl: './example.component.html'
})
export class ExampleComponent {}
```

### Route Guards Implementation
```typescript
// Functional guard pattern (Angular 20)
export const authGuard: CanActivateFn = (route, state) => {
    const userService = inject(UserService);
    return userService.isAuthenticated();
};

// In routing module
{
    path: 'protected-route',
    loadComponent: () => import('./component').then(m => m.Component),
    canActivate: [authGuard]
}
```

## Common Migration Issues and Solutions

### Issue 1: Navigation Not Working
**Symptoms:**
- Components not loading
- Routes returning 404
- Navigation errors in console

**Solutions:**
1. Check routing module configuration
2. Verify component imports in routing
3. Ensure proper lazy loading syntax
4. Check for typos in route paths

### Issue 2: Parameters Not Accessible
**Symptoms:**
- Parameters undefined
- Legacy parameter access failing

**Solutions:**
1. Replace `$stateParams` with `activatedRoute.snapshot.queryParams`
2. Use `activatedRoute.params` for route parameters
3. Subscribe to `activatedRoute.queryParams` for reactive updates

### Issue 3: State Name References
**Symptoms:**
- Old state names not resolving
- Legacy navigation calls failing

**Solutions:**
1. Use NavigationService.getRouteForState() for temporary compatibility
2. Update to direct router.navigate() calls with Angular Router paths
3. Check state mapping documentation for correct route paths

## Architectural Guidelines

### Module Organization
```typescript
// Feature module routing pattern
const routes: Routes = [
    {
        path: '',
        component: FeatureComponent,
        children: [
            {
                path: 'list',
                loadComponent: () => import('./list/list.component').then(m => m.ListComponent)
            },
            {
                path: 'detail/:id',
                loadComponent: () => import('./detail/detail.component').then(m => m.DetailComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FeatureRoutingModule {}
```

### Performance Best Practices
1. **Lazy Loading**: All feature modules use loadComponent()
2. **Tree Shaking**: Standalone components optimize bundle size
3. **Route Guards**: Implemented as functional guards for better performance
4. **Component Imports**: Only import what's needed (no barrel exports)

### Security Considerations
1. **All Routes Protected**: AuthGuard on all authenticated routes
2. **Module Access**: ModuleAccessGuard for feature-specific access
3. **Parameter Validation**: Validate all route and query parameters
4. **Error Handling**: Proper fallback routes configured

## State Mapping Reference

### Major Module Mappings
```typescript
// Access Control Module
'app.accesscontrol' → '/app/access-control'
'app.accesscontrol.aclist' → '/app/access-control/list'
'app.accesscontrol.businessunitsetup' → '/app/access-control/business-unit-setup'

// Non-Conformance Module  
'app.nonconformance' → '/app/nonconformance'
'app.nonconformance.nclist' → '/app/nonconformance/list'
'app.nonconformance.ncformview' → '/app/nonconformance/form'

// Manufacturing Data Module
'app.masterdata' → '/app/master-data'
'app.masterdata.mdmanufacturingplan' → '/app/master-data/manufacturing-plan'

// Dashboard and Core
'app.dashboard' → '/app/dashboard'
'app.error' → '/app/error'
```

### Parameter Patterns
```typescript
// State parameters → Query parameters
'app.module.detail' + { id: 123, mode: 'edit' }
→ '/app/module/detail' + { queryParams: { id: 123, mode: 'edit' } }

// Nested parameters preserved
'app.complex.nested.state' + { parentId: 1, childId: 2 }
→ '/app/complex/nested/state' + { queryParams: { parentId: 1, childId: 2 } }
```

## Testing Guidelines

### Navigation Testing
```typescript
// Test navigation functionality
it('should navigate to dashboard', async () => {
    await component.navigateToDashboard();
    expect(router.navigate).toHaveBeenCalledWith(['/app/dashboard']);
});

// Test parameter passing
it('should pass parameters correctly', async () => {
    await component.navigateWithParams(123, 'edit');
    expect(router.navigate).toHaveBeenCalledWith(
        ['/app/detail'], 
        { queryParams: { id: 123, mode: 'edit' } }
    );
});
```

### Route Testing
```typescript
// Test route configuration
it('should load component for route', () => {
    router.navigate(['/app/feature']);
    expect(location.path()).toBe('/app/feature');
});
```

## Debugging Tools

### Navigation Debugging
```typescript
// Add to component constructor for debugging
constructor(private router: Router) {
    router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
            console.log('Navigation completed:', event.url);
        }
    });
}
```

### Route Information
```typescript
// Get current route information
getCurrentRouteInfo() {
    console.log('Current URL:', this.router.url);
    console.log('Route params:', this.activatedRoute.snapshot.params);
    console.log('Query params:', this.activatedRoute.snapshot.queryParams);
}
```

## Performance Monitoring

### Key Metrics to Monitor
1. **Route Load Time**: Target <100ms for component loading
2. **Bundle Size**: Monitor for bundle size increases
3. **Memory Usage**: Watch for memory leaks in route transitions
4. **Error Rates**: Track navigation errors in production

### Performance Tools
```typescript
// Add performance tracking
router.events.pipe(
    filter(event => event instanceof NavigationEnd)
).subscribe((event: NavigationEnd) => {
    // Track navigation performance
    performance.mark('navigation-end');
});
```

## Common Pitfalls to Avoid

### ❌ Don't Do This
```typescript
// Don't import entire RouterModule in components
import { RouterModule } from '@angular/router';

// Don't use UI-Router patterns
this.navigationService.goToState('state.name');

// Don't access global state directly
this.tipSharedService.uiRouter.globals.params;

// Don't create barrel imports for components
export * from './all-components';
```

### ✅ Do This Instead
```typescript
// Import only what you need
import { Router, ActivatedRoute } from '@angular/router';

// Use Angular Router directly
this.router.navigate(['/route/path']);

// Use ActivatedRoute for parameters
this.activatedRoute.snapshot.queryParams;

// Import components directly
import { SpecificComponent } from './specific/specific.component';
```

## Future Development Guidelines

### Adding New Routes
1. **Create component first** with standalone pattern
2. **Add to routing module** with lazy loading
3. **Implement route guards** if needed
4. **Add navigation links** using router.navigate()
5. **Test navigation flow** thoroughly

### Modifying Existing Routes
1. **Check for existing usage** before changing paths
2. **Update navigation calls** consistently
3. **Preserve parameter patterns** where possible
4. **Test backward compatibility** if legacy code remains

### Route Organization
```typescript
// Group related routes
const featureRoutes: Routes = [
    { path: '', redirectTo: 'list', pathMatch: 'full' },
    { path: 'list', loadComponent: () => import('./list.component') },
    { path: 'detail/:id', loadComponent: () => import('./detail.component') },
    { path: 'edit/:id', loadComponent: () => import('./edit.component') }
];
```

## Support and Resources

### Key Files for Reference
- **Navigation Service**: `src/sm_client/app/services/navigation.service.ts`
- **Main Routing**: `src/sm_client/app/app-routing.module.ts`
- **State Mappings**: See MIGRATION_DOCUMENTATION.md
- **Migration Artifacts**: Preserved in agent workspace

### Documentation Locations
- **Migration Details**: `/agents/agent-migration-documentation-and-cleanup-specialist/MIGRATION_DOCUMENTATION.md`
- **State Conversions**: Check individual `.state.ts` files for Angular Router equivalents
- **Performance Data**: See migration artifacts for before/after metrics

### Getting Help
1. **Check migration documentation** for patterns and examples
2. **Review similar components** that have been successfully migrated
3. **Use NavigationService temporarily** for complex legacy compatibility
4. **Test thoroughly** in development before deploying

---

**Migration Team:** Multi-Agent System (Agents 1-8)  
**Documentation Maintained By:** Agent 8 - Migration Documentation and Cleanup Specialist  
**Last Updated:** September 1, 2025