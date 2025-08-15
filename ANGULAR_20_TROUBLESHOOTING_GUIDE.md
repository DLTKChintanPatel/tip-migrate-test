# Angular 20 Upgrade Troubleshooting Guide

## Overview
This comprehensive troubleshooting guide covers common issues encountered during the Angular 18 to Angular 20 upgrade process for the TIP (Quality Assurance) system. Each issue includes detailed symptoms, root causes, and step-by-step resolution procedures.

---

## 🚨 Critical Issues (Must Fix Immediately)

### 1. Build Failures After Angular 20 Installation

#### **Symptoms:**
```bash
ERROR: Cannot resolve dependency tree
ERROR: Peer dependency warnings
ERROR: Module not found errors during build
```

#### **Root Cause:**
Incompatible package versions or missing peer dependencies after Angular 20 upgrade.

#### **Resolution Steps:**
```bash
# Step 1: Clear all caches and dependencies
rm -rf node_modules
rm -rf package-lock.json
rm -rf .angular/cache

# Step 2: Verify Node.js version compatibility
node --version  # Should be 18.13+ or 20.9+

# Step 3: Reinstall dependencies
npm install

# Step 4: Check for peer dependency issues
npm ls --depth=0

# Step 5: Install any missing peer dependencies
npm install --save-dev @angular-devkit/build-angular@20

# Step 6: Attempt build
ng build --configuration development
```

#### **Prevention:**
- Always clear caches before major upgrades
- Verify Node.js compatibility before starting
- Use npm ls regularly to check dependency health

---

### 2. TypeScript Compilation Errors

#### **Symptoms:**
```typescript
error TS2345: Argument of type 'X' is not assignable to parameter of type 'Y'
error TS2322: Type 'undefined' is not assignable to type 'string'
error TS2564: Property 'X' has no initializer and is not definitely assigned
```

#### **Root Cause:**
TypeScript 5.8.2 has stricter type checking than 5.4.5, exposing previously hidden type issues.

#### **Resolution Steps:**
```bash
# Step 1: Generate detailed error report
npx tsc --noEmit --listFiles > ts_errors_detailed.log 2>&1

# Step 2: Check tsconfig.json configuration
cat tsconfig.json | jq '.compilerOptions'

# Step 3: Temporarily disable strict checks for analysis
# Edit tsconfig.json temporarily:
{
  "compilerOptions": {
    "strict": false,
    "noImplicitAny": false,
    "strictNullChecks": false
  }
}

# Step 4: Compile to identify core issues
npx tsc --noEmit

# Step 5: Fix common issues systematically
```

#### **Common TypeScript Fixes:**
```typescript
// Fix 1: Initialize properties
export class MyComponent {
  // Before
  data: any[];
  
  // After
  data: any[] = [];
}

// Fix 2: Handle undefined values
// Before
const value = this.service.getValue();

// After
const value = this.service.getValue() ?? '';

// Fix 3: Type assertions for complex objects
// Before
const element = document.getElementById('myId');

// After
const element = document.getElementById('myId') as HTMLElement;
```

#### **Long-term Strategy:**
1. Enable strict mode gradually
2. Add proper type definitions
3. Implement proper null/undefined handling

---

### 3. DevExtreme Compatibility Issues

#### **Symptoms:**
```bash
ERROR: Cannot find module 'devextreme/ui/widget'
WARNING: DevExtreme styles not loading
ERROR: dx-* components not rendering
```

#### **Root Cause:**
DevExtreme import paths or styling configurations may conflict with Angular 20.

#### **Resolution Steps:**
```bash
# Step 1: Verify DevExtreme versions
npm list devextreme devextreme-angular

# Step 2: Check import statements in components
grep -r "from 'devextreme" src/ --include="*.ts"

# Step 3: Update DevExtreme if needed
npm update devextreme devextreme-angular

# Step 4: Check angular.json for DevExtreme styles
cat angular.json | jq '.projects[].architect.build.options.styles'

# Step 5: Verify theme imports in styles.css
grep -n "devextreme" src/styles.css
```

#### **Common DevExtreme Fixes:**
```typescript
// Fix 1: Update import paths
// Before
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';

// After (if needed)
import { DxDataGridModule } from 'devextreme-angular';

// Fix 2: Check component configurations
// Ensure all dx-* components have proper configurations
```

