# Manual Migration Guide - Complex Cases

Generated: $(date)

## Overview
This guide provides detailed instructions for manually migrating complex Angular structural directive patterns that cannot be handled by the automated migration script.

## Complex Pattern Categories

### 1. *ngIf with else Templates

#### Pattern Recognition
```html
<!-- BEFORE: Angular 17 -->
<div *ngIf="condition; else elseTemplate">
  Content when condition is true
</div>
<ng-template #elseTemplate>
  Content when condition is false
</ng-template>
```

#### Migration Solution
```html
<!-- AFTER: Angular 20 -->
@if (condition) {
  <div>
    Content when condition is true
  </div>
} @else {
  <div>
    Content when condition is false
  </div>
}
```

#### Common Locations in TIP
- Workflow status conditionals in NC module
- Approval state displays in CA module
- Document status indicators in DM module

---

### 2. Nested Structural Directives

#### Pattern Recognition
```html
<!-- BEFORE: Complex nested pattern -->
<ng-container *ngIf="hasData">
  <div *ngFor="let item of items; trackBy: trackByFn; let i = index">
    <span *ngIf="item.visible">{{item.name}}</span>
  </div>
</ng-container>
```

#### Migration Solution
```html
<!-- AFTER: Angular 20 control flow -->
@if (hasData) {
  @for (item of items; track trackByFn(item); let i = $index) {
    @if (item.visible) {
      <div>
        <span>{{item.name}}</span>
      </div>
    }
  }
}
```

#### TIP-Specific Examples

##### Nonconformance Module - Dynamic Form Fields
```html
<!-- BEFORE -->
<div *ngIf="nc.status === 'OPEN'">
  <div *ngFor="let field of dynamicFields; trackBy: trackByFieldId; let isLast = last">
    <div *ngIf="field.visible && hasPermission(field.permission)">
      <!-- Field content -->
    </div>
    <hr *ngIf="!isLast">
  </div>
</div>

<!-- AFTER -->
@if (nc.status === 'OPEN') {
  @for (field of dynamicFields; track field.id; let isLast = $last) {
    @if (field.visible && hasPermission(field.permission)) {
      <div>
        <!-- Field content -->
      </div>
    }
    @if (!isLast) {
      <hr>
    }
  }
}
```

---

### 3. Complex trackBy Functions

#### Pattern Recognition
```html
<!-- BEFORE: Complex trackBy with method calls -->
<option *ngFor="let obj of getDownloadOptions(); trackBy: trackTabBy" [value]="obj.value">
  {{obj.text}}
</option>
```

#### Migration Solution
```html
<!-- AFTER: Proper track expression -->
@for (obj of getDownloadOptions(); track trackTabBy($index, obj)) {
  <option [value]="obj.value">{{obj.text}}</option>
}
```

#### TIP-Specific trackBy Patterns

##### Common trackBy Functions in TIP
```typescript
// In component TypeScript files
trackByFieldId(index: number, field: any): any {
  return field ? field.id : index;
}

trackTabBy(index: number, obj: any): any {
  return obj ? obj.value : index;
}

trackByApprovalId(index: number, approval: any): any {
  return approval ? approval.id : index;
}
```

##### Migration Examples
```html
<!-- Reports dropdown options -->
<!-- BEFORE -->
<option *ngFor="let obj of getNcStatus(); trackBy: trackTabBy" [value]="obj.value">
  {{obj.text}}
</option>

<!-- AFTER -->
@for (obj of getNcStatus(); track obj.value) {
  <option [value]="obj.value">{{obj.text}}</option>
}
```

---

### 4. Multiple Structural Directives on Same Element

#### Pattern Recognition
```html
<!-- BEFORE: Invalid - multiple structural directives -->
<div *ngIf="showApprovals" *ngFor="let approval of approvals">
  {{approval.name}}
</div>
```

#### Migration Solution
```html
<!-- AFTER: Properly nested control flow -->
@if (showApprovals) {
  @for (approval of approvals; track approval.id) {
    <div>{{approval.name}}</div>
  }
}
```

