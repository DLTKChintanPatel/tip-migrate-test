# Angular 20 Migration Checklist
## Complete Guide for UI-Router to Angular Router Migration

*Based on successful APQ Module migration - all patterns proven and tested*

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

### ✅ 1.2 Fix Route Structure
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
- [ ] **Add missing UI component imports**
  ```typescript
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiComponent,              // ← Essential for forms
    TipQaUiLabelComponent,         // ← Essential for labels  
    ValidationSetupComponent,      // ← Essential for validation
    TipQaUiDropDownComponent,      // ← Essential for dropdowns
    TipAttributeDirectivesModule   // ← Essential for directives
  ]
  ```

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

### ✅ 3.2 Object Initialization
- [ ] **Initialize objects in constructor to prevent undefined errors**
  ```typescript
  constructor() {
    // Initialize record object to prevent undefined errors in template
    this.record = {};
    
    // Initialize domain properties if needed
    if (!this.domain.supplierRestrictionObj) {
      this.domain.supplierRestrictionObj = { supplierRestricted: false };
    }
  }
  ```

- [ ] **Add async change detection for complex initialization**
  ```typescript
  ngOnInit(): void {
    // ... initialization code
    // Trigger change detection after async operations
    setTimeout(() => this.cdr.detectChanges(), 0);
  }
  ```

---

## 🚀 Phase 4: Navigation & Service Integration

### ✅ 4.1 NavigationService Integration  
- [ ] **Add UI-Router state mappings for backward compatibility**
  ```typescript
  // In NavigationService
  private uiRouterStateMap = {
    'app.module.submodule': '/app/module/submodule',
    // Add mappings for all old UI-Router states
  };
  ```

- [ ] **Update navigation calls**
  ```typescript
  // Replace UI-Router $state.go calls with Angular Router
  this.navigationService.navigateToPage('routeName', params);
  ```

### ✅ 4.2 Route Parameter Handling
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

### ✅ 5.1 Routing Verification
- [ ] **Test all navigation paths**
  - [ ] Parent module landing pages load correctly
  - [ ] Child routes navigate without 404 errors
  - [ ] Deep nested routes (6+ levels) work properly
  - [ ] Back/forward browser navigation works
  - [ ] Query parameters preserved correctly

### ✅ 5.2 UI Component Verification
- [ ] **Test form functionality**
  - [ ] All field labels display correctly (not gray boxes)
  - [ ] Dropdown components render and function
  - [ ] Multi-select checkboxes work
  - [ ] Date pickers and input fields functional
  - [ ] Validation messages appear correctly

### ✅ 5.3 Error Resolution
- [ ] **Fix TypeScript compilation errors**
  ```bash
  npx tsc --noEmit --skipLibCheck
  ```
  - [ ] Resolve TS2551 (Property does not exist)
  - [ ] Fix TS2304 (Cannot find name)
  - [ ] Address TS2554 (Expected X arguments, got Y)

- [ ] **Check console for runtime errors**
  - [ ] No "Cannot read properties of undefined" errors
  - [ ] No missing component import errors
  - [ ] No routing-related errors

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

## 🚨 Common Pitfalls & Solutions

### ❌ **Pitfall 1: Missing Component Imports**
**Symptoms:** Gray boxes, missing labels, non-functional dropdowns
**Solution:** Always add the complete set of TipQaUi imports

### ❌ **Pitfall 2: Incorrect Route Structure**  
**Symptoms:** 404 errors despite component existing
**Solution:** Verify parent-child route relationships and path matching

### ❌ **Pitfall 3: Undefined Property Access**
**Symptoms:** "Cannot read properties of undefined" console errors
**Solution:** Initialize all objects in constructor before template renders

### ❌ **Pitfall 4: Language Timing Issues**
**Symptoms:** Labels show as placeholders, vari[0] undefined
**Solution:** Initialize language in ngOnInit + trigger change detection

### ❌ **Pitfall 5: Wrong Component Loading**
**Symptoms:** Same content on different tabs
**Solution:** Verify each route loads the correct specific component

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