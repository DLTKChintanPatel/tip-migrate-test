# Angular 20 Migration Checklist
## Complete Guide for UI-Router to Angular Router Migration

*Based on successful APQ Module migration - all patterns proven and tested*

## 📚 Research Phase: Angular 20 Best Practices
- [ ] **Before starting migration, research current Angular 20 best practices**
  - Web search: "Angular 20 best practices 2025 standalone components"
  - Web search: "Angular 20 migration patterns UI-Router to Angular Router"
  - Web search: "Angular 20 performance optimization standalone components"
  - Review official Angular documentation for latest patterns
  - Check for any breaking changes or deprecated patterns
  - Validate our patterns against current community standards

---

## 🎯 Phase 1: Routing Migration

### ✅ 1.1 Convert Loading Patterns
- [ ] **Replace loadChildren with loadComponent**
  ```typescript
  // ❌ Old UI-Router pattern
  loadChildren: () => import('./module').then(m => m.ModuleClass)
  
  // ✅ New Angular 20 pattern  
  loadComponent: () => import('./component').then(m => m.ComponentClass)
  ```

- [ ] **Verify component exports match import names**
  - Check `export class ComponentName` matches import expectation
  - Example: `ApqIdentificationComponent` vs `ApqIdentification`

### ✅ 1.2 Systematic Missing Route Discovery (Critical New Pattern)
- [ ] **Find routes referenced in HTML but missing from routing module**
  ```bash
  # 1. Find all HTML template routerLink references
  grep -r "\[routerLink\]" --include="*.html" src/
  
  # 2. Find all NavigationService state mappings
  grep -r "uiRouterStateMap" --include="*.ts" src/
  
  # 3. Cross-reference with actual routes in app-routing.module.ts
  # Look for patterns like: components exist but routes missing
  ```

- [ ] **Verify components exist BEFORE adding routes**
  ```bash
  # Use Glob tool to find component files
  find . -name "*ComponentName*.component.ts"
  
  # Verify export names match import expectations
  # Check that export class ComponentName matches import expectation
  ```

- [ ] **Systematic component-to-route mapping verification**
  1. List all components in module directory
  2. Check which components have corresponding routes
  3. Add missing routes for existing components
  4. Remove routes for non-existent components

### ✅ 1.3 Fix Route Structure
- [ ] **Add comprehensive child routes**
  ```typescript
  {
    path: 'parent',
    loadComponent: () => import('./parent.component').then(m => m.Parent),
    children: [
      { path: '', redirectTo: 'default', pathMatch: 'full' },
      { path: 'default', loadComponent: () => import('./default.component').then(m => m.Default) }
    ]
  }
  ```

- [ ] **Handle deep nesting (6+ levels)**
  - Ensure parent components exist for all nested routes
  - Add proper redirects for default routes

- [ ] **Fix HTML template routerLink paths**
  ```html
  <!-- ❌ Missing /app prefix -->
  <a [routerLink]="['/modulename/submodule']">
  
  <!-- ✅ Correct with /app prefix -->  
  <a [routerLink]="['/app/modulename/submodule']">
  ```

---

## 🎨 Phase 2: Component Architecture

### ✅ 2.1 Standalone Components Setup
- [ ] **Verify standalone: true in all components**
  ```typescript
  @Component({
    selector: 'component-name',
    templateUrl: './component.html',
    standalone: true,
    imports: [/* required imports */]
  })
  ```

- [ ] **Check component decorators syntax**
  ```typescript
  // ✅ Correct - commas not semicolons
  selector: 'app-component',
  templateUrl: './component.html',
  standalone: true,
  ```

### ✅ 2.2 Essential Component Imports
- [ ] **Add missing UI component imports (CRITICAL - Most Common Failure Point)**
  ```typescript
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiComponent,              // ← Essential for forms
    TipQaUiLabelComponent,         // ← Essential for labels (prevents gray boxes)
    ValidationSetupComponent,      // ← Essential for validation
    TipQaUiDropDownComponent,      // ← CRITICAL for dropdowns (most commonly missed)
    TipAttributeDirectivesModule   // ← Essential for directives
  ]
  ```