#### **Verification:**
```bash
# Test DevExtreme components
ng serve
# Navigate to pages with DevExtreme components
# Check browser console for errors
```

---

## ⚠️ Common Issues (Impact Development)

### 4. UI Router (@uirouter/angular) Compatibility

#### **Symptoms:**
```bash
WARNING: Router outlet not rendering
ERROR: State transitions failing
WARNING: Route parameters undefined
```

#### **Root Cause:**
UI Router may need updates for Angular 20 compatibility.

#### **Resolution Steps:**
```bash
# Step 1: Check UI Router version
npm list @uirouter/angular @uirouter/core

# Step 2: Update UI Router packages
npm install @uirouter/angular@latest @uirouter/core@latest @uirouter/rx@latest

# Step 3: Check route configurations
grep -r "UIRouter" src/ --include="*.ts"

# Step 4: Verify state definitions
# Check for deprecated state configuration options

# Step 5: Test routing functionality
ng serve
# Test navigation between different states
```

#### **Migration Patterns:**
```typescript
// Check for deprecated router configurations
// Update any legacy routing patterns to Angular 20 standards
```

---

### 5. TinyMCE Angular Integration Issues

#### **Symptoms:**
```bash
ERROR: TinyMCE editor not initializing
WARNING: Editor plugins not loading
ERROR: Cannot read property 'init' of undefined
```

#### **Root Cause:**
TinyMCE Angular wrapper may need updates for Angular 20.

#### **Resolution Steps:**
```bash
# Step 1: Check TinyMCE version
npm list @tinymce/tinymce-angular tinymce

# Step 2: Update TinyMCE packages
npm install @tinymce/tinymce-angular@latest tinymce@latest

# Step 3: Verify TinyMCE configuration
grep -r "tinymce" src/ --include="*.ts" -A 5

# Step 4: Check for deprecated configuration options
# Review TinyMCE configuration objects

# Step 5: Test editor functionality
ng serve
# Navigate to pages with TinyMCE editors
```

---

### 6. NgBootstrap Compatibility

#### **Symptoms:**
```bash
ERROR: NgbModule not found
WARNING: Bootstrap components not styling correctly
ERROR: Modal/Dropdown components not functioning
```

#### **Resolution Steps:**
```bash
# Step 1: Update NgBootstrap
npm install @ng-bootstrap/ng-bootstrap@latest

# Step 2: Check Bootstrap CSS version compatibility
npm list bootstrap

# Step 3: Verify NgBootstrap imports
grep -r "NgbModule" src/ --include="*.ts"

# Step 4: Test Bootstrap components
ng serve
# Test modals, dropdowns, date pickers, etc.
```

---

## 🔧 Build & Configuration Issues

### 7. Webpack Configuration Conflicts

#### **Symptoms:**
```bash
ERROR: webpack configuration deprecated options
WARNING: custom-webpack builder failing
ERROR: Build optimization failing
```

#### **Resolution Steps:**
```bash
# Step 1: Check custom webpack configuration
cat webpack.config.js

# Step 2: Update @angular-builders/custom-webpack
npm install @angular-builders/custom-webpack@latest

# Step 3: Review deprecated webpack options
# Common deprecated options in Angular 20:
# - extractLicenses (use optimization.extractLicenses)
# - buildOptimizer (integrated into Angular 20)

# Step 4: Update angular.json builder configuration
# Ensure builders point to correct versions
```

#### **Configuration Updates:**
```json
// angular.json updates for Angular 20
{
  "projects": {
    "app": {
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:browser",
          "options": {
            "optimization": {
              "scripts": true,
              "styles": true,
              "fonts": true
            }
          }
        }
      }
    }
  }
}
```

---

### 8. Angular CLI Command Issues

#### **Symptoms:**
```bash
ERROR: ng command not found after upgrade
WARNING: Unknown CLI options
ERROR: Schematic not found
```

#### **Resolution Steps:**
```bash
# Step 1: Verify global CLI installation
npm list -g @angular/cli

# Step 2: Update global CLI if needed
npm install -g @angular/cli@20

# Step 3: Clear Angular CLI cache
ng cache clean

# Step 4: Verify local CLI version
npx ng version

# Step 5: Update local CLI if different from global
npm install --save-dev @angular/cli@20
```

