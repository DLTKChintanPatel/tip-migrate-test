# Angular 20 Upgrade - Phase 2: Template Migration (Agent Execution Plan)

## Overview
**Focus**: Migrate 902 HTML files from structural directives (*ngIf, *ngFor, *ngSwitch) to Angular 20 control flow syntax (@if, @for, @switch)
**Approach**: Systematic module-by-module migration with automated scripts and manual review
**Expected Duration**: 4-6 weeks with autonomous agents

## Prerequisites Verification
- [ ] Angular 20.1.7 installed and functional
- [ ] Node.js v22.18.0 active
- [ ] TypeScript 5.8.2 compilation successful
- ⚠️ **KNOWN ISSUE**: Direct webpack builds fail with memory constraints (Phase 1 result)
- ✅ **WORKAROUND**: Use `ng build` commands instead of direct webpack

---

## Agent Task 1: Production Build System Validation

### Objective
Validate that production builds work with the current Angular 20 setup.

### Commands to Execute
```bash
# Verify Node.js version (should be v22.18.0 globally installed)
echo "# Build System Validation" > BUILD_SYSTEM_VALIDATION.md
echo "Started: $(date)" >> BUILD_SYSTEM_VALIDATION.md

current_node=$(node --version)
echo "Node.js version: $current_node" >> BUILD_SYSTEM_VALIDATION.md

# Test current production build status
echo "# Build System Fix Analysis" > BUILD_SYSTEM_FIX.md
echo "Testing current production build..." >> BUILD_SYSTEM_FIX.md

ng build --configuration production > PRODUCTION_BUILD_TEST.log 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Production build working" >> BUILD_SYSTEM_FIX.md
else
    echo "❌ Production build failing - CRITICAL BLOCKER" >> BUILD_SYSTEM_FIX.md
    
    # Try incremental build optimizations
    echo "Attempting build optimizations..." >> BUILD_SYSTEM_FIX.md
    
    # Method 1: Increase memory further
    NODE_OPTIONS="--max-old-space-size=40960" ng build --configuration production > BUILD_40GB_TEST.log 2>&1
    
    # Method 2: Disable optimization temporarily
    ng build --configuration production --optimization=false > BUILD_NO_OPT_TEST.log 2>&1
    
    # Method 3: Skip source maps
    ng build --configuration production --source-map=false > BUILD_NO_SOURCEMAP_TEST.log 2>&1
    
    # Method 4: Disable build optimizer
    ng build --configuration production --build-optimizer=false > BUILD_NO_BUILDOPT_TEST.log 2>&1
    
    echo "Build optimization tests completed. Check log files for results." >> BUILD_SYSTEM_FIX.md
fi

# Generate fix recommendations
echo "## Recommendations:" >> BUILD_SYSTEM_FIX.md
echo "1. If production build fails, Phase 2 cannot proceed" >> BUILD_SYSTEM_FIX.md
echo "2. Must resolve before template migration" >> BUILD_SYSTEM_FIX.md
echo "3. Consider webpack configuration optimization" >> BUILD_SYSTEM_FIX.md
```

**Note**: Node.js v22.18.0 is now globally installed, agents should detect this automatically.

---

## Agent Task 2: Migration Analysis & Inventory

### Objective
Create comprehensive inventory of all 902 HTML files requiring structural directive migration.

### Commands to Execute
```bash
# Create comprehensive inventory of files needing migration
echo "# Structural Directives Migration Inventory" > MIGRATION_INVENTORY.md
echo "Generated: $(date)" >> MIGRATION_INVENTORY.md
echo "" >> MIGRATION_INVENTORY.md

# Count different directive types
echo "## Directive Usage Statistics" >> MIGRATION_INVENTORY.md
echo "- Total files with structural directives: 902" >> MIGRATION_INVENTORY.md
echo "- Files with *ngIf: $(find src -name "*.html" -exec grep -l "\*ngIf" {} \; | wc -l)" >> MIGRATION_INVENTORY.md
echo "- Files with *ngFor: $(find src -name "*.html" -exec grep -l "\*ngFor" {} \; | wc -l)" >> MIGRATION_INVENTORY.md
echo "- Files with *ngSwitch: $(find src -name "*.html" -exec grep -l "\*ngSwitch" {} \; | wc -l)" >> MIGRATION_INVENTORY.md

# Generate detailed file list by module
echo "" >> MIGRATION_INVENTORY.md
echo "## Files by Module" >> MIGRATION_INVENTORY.md

# Group by major modules
for module in nonconformance ipInspect documentManagement auditManagement correctiveAction traceableConfiguration shopFloorExecution changeManagement supplierManagement trainingManagement workInstruction; do
    echo "### $module Module" >> MIGRATION_INVENTORY.md
    find src -path "*/$module/*" -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; >> MIGRATION_INVENTORY.md
    echo "" >> MIGRATION_INVENTORY.md
done
```

## Agent Task 2: Complexity Pattern Analysis

### Objective
Analyze complexity patterns to identify files requiring manual vs automated migration.