### ✅ 2.3 Specific Import Combination Patterns
- [ ] **For Form-Heavy Components (Identification, Processing, Closure)**
  ```typescript
  // Complete import set - DO NOT SKIP ANY
  imports: [
    CommonModule, FormsModule,
    TipQaUiComponent, TipQaUiLabelComponent, ValidationSetupComponent,
    TipQaUiDropDownComponent, TipAttributeDirectivesModule,
    TipDateFieldModule
  ]
  ```

- [ ] **For Report Components (Tracking, Analytics)**
  ```typescript
  // Report-specific imports - includes find forms
  imports: [
    CommonModule, FormsModule,
    TipQaUiComponent, TipQaUiLabelComponent, ValidationSetupComponent,
    TipQaUiDropDownComponent, TipAttributeDirectivesModule,
    // Add all required FindForm components
    PartNumberFindFormComponent, CommodityFindFormComponent,
    SupplierFindFormComponent, CustomerFindFormComponent,
    // etc...
  ]
  ```

- [ ] **Verify TipQaUiDropDownComponent is NEVER missed**
  - This component is critical for multi-select dropdowns
  - Most recurring issue in APQ migration
  - Always include even if unsure about dropdown usage

---

## 🔧 Phase 3: Component Functionality

### ✅ 3.1 Language Initialization 
- [ ] **Add language initialization in ngOnInit**
  ```typescript
  ngOnInit(): void {
    super.onInit();
    // Initialize language variables - ensures vari[0] is available
    this.vari = this.angularDataService.returnLanguage();
    // Trigger change detection to update UI elements
    this.cdr.detectChanges();
  }
  ```

- [ ] **Add ChangeDetectorRef injection**
  ```typescript
  import { ChangeDetectorRef } from '@angular/core';
  
  constructor(/* other params */, private cdr: ChangeDetectorRef) {
    // constructor logic
  }
  ```

### ✅ 3.2 Object Initialization (Critical Pattern)
- [ ] **Initialize ALL objects in constructor to prevent undefined errors**
  ```typescript
  constructor() {
    // ALWAYS initialize record object to prevent undefined errors in template
    this.record = {};
    
    // Initialize domain properties that templates access
    if (!this.domain.supplierRestrictionObj) {
      this.domain.supplierRestrictionObj = { supplierRestricted: false };
    }
    
    // Initialize arrays that ngFor loops over
    this.dataList = [];
    this.selectionOptions = [];
  }
  ```

### ✅ 3.3 Domain Object Initialization Pattern
- [ ] **Check for common domain object patterns**
  ```typescript
  // Pattern discovered in APQ - check each module for similar
  if (!this.domain.supplierRestrictionObj) {
    this.domain.supplierRestrictionObj = { supplierRestricted: false };
  }
  
  // Look for other domain objects that templates access:
  // domain.userPermissions, domain.configSettings, domain.businessRules
  ```

- [ ] **Initialize objects BEFORE template renders**
  - Constructor is safest place for object initialization
  - Never assume objects exist from parent components
  - Always check for nested object properties

### ✅ 3.4 Async Change Detection Timing (Precise Pattern)
- [ ] **Use specific timing for change detection**
  ```typescript
  ngOnInit(): void {
    // ... synchronous initialization
    this.vari = this.angularDataService.returnLanguage();
    this.cdr.detectChanges(); // First trigger for immediate UI update
    
    // ... async operations (API calls, etc.)
    this.activate();
    
    // Second trigger after async operations complete
    setTimeout(() => this.cdr.detectChanges(), 0);
  }
  ```

- [ ] **Why setTimeout with 0 milliseconds?**
  - Pushes change detection to next tick of event loop
  - Ensures all async operations have resolved
  - Prevents "ExpressionChangedAfterItHasBeenCheckedError"
  - DO NOT use arbitrary delays like setTimeout(100) - use 0

---

## 🚀 Phase 4: Navigation & Service Integration

