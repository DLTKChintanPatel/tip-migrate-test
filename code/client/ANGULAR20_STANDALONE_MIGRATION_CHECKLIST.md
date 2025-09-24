# Angular 20 Standalone Component Migration Checklist

This checklist ensures complete migration from Angular module-based components to standalone components for Angular 20 compatibility.

## Migration Process Overview

Each component must be converted from module-based to standalone architecture by:
1. Adding standalone: true to @Component decorator
2. Migrating all dependencies to component-level imports
3. Verifying HTML template dependencies
4. Checking ViewChild/ViewChildren dependencies
5. Validating module file dependencies
6. Ensuring no missing imports

## Detailed Migration Steps

### Step 1: Component Decorator Migration
**Task**: Convert component to standalone
- [ ] Add `standalone: true` to @Component decorator
- [ ] Add `imports: []` array to @Component decorator
- [ ] Remove component from any NgModule declarations

**Example**:
```typescript
// Before
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html'
})

// After
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  standalone: true,
  imports: [
    // Dependencies will be added here
  ]
})
```

### Step 2: Analyze Component Dependencies
**Task**: Identify all component dependencies from multiple sources

#### 2.1 Check Component TypeScript File
- [ ] Review all imported services, components, directives, pipes
- [ ] Check constructor dependencies (services are usually provided at root)
- [ ] Review ViewChild/ViewChildren decorator references
- [ ] Check method calls that use external components/directives

#### 2.2 Check HTML Template File
- [ ] Scan for all custom components used (e.g., `<app-custom>`, `<tip-component>`)
- [ ] Identify all directives used (e.g., `*ngIf`, `*ngFor`, `ngModel`, custom directives)
- [ ] Find all pipes used (e.g., `| date`, `| currency`, custom pipes)
- [ ] Check for form controls and validators

#### 2.3 Check ViewChild/ViewChildren References
- [ ] Review all @ViewChild decorators for component/directive types
- [ ] Review all @ViewChildren decorators for component/directive types
- [ ] Verify template reference variables match ViewChild selectors

**Example ViewChild Analysis**:
```typescript
@ViewChild(GridComponent) gridComponent: GridComponent;
@ViewChild('templateRef') templateRef: TemplateRef<any>;
@ViewChildren(CustomDirective) directives: QueryList<CustomDirective>;
```

### Step 3: Module File Analysis
**Task**: Review associated module file for all declared dependencies

#### 3.1 Check Module Declarations
- [ ] Review all components in declarations array
- [ ] Check all directives in declarations array
- [ ] Review all pipes in declarations array

#### 3.2 Check Module Imports
- [ ] Review all imported modules (CommonModule, FormsModule, etc.)
- [ ] Check feature modules (RouterModule, ReactiveFormsModule, etc.)
- [ ] Review third-party modules (DevExtreme, Material, etc.)
- [ ] Check custom shared modules

#### 3.3 Check Module Exports
- [ ] Verify what the module exports to other modules
- [ ] Check if component is exported for use elsewhere

### Step 4: Import Mapping and Migration
**Task**: Map all dependencies to standalone imports

#### 4.1 Common Angular Imports
```typescript
// Template directives and pipes
CommonModule,           // *ngIf, *ngFor, *ngSwitch, | async, | json, etc.
FormsModule,           // ngModel, template-driven forms
ReactiveFormsModule,   // FormControl, FormGroup, [formControl]
RouterModule,          // routerLink, routerOutlet, router directives

// Specific standalone components
NgIf,                  // *ngIf (if not using CommonModule)
NgFor,                 // *ngFor (if not using CommonModule)
NgSwitch,              // *ngSwitch (if not using CommonModule)
AsyncPipe,             // | async (if not using CommonModule)
DatePipe,              // | date (if not using CommonModule)
```

#### 4.2 Custom Components and Directives
```typescript
// Custom components used in template
CustomComponent,
TipGridComponent,
MessageDialogComponent,

// Custom directives
CustomDirective,
TipTooltipDirective,

// Custom pipes
CustomPipe,
FormatPipe,
```

#### 4.3 Third-party Components
```typescript
// DevExtreme components
DxDataGridModule,
DxButtonModule,
DxSelectBoxModule,

// Other third-party
MaterialModule,
PrimeNgModule,
```