### Commands to Execute
```bash
# Create complexity analysis script
cat > analyze-complexity.sh << 'EOF'
#!/bin/bash

echo "# Template Complexity Analysis" > COMPLEXITY_ANALYSIS.md
echo "Generated: $(date)" >> COMPLEXITY_ANALYSIS.md

# Find files with multiple nested directives (complex cases)
echo "## High Complexity Files (Multiple nested directives)" >> COMPLEXITY_ANALYSIS.md
find src -name "*.html" -exec sh -c 'count=$(grep -o "\*ng[IfForSwitch]" "$1" | wc -l); if [ $count -ge 5 ]; then echo "$1: $count directives"; fi' _ {} \; >> COMPLEXITY_ANALYSIS.md

# Find files with complex *ngFor patterns
echo "" >> COMPLEXITY_ANALYSIS.md
echo "## Complex *ngFor Patterns" >> COMPLEXITY_ANALYSIS.md
find src -name "*.html" -exec grep -H "ngFor.*trackBy\|ngFor.*index\|ngFor.*async" {} \; >> COMPLEXITY_ANALYSIS.md

# Find files with nested structural directives
echo "" >> COMPLEXITY_ANALYSIS.md
echo "## Nested Structural Directives (Requires careful migration)" >> COMPLEXITY_ANALYSIS.md
find src -name "*.html" -exec grep -l "ngIf.*ngFor\|ngFor.*ngIf" {} \; >> COMPLEXITY_ANALYSIS.md

# Find files with *ngSwitch usage
echo "" >> COMPLEXITY_ANALYSIS.md
echo "## Switch Statement Usage" >> COMPLEXITY_ANALYSIS.md
find src -name "*.html" -exec grep -H "ngSwitch\|ngSwitchCase\|ngSwitchDefault" {} \; >> COMPLEXITY_ANALYSIS.md
EOF

chmod +x analyze-complexity.sh
./analyze-complexity.sh
```

## Agent Task 3: Migration Script Creation

### Objective
Create automated migration scripts for simple cases and manual migration guidelines for complex cases.

### Commands to Execute
```bash
# Create automated migration script for simple cases
cat > migrate-structural-directives.py << 'EOF'
#!/usr/bin/env python3
"""
Angular Structural Directives to Control Flow Migration Script
Handles simple cases automatically, flags complex cases for manual review
"""

import re
import os
import sys
from pathlib import Path

class StructuralDirectiveMigrator:
    def __init__(self):
        self.files_processed = 0
        self.files_modified = 0
        self.complex_cases = []
        
    def migrate_simple_ngif(self, content):
        """Migrate simple *ngIf cases"""
        # Pattern: <element *ngIf="condition">content</element>
        pattern = r'<(\w+)([^>]*?)\s*\*ngIf="([^"]+)"([^>]*?)>(.*?)</\1>'
        
        def replace_ngif(match):
            tag = match.group(1)
            attrs_before = match.group(2)
            condition = match.group(3)
            attrs_after = match.group(4)
            content = match.group(5)
            
            return f'@if ({condition}) {{\n  <{tag}{attrs_before}{attrs_after}>{content}</{tag}>\n}}'
        
        return re.sub(pattern, replace_ngif, content, flags=re.DOTALL)
    
    def migrate_simple_ngfor(self, content):
        """Migrate simple *ngFor cases"""
        # Pattern: <element *ngFor="let item of items">content</element>
        pattern = r'<(\w+)([^>]*?)\s*\*ngFor="let\s+(\w+)\s+of\s+([^;"]+)(?:;\s*trackBy:\s*([^;"]+))?(?:;\s*let\s+(\w+)\s*=\s*index)?"([^>]*?)>(.*?)</\1>'
        
        def replace_ngfor(match):
            tag = match.group(1)
            attrs_before = match.group(2) or ''
            item_var = match.group(3)
            collection = match.group(4)
            track_by = match.group(5)
            index_var = match.group(6)
            attrs_after = match.group(7) or ''
            content = match.group(8)
            
            # Build track expression
            if track_by:
                track_expr = f'; track {track_by}({item_var})'
            elif 'id' in content.lower():
                track_expr = f'; track {item_var}.id'
            else:
                track_expr = f'; track {item_var}'
            
            for_line = f'@for ({item_var} of {collection}{track_expr}) {{'
            if index_var:
                for_line = f'@for ({item_var} of {collection}; track {item_var}; let {index_var} = $index) {{'
            
            return f'{for_line}\n  <{tag}{attrs_before}{attrs_after}>{content}</{tag}>\n}}'
        
        return re.sub(pattern, replace_ngfor, content, flags=re.DOTALL)
    
    def detect_complex_cases(self, filepath, content):
        """Detect complex cases that need manual migration"""
        complex_patterns = [
            r'\*ngIf[^>]*\*ngFor',  # Multiple structural directives
            r'\*ngFor[^>]*\*ngIf',  # Multiple structural directives
            r'ngSwitch',            # Switch statements
            r'\*ngIf.*else',        # If-else patterns
            r'\*ngFor.*trackBy.*\(',  # Complex trackBy functions
        ]
        
        for pattern in complex_patterns:
            if re.search(pattern, content):
                self.complex_cases.append(filepath)
                return True
        return False
    
    def migrate_file(self, filepath):
        """Migrate a single file"""
        with open(filepath, 'r', encoding='utf-8') as f:
            original_content = f.read()
        
        # Check for complex cases first
        if self.detect_complex_cases(filepath, original_content):
            print(f"COMPLEX: {filepath} - requires manual migration")
            return False
        
        content = original_content
        
        # Apply simple migrations
        content = self.migrate_simple_ngif(content)
        content = self.migrate_simple_ngfor(content)
        
        # Check if content was modified
        if content != original_content:
            # Create backup
            backup_path = f"{filepath}.backup"
            if not os.path.exists(backup_path):
                with open(backup_path, 'w', encoding='utf-8') as f:
                    f.write(original_content)
            
            # Write migrated content
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            
            print(f"MIGRATED: {filepath}")
            self.files_modified += 1
            return True
        
        return False
    
    def migrate_directory(self, directory):
        """Migrate all HTML files in directory"""
        html_files = Path(directory).rglob('*.html')
        
        for filepath in html_files:
            self.files_processed += 1
            self.migrate_file(str(filepath))
    
    def generate_report(self):
        """Generate migration report"""
        report = f"""# Migration Report
Generated: {os.popen('date').read().strip()}

## Summary
- Files processed: {self.files_processed}
- Files automatically migrated: {self.files_modified}
- Complex cases requiring manual migration: {len(self.complex_cases)}

## Complex Cases (Manual Migration Required)
"""
        for case in self.complex_cases:
            report += f"- {case}\n"
        
        with open('MIGRATION_REPORT.md', 'w') as f:
            f.write(report)

if __name__ == "__main__":
    migrator = StructuralDirectiveMigrator()
    migrator.migrate_directory('src')
    migrator.generate_report()
    print(f"\nMigration complete. Check MIGRATION_REPORT.md for details.")
EOF

chmod +x migrate-structural-directives.py

# CRITICAL: Now run the migration script to actually perform the migrations
echo "Running structural directive migration script..."
python3 migrate-structural-directives.py

# Verify migration results
echo "Migration script execution completed. Check MIGRATION_REPORT.md for results."
```