### ✅ 4.1 NavigationService Integration Pattern (Detailed)
- [ ] **Add comprehensive UI-Router state mappings for backward compatibility**
  ```typescript
  // In NavigationService - EXACT pattern used in APQ migration
  private uiRouterStateMap: { [key: string]: string } = {
    // APQ module mappings - use as template for other modules
    'app.advProductQuality.apqIdentification': '/app/advanced-product-quality/apqidentification',
    'app.advProductQuality.apqProcessing': '/app/advanced-product-quality/apqprocessing',
    'app.advProductQuality.apqClosure': '/app/advanced-product-quality/apqclosure',
    'app.advProductQuality.apqApprovals': '/app/advanced-product-quality/apqapprovals',
    'app.advProductQuality.apqReports': '/app/advanced-product-quality/apqreports',
    
    // Administration routes - critical for nested navigation
    'app.advProductQuality.categoryCode': '/app/advanced-product-quality/categorycode',
    'app.advProductQuality.taskCode': '/app/advanced-product-quality/taskcode',
    
    // Add ALL old states - don't assume which ones are used
  };
  ```

- [ ] **State Mapping Discovery Process**
  1. Search codebase for old UI-Router state names: `grep -r "\.go(" --include="*.ts"`
  2. Search for state references: `grep -r "app\." --include="*.ts" | grep -v import`
  3. Check NavigationService calls: `grep -r "navigateToPage" --include="*.ts"`
  4. Map EVERY discovered state - don't skip any

- [ ] **CRITICAL: NavigationService Path Mismatch Resolution (Access Control Pattern)**
  ```typescript
  // Routes exist but NavigationService expects different paths - COMMON ISSUE
  
  // Example from Access Control migration:
  // Route defined as: massdocumentreassignment
  // NavigationService expects: massdocreassignment
  
  // FIX STRATEGY:
  // 1. Compare NavigationService uiRouterStateMap paths with actual routes
  // 2. Either update routes to match NavigationService OR update NavigationService
  // 3. Prefer updating routes to match NavigationService for consistency
  
  'app.massdocreassignment': '/app/access-control/massdocreassignment',  // NOT massdocumentreassignment
  'app.motd': '/app/access-control/motd',  // NOT messageoftheday
  'app.loggedinusers': '/app/access-control/loggedinusers',  // ADD missing mappings
  ```

- [ ] **Ensure NavigationService handles all parameter patterns**
  ```typescript
  navigateToPage(routeName: string, params?: any): void {
    // Handle both old UI-Router states and new Angular routes
    let targetRoute = this.uiRouterStateMap[routeName] || routeName;
    
    // Preserve query parameters and route parameters
    if (params) {
      this.router.navigate([targetRoute], { queryParams: params });
    } else {
      this.router.navigate([targetRoute]);
    }
  }
  ```

- [ ] **Update navigation calls**
  ```typescript
  // Replace UI-Router $state.go calls with Angular Router
  this.navigationService.navigateToPage('routeName', params);
  ```

### ✅ 4.2 HTML Template routerLink Path Corrections (Critical Pattern)
- [ ] **Fix ALL HTML template routerLink paths to use /app prefix**
  ```html
  <!-- ❌ WRONG: Missing /app prefix (causes 404s) -->
  <a [routerLink]="['/codemaintenance/recordlock/recordlockquery']">Query</a>
  
  <!-- ✅ CORRECT: Include /app prefix -->
  <a [routerLink]="['/app/code-maintenance/recordlock/recordlockquery']">Query</a>
  ```

- [ ] **Verify path naming consistency within same template (NEW)**
  ```html
  <!-- ❌ WRONG: Mixed naming in same template -->
  <a [routerLink]="['/app/access-control/businessunitsetup/tab1']">Tab 1</a>
  <a [routerLink]="['/app/access-control/business-unit-setup/tab2']">Tab 2</a>
  
  <!-- ✅ CORRECT: Consistent naming throughout -->
  <a [routerLink]="['/app/access-control/business-unit-setup/tab1']">Tab 1</a>
  <a [routerLink]="['/app/access-control/business-unit-setup/tab2']">Tab 2</a>
  ```