---

### 5. Angular Switch Statements

#### Pattern Recognition
```html
<!-- BEFORE: ngSwitch pattern -->
<div [ngSwitch]="status">
  <div *ngSwitchCase="'OPEN'">Open Status Content</div>
  <div *ngSwitchCase="'CLOSED'">Closed Status Content</div>
  <div *ngSwitchDefault>Default Content</div>
</div>
```

#### Migration Solution
```html
<!-- AFTER: Angular 20 switch -->
@switch (status) {
  @case ('OPEN') {
    <div>Open Status Content</div>
  }
  @case ('CLOSED') {
    <div>Closed Status Content</div>
  }
  @default {
    <div>Default Content</div>
  }
}
```

---

## Module-Specific Migration Patterns

### Nonconformance Module Patterns

#### Workflow Status Conditionals
```html
<!-- BEFORE -->
<div *ngIf="nc.status === 'OPEN'; else closedTemplate">
  <div class="workflow-section">
    <div *ngFor="let step of workflowSteps; trackBy: trackByStepId">
      <div *ngIf="step.required">{{step.name}}</div>
    </div>
  </div>
</div>
<ng-template #closedTemplate>
  <div class="closed-section">NC is closed</div>
</ng-template>

<!-- AFTER -->
@if (nc.status === 'OPEN') {
  <div class="workflow-section">
    @for (step of workflowSteps; track step.id) {
      @if (step.required) {
        <div>{{step.name}}</div>
      }
    }
  </div>
} @else {
  <div class="closed-section">NC is closed</div>
}
```

#### Approval Level Iterations
```html
<!-- BEFORE -->
<div *ngFor="let approval of nc.approvals; trackBy: trackByApprovalId; let i = index">
  <div *ngIf="approval.required && approval.level <= currentApprovalLevel">
    <span>{{approval.approverName}}</span>
    <span *ngIf="approval.status === 'PENDING'" class="pending">Pending</span>
  </div>
</div>

<!-- AFTER -->
@for (approval of nc.approvals; track approval.id; let i = $index) {
  @if (approval.required && approval.level <= currentApprovalLevel) {
    <div>
      <span>{{approval.approverName}}</span>
      @if (approval.status === 'PENDING') {
        <span class="pending">Pending</span>
      }
    </div>
  }
}
```

### Shop Floor Execution Module Patterns

#### Real-time Operation Status
```html
<!-- BEFORE -->
<div *ngIf="operation.status === 'IN_PROGRESS'; else completedTemplate">
  <timer-component [startTime]="operation.startTime"></timer-component>
  <div *ngFor="let step of operation.steps; trackBy: trackByStepId; let i = index">
    <div *ngIf="step.sequence === currentStep || showAllSteps">
      <span [class.active]="step.sequence === currentStep">{{step.description}}</span>
    </div>
  </div>
</div>
<ng-template #completedTemplate>
  <div class="completed">Operation completed at {{operation.endTime | date}}</div>
</ng-template>

<!-- AFTER -->
@if (operation.status === 'IN_PROGRESS') {
  <div>
    <timer-component [startTime]="operation.startTime"></timer-component>
    @for (step of operation.steps; track step.id; let i = $index) {
      @if (step.sequence === currentStep || showAllSteps) {
        <div>
          <span [class.active]="step.sequence === currentStep">{{step.description}}</span>
        </div>
      }
    }
  </div>
} @else {
  <div class="completed">Operation completed at {{operation.endTime | date}}</div>
}
```

### Document Management Module Patterns

#### File Type Conditional Display
```html
<!-- BEFORE -->
<div *ngFor="let document of documents; trackBy: trackByDocumentId">
  <div *ngIf="document.type === 'PDF'; else imageTemplate">
    <pdf-viewer [src]="document.url"></pdf-viewer>
  </div>
  <ng-template #imageTemplate>
    <div *ngIf="document.type === 'IMAGE'">
      <img [src]="document.url" [alt]="document.name">
    </div>
  </ng-template>
</div>

<!-- AFTER -->
@for (document of documents; track document.id) {
  @if (document.type === 'PDF') {
    <div>
      <pdf-viewer [src]="document.url"></pdf-viewer>
    </div>
  } @else if (document.type === 'IMAGE') {
    <div>
      <img [src]="document.url" [alt]="document.name">
    </div>
  }
}
```