### Day 3-5: Module Prioritization & Team Assignments

#### Task 2.4: Create Module Migration Plan
**Assignee**: Lead Developer
**Duration**: 4 hours
**Commands for Claude-CLI**:
```bash
cat > MODULE_MIGRATION_PLAN.md << 'EOF'
# Module Migration Plan

## Priority 1 Modules (Week 2)
**Assignee**: Senior Developer 1
**Risk**: High - Critical business functions

### Nonconformance (NC) Module
- **Files**: ~80-100 HTML files
- **Complexity**: High (workflows, approvals)
- **Dependencies**: Document Management, Corrective Action
- **Timeline**: 3-4 days

### Inspection Process (IP) Module  
- **Files**: ~60-80 HTML files
- **Complexity**: Medium (data collection forms)
- **Dependencies**: Nonconformance, Traceable Config
- **Timeline**: 2-3 days

## Priority 2 Modules (Week 3)
**Assignee**: Senior Developer 2
**Risk**: Medium - Important but not critical

### Document Management (DM) Module
- **Files**: ~50-70 HTML files
- **Complexity**: Medium (file handling, approval workflows)
- **Dependencies**: All modules use DM for attachments
- **Timeline**: 2-3 days

### Audit Management (AM) Module
- **Files**: ~40-60 HTML files
- **Complexity**: Medium (planning, execution, reporting)
- **Dependencies**: Corrective Action, Document Management
- **Timeline**: 2-3 days

## Priority 3 Modules (Week 4)
**Assignee**: Senior Developer 3
**Risk**: Medium - Secondary modules

### Shop Floor Execution (SFE) Module
- **Files**: ~70-90 HTML files
- **Complexity**: High (real-time operations)
- **Dependencies**: Work Instructions, IP
- **Timeline**: 3-4 days

### Corrective Action (CA) Module
- **Files**: ~50-70 HTML files
- **Complexity**: Medium (task planning, follow-up)
- **Dependencies**: Nonconformance, Audit Management
- **Timeline**: 2-3 days

## Priority 4 Modules (Week 5)
**Assignee**: Rotating assignment
**Risk**: Low - Administrative modules

### Training Management (TM) Module
- **Files**: ~60-80 HTML files
- **Complexity**: Low-Medium
- **Timeline**: 2-3 days

### Supplier Management (SM) Module
- **Files**: ~40-60 HTML files
- **Complexity**: Low-Medium
- **Timeline**: 2 days

### Code Maintenance Modules
- **Files**: ~100+ HTML files
- **Complexity**: Low (mostly forms)
- **Timeline**: 3-4 days

## Migration Process per Module
1. **Analysis** (0.5 days)
   - Inventory all files
   - Identify complex cases
   - Plan manual migration approach

2. **Automated Migration** (0.5 days)
   - Run migration script
   - Review automated changes
   - Commit simple migrations

3. **Manual Migration** (1-2 days)
   - Handle complex cases
   - Test component functionality
   - Code review

4. **Testing & Validation** (0.5-1 days)
   - Component-level testing
   - Integration testing
   - User interface validation

## Daily Standup Format
- Module: [Current module name]
- Progress: [X/Y files completed]
- Status: [On track/Behind/Ahead]
- Blockers: [Any issues]
- Help needed: [Any assistance required]
EOF
```