- [ ] **Convert old uiSref directives to routerLink**
  ```html
  <!-- ❌ OLD UI-Router directive -->
  <a uiSref="app.accesscontrol.acsecuritygroup.acsecuritygroupsprtyperel">SPR Type</a>
  
  <!-- ✅ NEW Angular Router directive -->
  <a [routerLink]="['/app/access-control/acsecuritygroup/acsecuritygroupsprtyperel']">SPR Type</a>
  ```

- [ ] **Update routerLinkActive directives**
  ```html
  <!-- ❌ OLD: uiSrefActive -->
  <li uiSrefActive="active">
  
  <!-- ✅ NEW: routerLinkActive -->
  <li routerLinkActive="active">
  ```

- [ ] **Systematic HTML template fix process**
  1. Search for all HTML files: `find . -name "*.html"`
  2. Search for old directives: `grep -r "uiSref" --include="*.html"`
  3. Search for incorrect routerLink paths: `grep -r "\[routerLink\]" --include="*.html" | grep -v "/app/"`
  4. Fix ALL occurrences systematically - don't skip any

### ✅ 4.3 TypeScript Controller Navigation Path Updates (NEW)
- [ ] **Update router.navigate() calls in controller files**
  ```typescript
  // ❌ OLD: Incorrect path format
  this.router.navigate(['/app/trainingmanagement/tmjobtype/tmjobtypequery']);
  
  // ✅ NEW: Updated path format
  this.router.navigate(['/app/training-management/tmjobtype/tmjobtypequery']);
  ```

- [ ] **Systematic controller fix process**
  ```bash
  # Find all TypeScript controller files with navigation
  grep -r "router.navigate" --include="*.ts" src/
  
  # Look for path format inconsistencies
  grep -r "navigate.*trainingmanagement" --include="*.ts" src/
  
  # Update ALL navigation paths to match HTML template patterns
  ```

### ✅ 4.4 Cross-Module Component Redirects (NEW)
- [ ] **Identify components that belong to different modules than their menu location**
  ```typescript
  // Example: Access Control menu contains Training Management components
  // Job Code, Personnel Class, Personnel Type are in Access Control menu
  // but actual components are in Training Management module
  
  // Solution: Add NavigationService redirects
  'app.jobcode.jobcodequery': '/app/training-management/tmjobtype/tmjobtypequery',
  'app.personnelclass.personnelclassquery': '/app/training-management/tmpersonnelclass/tmpersonnelclassquery',
  'app.personneltype.personneltypequery': '/app/training-management/tmpersonneltype/tmpersonneltypequery'
  ```

- [ ] **Component location verification process**
  1. Check if components exist in expected module directory
  2. Search master branch for component location if not found
  3. Add NavigationService redirects instead of creating duplicate components
  4. Test navigation from original menu location works properly

### ✅ 4.5 Parent Component Loading for Tab Navigation (NEW)
- [ ] **Ensure routing structure loads parent components with tab navigation**
  ```typescript
  // ❌ WRONG: Direct route to child bypasses parent with tabs
  { path: 'tmjobtype', loadComponent: () => import('./tmJobTypeQuery/tmJobTypeQuery.component').then(m => m.TmJobTypeQueryComponent) }
  
  // ✅ CORRECT: Load parent component with tab navigation, then children
  {
    path: 'tmjobtype',
    loadComponent: () => import('./tmJobType/tmJobType.component').then(m => m.TmJobTypeComponent),
    children: [
      { path: '', redirectTo: 'tmjobtypequery', pathMatch: 'full' },
      { path: 'tmjobtypequery', loadComponent: () => import('./tmJobTypeQuery/tmJobTypeQuery.component').then(m => m.TmJobTypeQueryComponent) }
    ]
  }
  ```

- [ ] **Verify parent component contains tab navigation structure**
  ```html
  <!-- Parent component should have tab navigation -->
  <ul class="nav nav-tabs">
    <li routerLinkActive="active">
      <a [routerLink]="['./tmjobtypequery']">Query</a>
    </li>
    <li routerLinkActive="active">  
      <a [routerLink]="['./tmjobtypelist']">List</a>
    </li>
  </ul>
  <router-outlet></router-outlet>
  ```

