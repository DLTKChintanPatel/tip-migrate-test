# Angular 20 Upgrade - Phase 1: Prerequisites (Detailed Implementation Plan)

## Overview
**Duration**: 2-3 weeks
**Team**: 1-2 developers
**Priority**: High
**Risk**: Low

## Prerequisites Checklist
- [ ] Development environment backed up
- [ ] Git branch created for Angular 20 upgrade
- [ ] Team has access to all necessary tools and accounts
- [ ] Stakeholders informed of Phase 1 timeline

---

## Week 1: Environment Setup & Dependencies Analysis

### Day 1: Environment Preparation

#### Task 1.1: Create Migration Branch
**Assignee**: Lead Developer
**Duration**: 30 minutes
**Commands for Claude-CLI**:
```bash
cd /Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client
git checkout -b angular-20-upgrade
git push -u origin angular-20-upgrade
```

#### Task 1.2: Backup Current State
**Assignee**: Lead Developer
**Duration**: 1 hour
**Commands for Claude-CLI**:
```bash
# Create a backup branch
git checkout -b angular-18-backup
git push -u origin angular-18-backup
git checkout angular-20-upgrade

# Document current versions
echo "# Current State Before Angular 20 Upgrade" > UPGRADE_STATE.md
echo "Date: $(date)" >> UPGRADE_STATE.md
echo "Angular Version: $(ng version | grep 'Angular CLI')" >> UPGRADE_STATE.md
echo "Node Version: $(node --version)" >> UPGRADE_STATE.md
echo "NPM Version: $(npm --version)" >> UPGRADE_STATE.md
```

#### Task 1.3: Run Initial Health Check
**Assignee**: Lead Developer
**Duration**: 30 minutes
**Commands for Claude-CLI**:
```bash
# Ensure current build works
npm run build
npm run start &
sleep 10
curl -f http://localhost:3000 || echo "Health check failed"
pkill -f "ng serve"

# Run TypeScript check
npx tsc --skipLibCheck --noEmit
```

### Day 2-3: Dependencies Analysis

#### Task 1.4: Analyze Current Dependencies
**Assignee**: Senior Developer
**Duration**: 4 hours
**Commands for Claude-CLI**:
```bash
# Generate dependency report
npm list --depth=0 > CURRENT_DEPENDENCIES.txt
npm outdated > OUTDATED_DEPENDENCIES.txt

# Check Angular 20 compatibility
npm view @angular/core@20 peerDependencies
npm view @angular/cli@20 peerDependencies
```

#### Task 1.5: Check Third-Party Library Compatibility
**Assignee**: Senior Developer
**Duration**: 4 hours