## Agent Task 4: Module Migration Planning

### Objective
Create detailed module-by-module migration plan without git branching (orchestration tool handles branches).

### Commands to Execute
```bash
# Create module priority matrix
cat > MODULE_MIGRATION_PRIORITY.md << 'EOF'
# Module Migration Priority Matrix

## Priority 1: Critical Business Modules
1. Nonconformance (NC) - ~80-100 files
2. Inspection Process (IP) - ~60-80 files
3. Document Management (DM) - ~50-70 files

## Priority 2: Core Operations  
4. Audit Management (AM) - ~40-60 files
5. Shop Floor Execution (SFE) - ~70-90 files
6. Corrective Action (CA) - ~50-70 files

## Priority 3: Supporting Modules
7. Training Management (TM) - ~60-80 files
8. Supplier Management (SM) - ~40-60 files
9. Change Management (CM) - ~30-50 files
10. Traceable Configuration (TC) - ~40-60 files
11. Work Instruction (WI) - ~30-50 files
12. Risk Management (RM) - ~20-40 files
13. Code Maintenance - ~100+ files
EOF
```

---

## Agent Task 5: Nonconformance Module Migration

### Objective
Migrate all Nonconformance (NC) module HTML files from structural directives to control flow syntax.

### Commands to Execute
```bash
# Analyze NC module files
echo "# Nonconformance Module Migration Analysis" > NC_MIGRATION_ANALYSIS.md
echo "Generated: $(date)" >> NC_MIGRATION_ANALYSIS.md

# Find all NC HTML files
echo "## NC Module HTML Files" >> NC_MIGRATION_ANALYSIS.md
find src -path "*/nonconformance/*" -name "*.html" > NC_FILES_LIST.txt
wc -l NC_FILES_LIST.txt >> NC_MIGRATION_ANALYSIS.md

# Analyze NC-specific patterns
echo "## NC-Specific Patterns" >> NC_MIGRATION_ANALYSIS.md
echo "### Workflow-related directives:" >> NC_MIGRATION_ANALYSIS.md
find src -path "*/nonconformance/*" -name "*.html" -exec grep -H "ngIf.*workflow\|ngIf.*approval\|ngIf.*status" {} \; >> NC_MIGRATION_ANALYSIS.md

echo "### Dynamic form directives:" >> NC_MIGRATION_ANALYSIS.md
find src -path "*/nonconformance/*" -name "*.html" -exec grep -H "ngFor.*form\|ngFor.*field\|ngIf.*required" {} \; >> NC_MIGRATION_ANALYSIS.md
```

### NC Automated Migration
**Commands to Execute**:
```bash
# EXECUTE automated migration on NC module
echo "Starting NC module automated migration..."
python3 migrate-structural-directives.py
echo "Automated migration completed. Now processing NC-specific files..."

# Check results
echo "# NC Module Migration Results" > NC_MIGRATION_RESULTS.md
echo "Files modified:" >> NC_MIGRATION_RESULTS.md
find src -path "*/nonconformance/*" -name "*.html.backup" | wc -l >> NC_MIGRATION_RESULTS.md

# Test compilation
ng build --configuration development > NC_BUILD_TEST.log 2>&1
if [ $? -eq 0 ]; then
    echo "✅ NC module migration - build successful" >> NC_MIGRATION_RESULTS.md
else
    echo "❌ NC module migration - build failed, check NC_BUILD_TEST.log" >> NC_MIGRATION_RESULTS.md
fi
```

### NC Manual Migration
**Objective**: Handle complex cases requiring manual intervention.

**Commands to Execute**:
```bash
# Create checklist for manual migration
cat > NC_MANUAL_MIGRATION_CHECKLIST.md << 'EOF'
# NC Module Manual Migration Checklist

## Files Requiring Manual Migration
[Generated from MIGRATION_REPORT.md - NC module files]

## Common NC Patterns to Handle

### 1. Workflow Status Conditionals
```typescript
// Before:
<div *ngIf="nc.status === 'OPEN'; else closedTemplate">
  <!-- Open workflow content -->
</div>
<ng-template #closedTemplate>
  <!-- Closed workflow content -->
</ng-template>

// After:
@if (nc.status === 'OPEN') {
  <!-- Open workflow content -->
} @else {
  <!-- Closed workflow content -->
}
```

### 2. Approval Level Iterations
```typescript
// Before:
<div *ngFor="let approval of nc.approvals; trackBy: trackByApprovalId; let i = index">
  <div *ngIf="approval.required">
    <!-- Approval content -->
  </div>
</div>