### ✅ 4.6 Route Parameter Handling
- [ ] **Update parameter extraction**
  ```typescript
  // Use Angular Router params instead of UI-Router
  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      // Handle parameters
    });
  }
  ```

---

## 🔍 Phase 5: Testing & Validation

### ✅ 5.1 Systematic Route Testing (Access Control Pattern)
- [ ] **Test EVERY route systematically - don't assume anything works**
  ```bash
  # Create a test matrix of all routes
  # Test each URL individually in browser
  # Look for: 404s, 202s, component loading errors, tab navigation issues
  ```

- [ ] **Tab navigation verification (Critical for complex modules)**
  - [ ] Click every tab in every component
  - [ ] Verify all tabs load without 404s
  - [ ] Check for mixed uiSref/routerLink issues
  - [ ] Look for tabs that show "some work, some don't" pattern

- [ ] **Parent-child route relationship testing**
  - [ ] Parent module landing pages load correctly
  - [ ] Child routes navigate without 404 errors
  - [ ] Deep nested routes (6+ levels) work properly
  - [ ] Back/forward browser navigation works
  - [ ] Query parameters preserved correctly

### ✅ 5.2 Cross-Reference Verification (New Critical Step)
- [ ] **NavigationService mapping verification**
  ```typescript
  // Compare NavigationService paths with actual routes
  // Look for mismatches like: massdocumentreassignment vs massdocreassignment
  // Verify EVERY NavigationService mapping has corresponding route
  ```

- [ ] **HTML template audit**
  ```bash
  # Find old directives
  grep -r "uiSref" --include="*.html" src/
  
  # Find incorrect routerLink paths (missing /app)
  grep -r "\[routerLink\]" --include="*.html" | grep -v "/app/"
  
  # Fix ALL occurrences - don't leave any mixed old/new patterns
  ```

### ✅ 5.3 UI Component Verification
- [ ] **Test form functionality**
  - [ ] All field labels display correctly (not gray boxes)
  - [ ] Dropdown components render and function
  - [ ] Multi-select checkboxes work
  - [ ] Date pickers and input fields functional
  - [ ] Validation messages appear correctly

### ✅ 5.4 Error Resolution
- [ ] **Fix TypeScript compilation errors BEFORE testing**
  ```bash
  npx tsc --noEmit --skipLibCheck
  ```
  - [ ] Resolve TS2551 (Property does not exist)
  - [ ] Fix TS2304 (Cannot find name)
  - [ ] Address TS2554 (Expected X arguments, got Y)
  - [ ] Verify component export names match import expectations

- [ ] **Runtime error checking**
  - [ ] No "Cannot read properties of undefined" errors
  - [ ] No missing component import errors
  - [ ] No routing-related errors in console
  - [ ] No NavigationService mapping errors

---

## 📊 Phase 6: Performance & Optimization

### ✅ 6.1 Bundle Optimization
- [ ] **Verify lazy loading works correctly**
  - [ ] Components load on-demand
  - [ ] No unnecessary eager loading
  - [ ] Check browser dev tools Network tab

- [ ] **Remove unused imports**
  - [ ] Clean up old UI-Router imports
  - [ ] Remove deprecated module imports
  - [ ] Minimize component import arrays

### ✅ 6.2 Change Detection Optimization  
- [ ] **Optimize change detection triggers**
  - [ ] Use OnPush strategy where applicable
  - [ ] Minimize unnecessary detectChanges() calls
  - [ ] Implement trackBy functions for ngFor loops

---

## 🎯 Module-Specific Patterns

### ✅ Advanced Product Quality (APQ) Pattern
*Successfully completed - use as reference*

**Key Routes Fixed:**
- `/app/advanced-product-quality/*` - Main module routes
- `/app/apqtype/*` - Type management with 6-level nesting
- `/app/apqreports/apqtrackingreport` - Specific report routes
- All administration subroutes with proper parent-child relationships

**Critical Components:**
- Identification, Processing, Closure tabs - needed full component imports
- Tracking Report - needed dropdown component + domain object initialization  
- Type Notifications - needed separate components for Notification vs Escalation