**Manual Tasks**:
1. DevExtreme compatibility check
   - Visit [DevExtreme Angular compatibility page](https://js.devexpress.com/Documentation/Guide/Angular_Components/Getting_Started/Add_DevExtreme_to_an_Angular_CLI_Application/)
   - Check version 24.1.3 compatibility with Angular 20
   - Document findings in `LIBRARY_COMPATIBILITY.md`

2. UI Router compatibility
   - Check @uirouter/angular version 14.0.0 with Angular 20
   - Review changelog and migration guides

3. Other critical libraries:
   - @tinymce/tinymce-angular: 8.0.1
   - ngx-bootstrap: 18.0.0
   - devextreme-angular: 24.1.3

**Commands for Claude-CLI**:
```bash
# Create compatibility report
cat > LIBRARY_COMPATIBILITY.md << 'EOF'
# Library Compatibility Report for Angular 20

## Critical Libraries Status

### DevExtreme (24.1.3)
- Status: [TO BE FILLED]
- Angular 20 Support: [TO BE FILLED]
- Action Required: [TO BE FILLED]

### UI Router (14.0.0)
- Status: [TO BE FILLED]
- Angular 20 Support: [TO BE FILLED]
- Action Required: [TO BE FILLED]

### TinyMCE Angular (8.0.1)
- Status: [TO BE FILLED]
- Angular 20 Support: [TO BE FILLED]
- Action Required: [TO BE FILLED]

### NgBootstrap (18.0.0)
- Status: [TO BE FILLED]
- Angular 20 Support: [TO BE FILLED]
- Action Required: [TO BE FILLED]
EOF
```

### Day 4-5: TypeScript Upgrade Planning

#### Task 1.6: TypeScript Compatibility Check
**Assignee**: Senior Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
# Check current TypeScript usage patterns
find src -name "*.ts" -exec grep -l "strictNullChecks\|noImplicitAny\|strict" {} \; | wc -l

# Analyze TypeScript errors with strict mode
npx tsc --noEmit --strict > TS_STRICT_ERRORS.txt 2>&1 || echo "Strict mode errors documented"
```

#### Task 1.7: Create TypeScript Upgrade Plan
**Assignee**: Senior Developer
**Duration**: 2 hours

**Manual Task**: Create `TYPESCRIPT_UPGRADE_PLAN.md`

**Commands for Claude-CLI**:
```bash
cat > TYPESCRIPT_UPGRADE_PLAN.md << 'EOF'
# TypeScript 5.4.5 → 5.8.2 Upgrade Plan

## Current Configuration Analysis
- Current version: 5.4.5
- Target version: 5.8.2
- Strict mode: Currently disabled

## Upgrade Steps
1. Update TypeScript version
2. Update @types packages
3. Fix compilation errors
4. Test build process

## Potential Issues
- [TO BE IDENTIFIED DURING ANALYSIS]

## Risk Assessment
- Risk Level: Low to Medium
- Main concerns: [TO BE FILLED]
EOF
```

---

## Week 2: TypeScript Upgrade & Angular Preparation

### Day 6-7: TypeScript Upgrade Implementation

#### Task 2.1: Update TypeScript Version
**Assignee**: Lead Developer
**Duration**: 1 hour
**Commands for Claude-CLI**:
```bash
# Update TypeScript
npm install --save-dev typescript@5.8.2

# Update related TypeScript packages
npm install --save-dev @types/node@latest
npm install --save-dev ts-node@latest

# Verify installation
npx tsc --version
```

#### Task 2.2: Fix TypeScript Compilation Issues
**Assignee**: Senior Developer
**Duration**: 4-6 hours
**Commands for Claude-CLI**:
```bash
# Check for compilation errors
npx tsc --skipLibCheck --noEmit > TS_UPGRADE_ERRORS.txt 2>&1

# If errors exist, create a fix script
if [ -s TS_UPGRADE_ERRORS.txt ]; then
    echo "TypeScript errors found. Manual fixes required."
    echo "Error file: TS_UPGRADE_ERRORS.txt"
else
    echo "No TypeScript errors found after upgrade."
fi
```

#### Task 2.3: Test Build Process with New TypeScript
**Assignee**: Lead Developer
**Duration**: 1 hour
**Commands for Claude-CLI**:
```bash
# Test development build
npm run start &
sleep 15
curl -f http://localhost:3000 && echo "Dev build successful" || echo "Dev build failed"
pkill -f "ng serve"

# Test production build
npm run build && echo "Prod build successful" || echo "Prod build failed"
```

### Day 8-9: Angular 20 Preparation

#### Task 2.4: Create Angular 20 Upgrade Script
**Assignee**: Senior Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
cat > angular-20-upgrade.sh << 'EOF'
#!/bin/bash
set -e

echo "Starting Angular 20 upgrade..."

# Update Angular CLI globally
npm install -g @angular/cli@20

# Update Angular core packages
npm install @angular/animations@20 \
           @angular/common@20 \
           @angular/compiler@20 \
           @angular/core@20 \
           @angular/forms@20 \
           @angular/platform-browser@20 \
           @angular/platform-browser-dynamic@20 \
           @angular/router@20

# Update Angular dev dependencies
npm install --save-dev @angular/cli@20 \
                      @angular/compiler-cli@20 \
                      @angular-devkit/build-angular@20

# Update Angular builders
npm install --save-dev @angular-builders/custom-webpack@latest

echo "Angular 20 packages installed."
EOF

chmod +x angular-20-upgrade.sh
```

#### Task 2.5: Analyze Angular Configuration Files
**Assignee**: Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
# Backup configuration files
cp angular.json angular.json.backup
cp tsconfig.json tsconfig.json.backup
cp package.json package.json.backup

# Analyze current angular.json for Angular 20 compatibility
echo "# Angular.json Analysis" > ANGULAR_CONFIG_ANALYSIS.md
echo "Current angular.json uses schema version: $(grep '"version"' angular.json)" >> ANGULAR_CONFIG_ANALYSIS.md
echo "Builder versions to check:" >> ANGULAR_CONFIG_ANALYSIS.md
grep -o '"builder": "[^"]*"' angular.json >> ANGULAR_CONFIG_ANALYSIS.md
```

### Day 10: Angular 20 Dependencies Installation

#### Task 2.6: Execute Angular 20 Upgrade
**Assignee**: Lead Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
# Run the upgrade script
./angular-20-upgrade.sh

# Verify Angular version
ng version > ANGULAR_20_VERSIONS.txt

# Check for any peer dependency warnings
npm ls 2>&1 | grep -E "(WARN|ERR)" > DEPENDENCY_WARNINGS.txt || echo "No dependency warnings"
```

#### Task 2.7: Initial Compatibility Test
**Assignee**: Lead Developer
**Duration**: 1 hour
**Commands for Claude-CLI**:
```bash
# Try to compile with Angular 20
ng build --configuration development > ANGULAR_20_BUILD_LOG.txt 2>&1

# Check if build succeeded
if [ $? -eq 0 ]; then
    echo "✅ Angular 20 initial build successful"
    echo "Build completed successfully" >> ANGULAR_20_BUILD_LOG.txt
else
    echo "❌ Angular 20 initial build failed"
    echo "Manual intervention required - check ANGULAR_20_BUILD_LOG.txt"
fi
```

---

## Week 3: Configuration Updates & Testing

### Day 11-12: Configuration File Updates

#### Task 3.1: Update Angular.json for Angular 20
**Assignee**: Senior Developer
**Duration**: 3 hours

**Manual Tasks**:
1. Update schema reference to Angular 20
2. Check builder configurations
3. Update any deprecated options

**Commands for Claude-CLI**:
```bash
# Create a configuration update script
cat > update-angular-config.sh << 'EOF'
#!/bin/bash

# Backup current config
cp angular.json angular.json.pre-20

# Update schema reference (this will need manual editing)
echo "Manual update required for angular.json:"
echo "1. Update schema reference to Angular 20"
echo "2. Check all builder configurations"
echo "3. Verify asset configurations"
echo "4. Update any deprecated options"

# Check for known deprecated options
grep -n "extractLicenses\|optimization\|buildOptimizer" angular.json || echo "No deprecated options found"
EOF

chmod +x update-angular-config.sh
./update-angular-config.sh
```

#### Task 3.2: Update TSConfig for Angular 20
**Assignee**: Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
# Check current tsconfig against Angular 20 requirements
echo "# TSConfig Angular 20 Compatibility Check" > TSCONFIG_ANALYSIS.md

# Check for required compiler options
echo "## Current Compiler Options:" >> TSCONFIG_ANALYSIS.md
grep -A 30 '"compilerOptions"' tsconfig.json >> TSCONFIG_ANALYSIS.md

# Angular 20 may require specific options
echo "## Angular 20 Requirements Check:" >> TSCONFIG_ANALYSIS.md
echo "- useDefineForClassFields: $(grep 'useDefineForClassFields' tsconfig.json || echo 'NOT SET')" >> TSCONFIG_ANALYSIS.md
echo "- target: $(grep '"target"' tsconfig.json)" >> TSCONFIG_ANALYSIS.md
echo "- module: $(grep '"module"' tsconfig.json)" >> TSCONFIG_ANALYSIS.md
```

### Day 13-14: Third-Party Library Updates

#### Task 3.3: Update Compatible Libraries
**Assignee**: Senior Developer
**Duration**: 4 hours
**Commands for Claude-CLI**:
```bash
# Update DevExtreme if compatible version available
npm update devextreme devextreme-angular

# Update other Angular-related packages
npm update @uirouter/angular @uirouter/core @uirouter/rx

# Update Angular-specific libraries
npm update ngx-bootstrap angular-split

# Check for any breaking changes
npm ls | grep -E "devextreme|uirouter|ngx-bootstrap" > UPDATED_LIBRARIES.txt
```

#### Task 3.4: Test Updated Dependencies
**Assignee**: Developer
**Duration**: 2 hours
**Commands for Claude-CLI**:
```bash
# Test compilation with updated dependencies
ng build --configuration development > DEPENDENCIES_BUILD_TEST.txt 2>&1

# Test basic functionality
ng serve --port 3001 &
SERVER_PID=$!
sleep 15

# Basic health check
curl -f http://localhost:3001 && echo "✅ Basic server test passed" || echo "❌ Basic server test failed"

# Kill test server
kill $SERVER_PID
```

### Day 15: Final Phase 1 Validation

#### Task 3.5: Comprehensive Build Testing
**Assignee**: Lead Developer
**Duration**: 3 hours
**Commands for Claude-CLI**:
```bash
# Test all build configurations
echo "Testing all build configurations..." > PHASE_1_VALIDATION.txt

# Development build
echo "=== Development Build ===" >> PHASE_1_VALIDATION.txt
ng build --configuration development >> PHASE_1_VALIDATION.txt 2>&1
echo "Development build exit code: $?" >> PHASE_1_VALIDATION.txt

# Production build
echo "=== Production Build ===" >> PHASE_1_VALIDATION.txt
ng build --configuration production >> PHASE_1_VALIDATION.txt 2>&1
echo "Production build exit code: $?" >> PHASE_1_VALIDATION.txt

# TypeScript compilation check
echo "=== TypeScript Check ===" >> PHASE_1_VALIDATION.txt
npx tsc --skipLibCheck --noEmit >> PHASE_1_VALIDATION.txt 2>&1
echo "TypeScript check exit code: $?" >> PHASE_1_VALIDATION.txt
```

#### Task 3.6: Create Phase 1 Report
**Assignee**: Lead Developer
**Duration**: 1 hour
**Commands for Claude-CLI**:
```bash
cat > PHASE_1_COMPLETION_REPORT.md << 'EOF'
# Phase 1 Completion Report

## Summary
Phase 1 (Prerequisites) completed on: $(date)

## Achievements
- [ ] TypeScript upgraded from 5.4.5 to 5.8.2
- [ ] Angular upgraded from 18.0.5 to 20.0
- [ ] All dependencies updated and tested
- [ ] Build process verified
- [ ] Configuration files updated

## Current Status
### Builds Successfully
- Development build: [✅/❌]
- Production build: [✅/❌]
- TypeScript compilation: [✅/❌]

### Dependencies Status
- Critical libraries compatible: [✅/❌]
- All peer dependencies satisfied: [✅/❌]
- No breaking changes identified: [✅/❌]

## Issues Identified
[TO BE FILLED DURING EXECUTION]

## Recommendations for Phase 2
[TO BE FILLED DURING EXECUTION]

## Files Modified
- package.json
- angular.json
- tsconfig.json
- [OTHER FILES]

## Files Created
- PHASE_1_COMPLETION_REPORT.md
- ANGULAR_20_VERSIONS.txt
- DEPENDENCY_WARNINGS.txt
- PHASE_1_VALIDATION.txt
- [OTHER DOCUMENTATION FILES]
EOF
```

---

## Phase 1 Completion Criteria

### Must Pass Criteria
- [ ] TypeScript 5.8.2 installed and compiling without errors
- [ ] Angular 20 packages installed successfully
- [ ] Development build completes successfully
- [ ] Production build completes successfully
- [ ] No critical dependency conflicts
- [ ] All configuration files updated appropriately

### Documentation Deliverables
- [ ] PHASE_1_COMPLETION_REPORT.md
- [ ] LIBRARY_COMPATIBILITY.md
- [ ] TYPESCRIPT_UPGRADE_PLAN.md
- [ ] ANGULAR_CONFIG_ANALYSIS.md
- [ ] PHASE_1_VALIDATION.txt

### Ready for Phase 2 Criteria
- [ ] Build process stable and reliable
- [ ] No blocking dependency issues
- [ ] Development environment fully functional
- [ ] Team trained on any new processes
- [ ] Documentation complete and reviewed

---

## Troubleshooting Guide

### Common Issues and Solutions

#### Issue: TypeScript compilation errors after upgrade
```bash
# Check specific errors
npx tsc --noEmit --listFiles | head -20
npx tsc --noEmit --verbose

# Fix common issues
# 1. Update @types packages
npm update @types/node @types/jquery

# 2. Check tsconfig.json for incompatible options
# 3. Review any custom type definitions
```

#### Issue: Angular build fails with dependency errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for peer dependency issues
npm ls --depth=0

# Install missing peer dependencies
npm install --save-dev [missing-package]
```

#### Issue: DevExtreme compatibility problems
```bash
# Check DevExtreme Angular 20 compatibility
npm info devextreme-angular peerDependencies
npm info devextreme versions --json | jq '.[-5:]'

# Update to compatible version if available
npm install devextreme@latest devextreme-angular@latest
```

### Emergency Rollback Procedure
```bash
# Quick rollback to Angular 18
git checkout angular-18-backup
npm install
ng build

# If successful, create new working branch
git checkout -b angular-20-retry
git merge angular-20-upgrade
# Resolve conflicts and retry
```

---

## Communication Template

### Daily Standup Updates
```
Phase 1 Day [X] Update:
- Completed: [Task completed]
- In Progress: [Current task]
- Blockers: [Any blockers]
- Next: [Tomorrow's plan]
- ETA: [On track/delayed]
```

### End of Week Report Template
```
Phase 1 Week [X] Summary:
- Goals Met: [X/Y]
- Key Achievements: [List]
- Issues Encountered: [List]
- Risks Identified: [List]
- Next Week Focus: [Priorities]
```

---

**Phase 1 Plan Version**: 1.0
**Created**: June 20, 2025
**Next Phase**: Phase 2 - Core Migration