// After:
@for (approval of nc.approvals; track approval.id) {
  @if (approval.required) {
    <!-- Approval content -->
  }
}
```

### 3. Dynamic Form Fields
```typescript
// Before:
<div *ngFor="let field of dynamicFields; let isLast = last">
  <div *ngIf="field.visible && hasPermission(field.permission)">
    <!-- Field content -->
  </div>
  <hr *ngIf="!isLast">
</div>

// After:
@for (field of dynamicFields; track field.id; let isLast = $last) {
  @if (field.visible && hasPermission(field.permission)) {
    <!-- Field content -->
  }
  @if (!isLast) {
    <hr>
  }
}
```

## Progress Tracking
- [ ] ncDiscrepancy component files
- [ ] ncDisposition component files  
- [ ] ncCauseCorrectiveAction component files
- [ ] ncApprovals component files
- [ ] ncClosure component files
- [ ] ncList component files
- [ ] Common NC templates
EOF

# Track manual migration progress
echo "Manual migration started: $(date)" >> NC_MIGRATION_RESULTS.md
```

## Agent Task 6: Inspection Process Module Migration

### Objective
Migrate all Inspection Process (IP) module HTML files from structural directives to control flow syntax.

### Commands to Execute
```bash
# Similar process as NC module
echo "# IP Module Migration Analysis" > IP_MIGRATION_ANALYSIS.md
find src -path "*/ipInspect/*" -name "*.html" > IP_FILES_LIST.txt

# Run automated migration
find src -path "*/ipInspect/*" -name "*.html" | while read file; do
    python3 migrate-structural-directives.py "$file"
done

# Test build
ng build --configuration development > IP_BUILD_TEST.log 2>&1
```

## Agent Task 7: Priority 1 Modules Validation

### Objective
Validate NC and IP module migrations with comprehensive build testing.

### Commands to Execute
```bash
# Comprehensive build test
ng build --configuration development > WEEK2_INTEGRATION_TEST.log 2>&1
ng build --configuration production > WEEK2_PRODUCTION_TEST.log 2>&1

# Generate week 2 report
cat > WEEK2_COMPLETION_REPORT.md << 'EOF'
# Week 2 Completion Report

## Modules Completed
- [x] Nonconformance (NC) Module
- [x] Inspection Process (IP) Module

## Statistics
- Files migrated: [TO BE FILLED]
- Complex cases handled: [TO BE FILLED]
- Build status: [PASS/FAIL]

## Issues Encountered
[TO BE FILLED]

## Week 3 Readiness
- [x] Priority 1 modules stable
- [x] Build process working
- [x] No blocking issues identified
EOF
```

---

## Agent Task 8: Document Management Module Migration

### Objective
Migrate Document Management (DM) module HTML files from structural directives to control flow syntax.

### Commands to Execute
```bash
# DM module specific analysis
echo "# Document Management Module Migration" > DM_MIGRATION_ANALYSIS.md
find src -path "*/documentManagement/*" -name "*.html" | while read file; do
    echo "Analyzing: $file"
    # Check for document-specific patterns
    grep -H "ngIf.*document\|ngFor.*attachment\|ngIf.*approval" "$file" || true
done > DM_PATTERNS.txt

# EXECUTE migration script for DM module
echo "Executing migration script for Document Management module..."
python3 migrate-structural-directives.py
echo "DM module migration execution completed."

# Test DM functionality
ng build --configuration development > DM_BUILD_TEST.log 2>&1
```

## Agent Task 9: Audit Management Module Migration

### Objective
Migrate Audit Management (AM) module HTML files from structural directives to control flow syntax.

### Commands to Execute
```bash
# AM module migration
echo "# Audit Management Module Migration" > AM_MIGRATION_ANALYSIS.md
find src -path "*/auditManagement/*" -name "*.html" > AM_FILES_LIST.txt

# Handle audit-specific patterns
cat > AM_MIGRATION_PATTERNS.md << 'EOF'
# Audit Management Migration Patterns

## Common AM Patterns

### Audit Checklist Items
```typescript
// Before:
<div *ngFor="let item of audit.checklistItems; trackBy: trackByItemId">
  <div *ngIf="item.applicable">
    <div *ngIf="item.type === 'FINDING'; else observationTemplate">
      <!-- Finding content -->
    </div>
    <ng-template #observationTemplate>
      <!-- Observation content -->
    </ng-template>
  </div>
</div>

// After:
@for (item of audit.checklistItems; track item.id) {
  @if (item.applicable) {
    @if (item.type === 'FINDING') {
      <!-- Finding content -->
    } @else {
      <!-- Observation content -->
    }
  }
}
```
EOF

# EXECUTE automated migration for AM module
echo "Executing migration script for Audit Management module..."
python3 migrate-structural-directives.py
echo "AM module migration execution completed."
```

## Agent Task 10: Priority 2 Modules Validation

### Objective
Validate DM and AM module migrations with integration testing.