### ✅ Replication Pattern for Other Modules
Use APQ as template for:
- **Audit Management** - Similar structure expected
- **Change Management** - Complex nested routes expected  
- **Corrective Action** - Form-heavy components expected
- **Complaint Handling** - Similar UI component requirements
- **Document Management** - File handling + navigation complexity
- **Failure Mode & Effects** - Technical configuration complexity

---

## 🚨 Common Pitfalls & Solutions (Bulletproof Patterns)

### ❌ **CRITICAL Pitfall 1: Missing TipQaUiDropDownComponent Import**
**Symptoms:** Dropdowns appear as empty divs, multi-select checkboxes don't render, form sections completely blank
**Root Cause:** TipQaUiDropDownComponent is THE most commonly missed import
**Solution:** ALWAYS verify this import is present - check every component
**Prevention:** Add to template import checklist first, not last

### ❌ **CRITICAL Pitfall 2: Incorrect Route Structure - Parent/Child Mismatch**
**Symptoms:** 404 errors despite component existing, navigation works from some places but not others
**Root Cause:** Routes defined at wrong level (root vs child) or missing parent component
**Solution:** Compare route structure with master branch, verify parent components exist
**Prevention:** Draw route hierarchy diagram before implementing

### ❌ **CRITICAL Pitfall 3: Object Initialization Race Conditions**
**Symptoms:** "Cannot read properties of undefined" that appear intermittently
**Root Cause:** Template tries to access objects before they're initialized
**Solution:** Initialize ALL objects in constructor, not ngOnInit
**Prevention:** Never assume objects exist - always initialize defensively

### ❌ **CRITICAL Pitfall 4: Change Detection Timing**
**Symptoms:** Labels show as placeholders initially then populate, flickering UI
**Root Cause:** Language data loads after initial render
**Solution:** Use immediate + delayed change detection pattern
**Prevention:** Always use setTimeout(() => this.cdr.detectChanges(), 0) after async operations

### ❌ **CRITICAL Pitfall 5: Component Export Name Mismatches**
**Symptoms:** TypeScript errors TS2551, components fail to load
**Root Cause:** Import expects different name than component exports
**Solution:** Verify export class name matches import expectation exactly
**Prevention:** Use IDE auto-import instead of manual typing

### ❌ **CRITICAL Pitfall 6: Missing /app Prefix in HTML Templates**
**Symptoms:** Tab navigation gives 404 despite route existing
**Root Cause:** routerLink uses relative paths without proper prefix
**Solution:** Always use [routerLink]="['/app/module/route']" pattern
**Prevention:** Search and replace all routerLink occurrences systematically

### ❌ **CRITICAL Pitfall 7: NavigationService Path Mismatches**
**Symptoms:** Routes exist and components load, but navigation from menus gives 404s
**Root Cause:** NavigationService expects different path names than what's defined in routing
**Solution:** Compare NavigationService uiRouterStateMap with actual route paths, fix mismatches
**Prevention:** Always verify NavigationService mappings match route definitions exactly
**Example:** Route defined as `massdocumentreassignment` but NavigationService expects `massdocreassignment`

### ❌ **CRITICAL Pitfall 8: HTML Template routerLink Path Issues**
**Symptoms:** Tab navigation gives 404s despite routes existing
**Root Cause:** HTML templates use relative paths without /app prefix
**Solution:** Search and replace ALL routerLink paths to include /app prefix
**Prevention:** Use systematic search approach: `grep -r "\[routerLink\]" --include="*.html" | grep -v "/app/"`
**Example:** `[routerLink]="['/codemaintenance/recordlock/']"` should be `[routerLink]="['/app/code-maintenance/recordlock/']"`

### ❌ **CRITICAL Pitfall 9: Old uiSref Directives Still Present**
**Symptoms:** Some tabs work, others don't - intermittent navigation failures
**Root Cause:** HTML templates contain mix of new routerLink and old uiSref directives
**Solution:** Search and replace ALL uiSref with routerLink, update uiSrefActive to routerLinkActive
**Prevention:** Search entire codebase: `grep -r "uiSref" --include="*.html"` and fix ALL occurrences