---

## 🧪 Testing Issues

### 9. Karma Test Configuration Issues

#### **Symptoms:**
```bash
ERROR: Karma tests failing after upgrade
WARNING: Chrome browser not launching
ERROR: Test coverage reports broken
```

#### **Resolution Steps:**
```bash
# Step 1: Check karma.conf.js configuration
cat karma.conf.js

# Step 2: Update test dependencies
npm install --save-dev karma@latest jasmine@latest

# Step 3: Update Chrome browser for testing
# Ensure Chrome is updated to latest version

# Step 4: Check test scripts in package.json
grep -A 5 '"test"' package.json

# Step 5: Run tests with verbose output
ng test --watch=false --browsers=Chrome
```

---

### 10. Unit Test Compilation Issues

#### **Symptoms:**
```bash
ERROR: Cannot compile test files
ERROR: Spec files not found
WARNING: Test imports failing
```

#### **Resolution Steps:**
```bash
# Step 1: Check test tsconfig
cat tsconfig.spec.json

# Step 2: Verify test file patterns
find src -name "*.spec.ts" | head -10

# Step 3: Check test imports
grep -r "TestBed" src/ --include="*.spec.ts" | head -5

# Step 4: Update test configuration if needed
# Ensure test tsconfig extends base configuration properly
```

---

## 🚀 Performance Issues

### 11. Slow Build Times After Upgrade

#### **Symptoms:**
- Build times significantly increased
- Development server slow to start
- Hot reload taking longer

#### **Resolution Steps:**
```bash
# Step 1: Enable build cache
ng config cli.cache.enabled true

# Step 2: Check build configuration
cat angular.json | jq '.projects[].architect.build.options.optimization'

# Step 3: Analyze bundle sizes
ng build --stats-json
npx webpack-bundle-analyzer dist/stats.json

# Step 4: Enable build profiling
ng build --verbose

# Step 5: Optimize tsconfig.json
{
  "compilerOptions": {
    "skipLibCheck": true,
    "incremental": true,
    "tsBuildInfoFile": ".tsbuildinfo"
  }
}
```

---

## 🔍 Diagnostic Commands

### Essential Diagnostic Commands
```bash
# System Information
node --version
npm --version
ng version

# Dependency Analysis
npm ls --depth=0
npm outdated
npm audit

# Build Analysis
ng build --verbose --stats-json
ng serve --verbose

# TypeScript Analysis
npx tsc --noEmit --listFiles
npx tsc --showConfig

# Cache Management
ng cache clean
npm cache clean --force

# Angular Analysis
ng analytics disable  # Optional: disable analytics
ng config  # Show current configuration
```

### Log File Locations
```bash
# Build logs
./angular-20-build.log

# TypeScript errors
./ts-upgrade-errors.log

# Dependency reports
./current-dependencies.txt
./outdated-dependencies.txt

# Validation results
./phase-1-validation.txt
```

---

## 📞 Escalation Procedures

### When to Escalate
1. **Critical Build Failures** lasting > 4 hours
2. **Data Loss Risk** from configuration changes
3. **Security Vulnerabilities** introduced by upgrades
4. **Performance Degradation** > 50% in critical paths

### Escalation Contacts
1. **Technical Lead** - Complex technical issues
2. **DevOps Team** - Build infrastructure issues  
3. **Security Team** - Security-related concerns
4. **Product Owner** - Timeline impact decisions

### Emergency Rollback Triggers
- Production-blocking issues
- Data integrity concerns
- Security vulnerabilities
- Unable to resolve within 8 hours

---

## 📋 Post-Resolution Checklist

After resolving any issue:
- [ ] Document the solution in this guide
- [ ] Update team on resolution approach
- [ ] Test the fix in different environments
- [ ] Update automated scripts if applicable
- [ ] Commit changes with detailed messages
- [ ] Share learnings with the team

---

**Document Version:** 1.0  
**Created:** August 15, 2025  
**Last Updated:** August 15, 2025  
**Maintained By:** Documentation and Communication Specialist