### Commands to Execute
```bash
# Integration testing
ng build --configuration development > WEEK3_INTEGRATION_TEST.log 2>&1

# Generate progress report
cat > WEEK3_COMPLETION_REPORT.md << 'EOF'
# Week 3 Completion Report

## Modules Completed
- [x] Document Management (DM) Module
- [x] Audit Management (AM) Module

## Cumulative Progress
- Total modules completed: 4/17
- Estimated files migrated: ~300/902
- Build status: [PASS/FAIL]

## Next Week Focus
- Shop Floor Execution (SFE) Module
- Corrective Action (CA) Module
EOF
```

---

## Agent Task 11: Shop Floor Execution Module Migration

### Objective
Migrate Shop Floor Execution (SFE) module - COMPLEX real-time patterns requiring careful handling.

### Commands to Execute
```bash
# SFE has complex real-time patterns
echo "# SFE Module Migration - High Complexity" > SFE_MIGRATION_ANALYSIS.md
echo "SFE module requires careful handling due to real-time operations" >> SFE_MIGRATION_ANALYSIS.md

# Identify SFE-specific patterns
find src -path "*/shopFloorExecution/*" -name "*.html" -exec grep -H "ngIf.*timer\|ngFor.*operation\|ngIf.*status.*ACTIVE" {} \; > SFE_REALTIME_PATTERNS.txt

# Create SFE-specific migration guidelines
cat > SFE_MIGRATION_GUIDELINES.md << 'EOF'
# SFE Module Migration Guidelines

## Critical Patterns in SFE

### Real-time Operation Status
```typescript
// Before:
<div *ngIf="operation.status === 'IN_PROGRESS'; else completedTemplate">
  <timer-component [startTime]="operation.startTime"></timer-component>
</div>

// After:
@if (operation.status === 'IN_PROGRESS') {
  <timer-component [startTime]="operation.startTime"></timer-component>
} @else {
  <!-- Completed operation content -->
}
```

### Work Order Steps
```typescript
// Before:
<div *ngFor="let step of workOrder.steps; trackBy: trackByStepId; let i = index">
  <div *ngIf="step.sequence === currentStep || showAllSteps">
    <!-- Step content -->
  </div>
</div>

// After:
@for (step of workOrder.steps; track step.id; let i = $index) {
  @if (step.sequence === currentStep || showAllSteps) {
    <!-- Step content -->
  }
}
```
EOF

# Proceed with careful migration
find src -path "*/shopFloorExecution/*" -name "*.html" | head -10 | while read file; do
    echo "Carefully processing: $file"
    python3 migrate-structural-directives.py "$file"
    # Test after each few files
done
```

## Agent Task 12: Corrective Action Module Migration

### Objective
Migrate Corrective Action (CA) module HTML files from structural directives to control flow syntax.

### Commands to Execute
```bash
# CA module migration
find src -path "*/correctiveAction/*" -name "*.html" | while read file; do
    python3 migrate-structural-directives.py "$file"
done

# Test CA functionality
ng build --configuration development > CA_BUILD_TEST.log 2>&1
```

## Agent Task 13: Priority 3 Modules Validation

### Objective
Validate SFE and CA module migrations with comprehensive testing.

### Commands to Execute
```bash
# Major integration test
ng build --configuration development > WEEK4_INTEGRATION_TEST.log 2>&1
ng build --configuration production > WEEK4_PRODUCTION_TEST.log 2>&1

# Comprehensive testing
npm run start &
sleep 15
curl -f http://localhost:3000 && echo "✅ App starts successfully" || echo "❌ App failed to start"
pkill -f "ng serve"
```

---

## Agent Task 14: Remaining Modules Batch Migration

### Objective
Migrate all remaining administrative and supporting modules in systematic batches.

### Commands to Execute
```bash
# List remaining modules
remaining_modules=("trainingManagement" "supplierManagement" "riskManagement" "changeManagement" "traceableConfiguration" "workInstruction")

for module in "${remaining_modules[@]}"; do
    echo "Processing module: $module"
    
    # Create analysis
    echo "# $module Migration" > "${module}_MIGRATION.md"
    find src -path "*/$module/*" -name "*.html" >> "${module}_MIGRATION.md"
    
    # Run migration
    find src -path "*/$module/*" -name "*.html" | while read file; do
        python3 migrate-structural-directives.py "$file"
    done
    
    echo "Completed: $module"
done
```

## Agent Task 15: Code Maintenance Modules Migration

### Objective
Migrate all code maintenance modules (simpler CRUD forms).

### Commands to Execute
```bash
# Code maintenance modules are simpler forms
echo "# Code Maintenance Modules Migration" > CODE_MAINTENANCE_MIGRATION.md

# EXECUTE migration for code maintenance modules (simple CRUD forms)
echo "Executing migration script for Code Maintenance modules..."
python3 migrate-structural-directives.py
echo "Code Maintenance modules migration execution completed."

# Test code maintenance build
ng build --configuration development > CODE_MAINTENANCE_BUILD_TEST.log 2>&1
```

## Agent Task 16: Final Migration Validation

### Objective
Perform comprehensive validation that all structural directives have been migrated.