### ❌ **CRITICAL Pitfall 10: Assumptions About Existing Functionality**
**Symptoms:** Features that worked before migration now fail
**Root Cause:** Assuming components/services work the same way in Angular 20
**Solution:** Test every single feature, don't assume anything still works
**Prevention:** Create comprehensive test matrix before starting migration

### ❌ **CRITICAL Pitfall 11: Mixed Path Naming in Same Template (NEW)**
**Symptoms:** Some tabs work, others in same component don't - inconsistent navigation behavior
**Root Cause:** HTML template uses mixed naming conventions (e.g., `/businessunitsetup/` and `/business-unit-setup/` in same file)
**Solution:** Audit every HTML template for consistent path naming throughout
**Prevention:** Search for mixed patterns: `grep -r "businessunitsetup" --include="*.html" | grep -v "business-unit-setup"`
**Example:** Business Unit Setup had 3 tabs using `/business-unit-setup/` and 3 tabs using `/businessunitsetup/`

### ❌ **CRITICAL Pitfall 12: Bypassing Tab-Enabled Parent Components (NEW)**
**Symptoms:** Routes load components but tabs are missing - "Where are the tabs?" issue
**Root Cause:** Routing goes directly to child components without loading parent that contains tab structure
**Solution:** Restructure routing to load parent component first, then child components via router-outlet
**Prevention:** Always verify parent component has `<ul class="nav nav-tabs">` and `<router-outlet></router-outlet>`
**Example:** Training Management tmjobtype went directly to TmJobTypeQueryComponent instead of loading TmJobTypeComponent parent

### ❌ **CRITICAL Pitfall 13: Cross-Module Component Assumptions (NEW)**
**Symptoms:** Components missing despite being listed in module menu
**Root Cause:** Assuming components belong to module where menu appears (e.g., Access Control menu has Training Management components)
**Solution:** Search master branch for actual component location, add NavigationService redirects instead of duplicating
**Prevention:** Always verify component existence in expected module directory before creating new components
**Example:** Job Code, Personnel Class, Personnel Type appear in Access Control but are actually Training Management components

### ❌ **CRITICAL Pitfall 14: Incomplete Controller Navigation Updates (NEW)**
**Symptoms:** HTML tab navigation works but programmatic navigation in controllers fails
**Root Cause:** Updated HTML template paths but forgot TypeScript controller `router.navigate()` calls
**Solution:** Search all controller files for `router.navigate()` and update paths to match HTML template patterns
**Prevention:** Use systematic approach: `grep -r "router.navigate" --include="*.ts"` and audit ALL navigation calls
**Example:** HTML uses `/app/training-management/` but controller still uses `/app/trainingmanagement/`

### ❌ **CRITICAL Pitfall 15: Incomplete Route Structure Testing (NEW)**
**Symptoms:** Routes exist and load but functionality is broken (no tabs, wrong parent component)
**Root Cause:** Testing only that route loads, not that full component hierarchy loads correctly
**Solution:** Test complete user workflow - navigation, tabs, forms, not just initial page load
**Prevention:** Create test matrix covering: menu navigation → parent component loads → tabs work → child components load
**Example:** Added tmsetup routes but didn't verify TmSetupComponent parent had proper tab navigation structure

### ❌ **CRITICAL Pitfall 16: Sub Tab Parent-Child Route Hierarchy Issues (NEW)**
**Symptoms:** Parent component loads fine but sub tabs give 404 errors when clicked
**Root Cause:** NavigationService state mappings don't match what domain's `getDefaultTabInfoList()` generates
**Solution:** Ensure NavigationService state keys EXACTLY match domain-generated state names
**Prevention:** Check domain's `getDefaultTabInfoList()` call and align NavigationService mappings