### Step 5: Validation and Testing
**Task**: Ensure migration is complete and correct

#### 5.1 Build Validation
- [ ] Run `ng build` to check for compilation errors
- [ ] Verify no "unknown element" errors
- [ ] Check for missing import warnings

#### 5.2 Runtime Validation
- [ ] Test component rendering
- [ ] Verify all template features work (buttons, forms, grids, etc.)
- [ ] Test ViewChild/ViewChildren functionality
- [ ] Validate event handling and data binding

#### 5.3 Dependency Verification
- [ ] Ensure no circular dependencies
- [ ] Verify all imports are used
- [ ] Check for any unused imports
- [ ] Validate import paths are correct

### Step 6: Module Cleanup
**Task**: Clean up module files after component migration

#### 6.1 Remove Component from Module
- [ ] Remove component from declarations array
- [ ] Remove component from exports array (if present)
- [ ] Update imports if module is no longer needed

#### 6.2 Module File Maintenance
- [ ] Remove unused imports after component removal
- [ ] Update module dependencies if needed
- [ ] Consider deprecating module if all components migrated

## Migration Patterns and Examples

### Complete Migration Example

**Before (Module-based)**:
```typescript
// example.module.ts
@NgModule({
  declarations: [ExampleComponent],
  imports: [CommonModule, FormsModule, CustomModule],
  exports: [ExampleComponent]
})

// example.component.ts
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html'
})
export class ExampleComponent {
  @ViewChild(CustomGridComponent) grid: CustomGridComponent;
}
```

**After (Standalone)**:
```typescript
// example.component.ts
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CustomGridComponent,
    CustomDirective,
    CustomPipe
  ]
})
export class ExampleComponent {
  @ViewChild(CustomGridComponent) grid: CustomGridComponent;
}
```

### Common Import Patterns

#### Form Components
```typescript
imports: [
  CommonModule,
  FormsModule,              // ngModel
  ReactiveFormsModule,      // FormControl, FormGroup
  TipFormComponent,
  TipInputComponent
]
```

#### Grid Components
```typescript
imports: [
  CommonModule,
  DxDataGridModule,
  TipGridComponent,
  CustomFilterPipe,
  GridHelperDirective
]
```

#### Dialog Components
```typescript
imports: [
  CommonModule,
  TipDialogComponent,
  TipButtonComponent,
  ConfirmationDirective
]
```

## Verification Checklist

### Pre-Migration Verification
- [ ] Component compiles without errors
- [ ] All template features work correctly
- [ ] ViewChild/ViewChildren function properly
- [ ] Component integrates with parent/child components

### Post-Migration Verification
- [ ] Component still compiles without errors
- [ ] `standalone: true` is set
- [ ] All dependencies listed in imports array
- [ ] No missing template dependencies
- [ ] ViewChild/ViewChildren still function
- [ ] Component removed from module declarations
- [ ] No unused imports in component
- [ ] Build passes without warnings

### Testing Validation
- [ ] Unit tests still pass
- [ ] Integration tests still pass
- [ ] E2E tests still pass
- [ ] Manual testing confirms functionality

## Common Issues and Solutions

### Issue: "Unknown element" errors
**Solution**: Add missing component/directive to imports array

### Issue: "Cannot bind to property" errors
**Solution**: Add FormsModule or ReactiveFormsModule to imports

### Issue: "Pipe not found" errors
**Solution**: Add specific pipe or CommonModule to imports

### Issue: ViewChild undefined
**Solution**: Ensure ViewChild target component is in imports array

### Issue: Circular dependency warnings
**Solution**: Refactor shared dependencies into separate modules

## Module-by-Module Migration Strategy

1. **Start with leaf components** (components with no child components)
2. **Migrate shared components** next (used by multiple modules)
3. **Migrate feature components** (main business logic components)
4. **Clean up modules** after all components migrated
5. **Update lazy loading** to use standalone components

## Final Validation Commands

```bash
# Build check
npm run build

# Lint check
npm run lint

# Test check
npm run test

# Type check
npx tsc --noEmit
```

---

**Note**: This migration must be done systematically to ensure no dependencies are missed. Each component should be thoroughly tested after migration to ensure full functionality is preserved.