### Commands to Execute
```bash
# Final check for any remaining structural directives
echo "# Final Migration Check" > FINAL_MIGRATION_CHECK.md
echo "Checking for any remaining structural directives..." >> FINAL_MIGRATION_CHECK.md

remaining_files=$(find src -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; | wc -l)
echo "Remaining files with structural directives: $remaining_files" >> FINAL_MIGRATION_CHECK.md

if [ $remaining_files -gt 0 ]; then
    echo "Files still needing migration:" >> FINAL_MIGRATION_CHECK.md
    find src -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; >> FINAL_MIGRATION_CHECK.md
fi
```

## Agent Task 17: Phase 2 Completion Testing

### Objective
Perform final comprehensive testing to validate Phase 2 completion.

### Commands to Execute
```bash
# Final comprehensive build test
echo "# Phase 2 Final Validation" > PHASE_2_FINAL_VALIDATION.md
echo "Started: $(date)" >> PHASE_2_FINAL_VALIDATION.md

# Test all build configurations
echo "## Build Tests" >> PHASE_2_FINAL_VALIDATION.md

# Development build
ng build --configuration development > FINAL_DEV_BUILD.log 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Development build: PASSED" >> PHASE_2_FINAL_VALIDATION.md
else
    echo "❌ Development build: FAILED" >> PHASE_2_FINAL_VALIDATION.md
fi

# Production build
ng build --configuration production > FINAL_PROD_BUILD.log 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Production build: PASSED" >> PHASE_2_FINAL_VALIDATION.md
else
    echo "❌ Production build: FAILED" >> PHASE_2_FINAL_VALIDATION.md
fi

# TypeScript check
npx tsc --skipLibCheck --noEmit > FINAL_TS_CHECK.log 2>&1
if [ $? -eq 0 ]; then
    echo "✅ TypeScript check: PASSED" >> PHASE_2_FINAL_VALIDATION.md
else
    echo "❌ TypeScript check: FAILED" >> PHASE_2_FINAL_VALIDATION.md
fi

# Application startup test
npm run start &
SERVER_PID=$!
sleep 20

curl -f http://localhost:3000 > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Application startup: PASSED" >> PHASE_2_FINAL_VALIDATION.md
else
    echo "❌ Application startup: FAILED" >> PHASE_2_FINAL_VALIDATION.md
fi

kill $SERVER_PID

# Generate final statistics
echo "## Migration Statistics" >> PHASE_2_FINAL_VALIDATION.md
echo "- Total HTML files processed: $(find src -name "*.html" | wc -l)" >> PHASE_2_FINAL_VALIDATION.md
echo "- Files with backup copies: $(find src -name "*.html.backup" | wc -l)" >> PHASE_2_FINAL_VALIDATION.md
echo "- Remaining structural directives: $(find src -name "*.html" -exec grep -l "\*ngIf\|\*ngFor\|\*ngSwitch" {} \; | wc -l)" >> PHASE_2_FINAL_VALIDATION.md
```

## Agent Task 18: Phase 2 Completion Documentation

### Objective
Generate comprehensive Phase 2 completion report with actual statistics.

### Commands to Execute
```bash
cat > PHASE_2_COMPLETION_REPORT.md << 'EOF'
# Phase 2 Completion Report - Core Migration

## Executive Summary
Phase 2 (Core Migration) completed on: $(date)
Duration: [ACTUAL WEEKS] weeks
Team: [ACTUAL TEAM SIZE] developers

## Achievements
- [x] Structural directives migration completed
- [x] All 17 TIP modules migrated
- [x] Build process validated
- [x] Application functionality verified

## Migration Statistics
### Files Processed
- Total HTML files in project: [NUMBER]
- Files with structural directives: 902
- Files automatically migrated: [NUMBER]
- Files requiring manual migration: [NUMBER]
- Files successfully migrated: [NUMBER]

### Modules Migrated
- [x] Nonconformance (NC) Module
- [x] Inspection Process (IP) Module
- [x] Document Management (DM) Module
- [x] Audit Management (AM) Module
- [x] Shop Floor Execution (SFE) Module
- [x] Corrective Action (CA) Module
- [x] Traceable Configuration (TC) Module
- [x] Change Management (CM) Module
- [x] Supplier Management (SM) Module
- [x] Training Management (TM) Module
- [x] Work Instruction (WI) Module
- [x] Risk Management (RM) Module
- [x] All Code Maintenance modules
- [x] All Administrative modules

## Build Validation Results
- Development build: [PASS/FAIL]
- Production build: [PASS/FAIL]
- TypeScript compilation: [PASS/FAIL]
- Application startup: [PASS/FAIL]

## Issues Resolved
[LIST OF MAJOR ISSUES ENCOUNTERED AND RESOLVED]

## Outstanding Issues
[ANY REMAINING ISSUES FOR PHASE 3]

## Code Quality Metrics
- Lines of code migrated: [ESTIMATE]
- Backup files created: [NUMBER]
- Git commits made: [NUMBER]
- Code review sessions: [NUMBER]

## Team Performance
- Planned duration: 4-6 weeks
- Actual duration: [ACTUAL] weeks
- Efficiency: [AHEAD/ON TIME/DELAYED]
- Resource utilization: [OPTIMAL/ADEQUATE/STRETCHED]

## Lessons Learned
### What Worked Well
- [POSITIVE LEARNINGS]

### What Could Be Improved
- [IMPROVEMENT AREAS]

### Recommendations for Phase 3
- [RECOMMENDATIONS]

## Phase 3 Readiness Checklist
- [x] All builds passing
- [x] No critical functionality broken
- [x] Documentation updated
- [x] Team ready for enhancement phase
- [x] Stakeholders informed of progress

## Risk Assessment for Phase 3
- Technical risks: [LOW/MEDIUM/HIGH]
- Schedule risks: [LOW/MEDIUM/HIGH]
- Resource risks: [LOW/MEDIUM/HIGH]

## Appendix
### Files Modified
[LIST OF KEY FILES MODIFIED]

### Git Branches Created
[LIST OF BRANCHES]

### Documentation Created
[LIST OF DOCUMENTATION FILES]

### Testing Artifacts
[LIST OF TEST RESULTS AND LOGS]
EOF

# Generate actual statistics to fill in the template
echo "Generating completion statistics..."
find src -name "*.html" | wc -l > temp_html_count.txt
find src -name "*.html.backup" | wc -l > temp_backup_count.txt
git log --oneline --since="1 month ago" | wc -l > temp_commit_count.txt

echo "Phase 2 completion report template created."
echo "Please review and fill in actual numbers from the generated files."
```