---

## Migration Checklist per File

### Before Migration
- [ ] **Backup the file**: Create `.backup` copy
- [ ] **Identify patterns**: List all structural directives used
- [ ] **Check dependencies**: Note any component/service dependencies
- [ ] **Review template references**: Note any `#templateRef` usage

### During Migration
- [ ] **Replace *ngIf patterns**: Convert to @if/@else
- [ ] **Replace *ngFor patterns**: Convert to @for with proper track
- [ ] **Handle nested directives**: Ensure proper nesting structure
- [ ] **Update trackBy functions**: Convert to track expressions
- [ ] **Test compilation**: Check for TypeScript errors

### After Migration
- [ ] **Test functionality**: Verify UI behavior unchanged
- [ ] **Check console**: Ensure no runtime errors
- [ ] **Validate styling**: Confirm CSS classes still apply
- [ ] **Test data binding**: Verify property binding works
- [ ] **Run component tests**: Execute unit tests if available

---

## Common Pitfalls and Solutions

### Pitfall 1: Incorrect Track Expressions
```html
<!-- WRONG -->
@for (item of items; track trackByFn) {
  <!-- content -->
}

<!-- CORRECT -->
@for (item of items; track trackByFn($index, item)) {
  <!-- content -->
}
```

### Pitfall 2: Missing Block Delimiters
```html
<!-- WRONG -->
@if (condition)
  <div>Content</div>

<!-- CORRECT -->
@if (condition) {
  <div>Content</div>
}
```

### Pitfall 3: Incorrect Variable Names
```html
<!-- WRONG - Angular 17 variable names -->
@for (item of items; track item.id; let i = index) {
  <span>{{i}}</span>
}

<!-- CORRECT - Angular 20 variable names -->
@for (item of items; track item.id; let i = $index) {
  <span>{{i}}</span>
}
```

### Pitfall 4: Missing Else Block Conversion
```html
<!-- INCOMPLETE -->
@if (condition) {
  <div>True content</div>
}
<!-- Missing else conversion from ng-template -->

<!-- COMPLETE -->
@if (condition) {
  <div>True content</div>
} @else {
  <div>False content</div>
}
```

---

## Validation and Testing

### Manual Testing Checklist
1. **Visual Verification**
   - [ ] UI renders correctly
   - [ ] All conditional content displays as expected
   - [ ] Dynamic lists populate properly

2. **Interaction Testing**
   - [ ] Click events work on conditional elements
   - [ ] Form interactions in loops function correctly
   - [ ] Data updates reflect in the UI

3. **Performance Verification**
   - [ ] No performance degradation
   - [ ] Proper change detection behavior
   - [ ] Memory usage remains stable

### Automated Testing
```bash
# Run component tests
ng test --include="**/[component-name]/**/*.spec.ts"

# Build verification
ng build --configuration production

# Lint check
npx eslint [file-path] --ext .ts,.html
```

---

## Getting Help

### When to Ask for Help
- Multiple failed migration attempts
- Complex business logic intertwined with templates
- Performance issues after migration
- Unclear template reference patterns

### Documentation References
- Angular Control Flow Guide: https://angular.dev/guide/templates/control-flow
- Migration guide: https://angular.dev/reference/migrations/control-flow
- TIP-specific patterns: See module-specific documentation

### Team Communication
```
Subject: Manual Migration Help - [Module] [Component]

Description: Brief description of the complex pattern
Current Issue: What's not working after migration
Files Affected: List of template files
Priority: [High/Medium/Low] based on business impact
```

---

**Guide Version**: 1.0  
**Created**: $(date)  
**Dependencies**: COMPLEXITY_ANALYSIS.md, migrate-structural-directives.py  
**Next Steps**: Apply to specific module migrations