**Real Example from CM Escalation:**
```typescript
// ❌ WRONG: NavigationService keys don't match domain expectation
// Domain generates: 'app.chescalation.chescalationquery' 
// But NavigationService has: 'app.chescalation.cmescalationquery'

// ✅ CORRECT: NavigationService keys match domain exactly
// Domain calls: GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.chescalation", "ESCALATION")
// Domain generates: 'app.chescalation.chescalationquery', 'app.chescalation.chescalationlist'
// NavigationService maps:
'app.chescalation.chescalationquery': '/app/cmescalation/cmescalationquery',
'app.chescalation.chescalationlist': '/app/cmescalation/cmescalationlist',
```

**Critical Pattern:** `getDefaultTabInfoList(baseUrl, title)` generates `baseUrl.baseScreenName + query/list/formview`
- Input: "app.chescalation" → Generates: "app.chescalation.chescalationquery"  
- NavigationService MUST have exact key: `'app.chescalation.chescalationquery'`

**HTML Template Pattern for Manual Routes:**
```html
<!-- ❌ WRONG: Missing parent route segment -->
<a routerLink="/app/amtypeuiconfig/identification">Audit Identification</a>

<!-- ✅ CORRECT: Complete parent-child hierarchy -->
<a routerLink="/app/amtype/amtypeuiconfig/identification">Audit Identification</a>
```

### ❌ **CRITICAL Pitfall 17: Cross-Module Service Dependencies in Sub Routes (NEW)**
**Symptoms:** Sub tabs load placeholder content instead of real forms/functionality
**Root Cause:** Child components require services from different modules (e.g., AuditProcess components need AuditProcessDomain but loaded in AmType context)
**Solution:** Either create module-specific components OR provide missing services in parent component
**Prevention:** Check child component constructor dependencies before implementing routes
**Real Example from AmType UI Configuration:**
```typescript
// ❌ WRONG: Loading cross-module components without required services
{
  path: 'identification',
  loadComponent: () => import('./components/auditProcess/auditIdentification/auditIdentification.component')
  // ^ This needs AuditProcessDomain but parent only provides AmTypeDomain
}

// ✅ SOLUTION 1: Provide missing services in parent
@Component({
  providers: [AuditProcessDomain, AuditProcessService]  // Add missing services
})
export class AmTypeUiConfigComponent {
  constructor(
    public auditProcessDomain: AuditProcessDomain,  // Inject required service
    // ... other services
  ) {
    // Initialize cross-domain services
    this.auditProcessDomain.onBusinessUnitUpdated(this.domain.userData);
  }
}

// ✅ SOLUTION 2: Create module-specific components (if cross-domain approach too complex)
// Create AmTypeUiConfigIdentificationComponent that extends AmTypeCommonController instead
```
**Critical Decision Point:** Choose real components with service fixes over placeholder components - users expect full functionality

---

## ✅ Success Criteria Checklist

### Module Migration Complete When:
- [ ] All routes navigate without 404 errors
- [ ] All form components render correctly with labels
- [ ] Dropdowns and interactive elements function
- [ ] No TypeScript compilation errors
- [ ] No runtime console errors
- [ ] Navigation preserves user context/state
- [ ] Performance comparable to original

### Quality Gates:
- [ ] **Functionality**: 100% feature parity with original
- [ ] **Performance**: No significant slowdown in navigation
- [ ] **Reliability**: No console errors during normal usage
- [ ] **Maintainability**: Code follows Angular 20 best practices

---

## 📝 Documentation & Handoff

### ✅ Migration Documentation
- [ ] Document all route mappings (old → new)
- [ ] List component import requirements per module
- [ ] Record any module-specific initialization patterns
- [ ] Note performance optimizations applied

### ✅ Team Knowledge Transfer
- [ ] Share successful patterns with team
- [ ] Create module-specific migration notes
- [ ] Update development guidelines
- [ ] Train team on new debugging approaches

---

*This checklist represents proven patterns from successful APQ module migration. Each item has been tested and validated. Use this as your systematic approach for all remaining module migrations.*

**Next Modules Priority:**
1. **Audit Management** (similar complexity to APQ)
2. **Change Management** (heavy routing complexity)  
3. **Corrective Action** (form-heavy components)
4. **Document Management** (file handling complexity)
5. **Complaint Handling** (business-critical workflows)