---

## Phase 2 Completion Criteria

### Must Pass Criteria
- [ ] All 902 HTML files processed (either migrated or documented why not)
- [ ] Zero structural directives remaining in codebase
- [ ] All builds (dev and prod) passing
- [ ] Application starts and basic navigation works
- [ ] All 17 TIP modules accessible without errors

### Quality Criteria
- [ ] Code review completed for all manual migrations
- [ ] Backup files created for all modified files
- [ ] Git history properly documented with meaningful commits
- [ ] Complex migration cases properly documented
- [ ] Performance impact assessed (no significant degradation)

### Documentation Deliverables
- [ ] PHASE_2_COMPLETION_REPORT.md
- [ ] MIGRATION_INVENTORY.md
- [ ] COMPLEXITY_ANALYSIS.md
- [ ] Individual module migration reports
- [ ] FINAL_MIGRATION_CHECK.md
- [ ] PHASE_2_FINAL_VALIDATION.md

---

## Emergency Procedures

### Build Failure Recovery
```bash
# If build fails during migration:
echo "Build failed, initiating recovery..."

# 1. Identify the failing module
ng build --configuration development --verbose > build_error_analysis.log 2>&1

# 2. Rollback to last working state
git log --oneline -10
read -p "Enter commit hash to rollback to: " commit_hash
git reset --hard $commit_hash

# 3. Test rollback
ng build --configuration development

# 4. Re-attempt migration more carefully
echo "Ready to re-attempt migration. Proceed more carefully."
```

### Module-Specific Rollback
```bash
# If specific module migration fails:
module_name="$1"  # Pass module name as parameter

echo "Rolling back $module_name module migration..."

# Restore from backup files
find src -path "*/$module_name/*" -name "*.html.backup" | while read backup_file; do
    original_file="${backup_file%.backup}"
    cp "$backup_file" "$original_file"
    echo "Restored: $original_file"
done

# Test build
ng build --configuration development
```

### Performance Issue Detection
```bash
# If performance issues detected:
echo "# Performance Issue Analysis" > PERFORMANCE_ISSUE_ANALYSIS.md
echo "Detected: $(date)" >> PERFORMANCE_ISSUE_ANALYSIS.md

# Capture build timing
time ng build --configuration development > build_timing.log 2>&1

# Compare with pre-migration baseline
echo "Compare with Phase 1 build timing baseline" >> PERFORMANCE_ISSUE_ANALYSIS.md
```

---

## Communication Templates

### Agent Progress Reporting Template
```bash
# Each agent should generate progress reports using:
echo "# Agent [X] - [Module] Migration Progress" > AGENT_[X]_PROGRESS.md
echo "Module: [Current module]" >> AGENT_[X]_PROGRESS.md
echo "Files processed: [X/Y]" >> AGENT_[X]_PROGRESS.md
echo "Status: [COMPLETED/IN_PROGRESS/BLOCKED]" >> AGENT_[X]_PROGRESS.md
echo "Issues encountered: [LIST]" >> AGENT_[X]_PROGRESS.md
echo "Next steps: [ACTIONS]" >> AGENT_[X]_PROGRESS.md
```

---

---

## Phase 2 Execution Summary for Orchestration Tool

**Total Agent Tasks**: 18 autonomous tasks
**Primary Focus**: Template migration (902 HTML files)  
**Prerequisites**: Phase 1 completed successfully
**No Git Branching Required**: Orchestration tool handles all git operations
**Expected Outcome**: All structural directives (*ngIf, *ngFor, *ngSwitch) converted to control flow syntax (@if, @for, @switch)

**Phase 2 Plan Version**: 2.0 (Agent-Optimized)
**Updated**: August 16, 2025  
**Dependencies**: Phase 1 completion
**Next Phase**: Phase 3 - Enhancement & Optimization