# Angular 18 → 20 Enterprise Upgrade Plan

## 🎯 **CRITICAL SUCCESS CRITERIA**
- **ZERO tolerance for build hangs** - any phase that hangs longer than 10 minutes = FAIL
- **Build verification required at EACH phase** before proceeding
- **Rollback plan ready at each step**
- **Agent accountability with concrete proof of completion**

---

## **Phase 0: Pre-Upgrade Baseline (MANDATORY)**

### **Objectives:**
- Establish known working state
- Document current environment
- Create backup and rollback points

### **Tasks:**
1. **Environment Verification**
   ```bash
   node --version  # Should be >= 20.11.1
   npm --version   # Should be >= 8.x
   npx ng version  # Document current Angular version
   ```

2. **Current State Documentation**
   ```bash
   # Test current build works
   npm run ng-serve --timeout 300000
   # Should start successfully within 5 minutes
   
   npm run build --timeout 300000  
   # Should complete successfully within 5 minutes
   ```

3. **Circular Dependency Baseline**
   ```bash
   npx madge --circular --extensions ts src/
   # Document number of circular dependencies
   ```

4. **Create Backup Point**
   ```bash
   git checkout -b angular-18-backup
   git push origin angular-18-backup
   ```

### **SUCCESS CRITERIA:**
- ✅ Development server starts within 5 minutes
- ✅ Production build completes within 5 minutes  
- ✅ Application loads and basic functionality works
- ✅ Backup branch created
- ✅ Environment documented

### **FAILURE HANDLING:**
If baseline fails, **DO NOT PROCEED** - fix Angular 18 issues first.

---

## **Phase 1: Package Version Update (45 minutes)**

### **Objectives:**
- Update only package.json versions
- Install Angular 19 packages
- **DO NOT run migrations yet**

### **Tasks:**
1. **Update package.json manually:**
   ```json
   {
     "@angular/core": "^19.2.0",
     "@angular/cli": "^19.2.0",
     "@angular/common": "^19.2.0",
     "@angular/compiler": "^19.2.0",
     "@angular/compiler-cli": "^19.2.0",
     "@angular/forms": "^19.2.0",
     "@angular/platform-browser": "^19.2.0",
     "@angular/platform-browser-dynamic": "^19.2.0",
     "@angular/router": "^19.2.0"
   }
   ```

2. **Clean Install:**
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install
   ```

3. **Verify Installation:**
   ```bash
   npx ng version
   # Should show Angular 19.x versions
   ```

### **Expected Behavior:**
- ✅ npm install completes without errors
- ❌ Build will likely fail with specific errors (this is expected)
- ❌ **If build HANGS at setup phase = CRITICAL FAILURE**

### **Test:**
```bash
timeout 600 npx ng build --configuration development
```

### **SUCCESS CRITERIA:**
- ✅ Angular 19 packages installed correctly
- ✅ Build either completes with errors OR fails with specific error messages
- ❌ **FAILURE: Build hangs at setup phase for >10 minutes**

### **FAILURE HANDLING:**
If build hangs at setup phase:
```bash
git reset --hard HEAD
git checkout angular-18-backup
```
**STOP UPGRADE - Investigate package conflicts**

---

## **Phase 2A: Angular 18→19 Migration (30 minutes)**

### **Objectives:**
- Run official Angular 19 migrations
- Verify migrations complete successfully
- Document all file changes

### **Tasks:**
1. **Run Angular 19 Migration:**
   ```bash
   npx ng update @angular/core@19 @angular/cli@19 --allow-dirty
   ```

2. **Document Migration Changes:**
   ```bash
   git status
   git diff --name-only
   # Create list of all files modified by migration
   ```

3. **Critical Migration Verifications:**
   - Search for `standalone: false` additions in components
   - Check for `this.` removals in templates
   - Verify TestBed.get() → TestBed.inject() changes

### **Expected Migration Changes:**
- `standalone: false` added to all @Component decorators
- Template reference variables cleaned (remove `this.` prefix)
- TestBed method updates in test files
- Package import path changes

### **Test Build:**
```bash
timeout 600 npx ng build --configuration development --verbose
```

### **SUCCESS CRITERIA:**
- ✅ Migration completes without errors
- ✅ Build progresses past setup phase
- ✅ Build either completes OR shows specific TypeScript errors
- ✅ No infinite hangs or loops

### **FAILURE HANDLING:**
If migration fails or build hangs:
```bash
git reset --hard HEAD
git checkout angular-18-backup
```

---

## **Phase 2B: Fix Angular 19 Issues (60 minutes)**

### **Objectives:**
- Fix any TypeScript compilation errors
- Ensure Angular 19 build completes successfully
- Verify application runs

### **Tasks:**
1. **Fix TypeScript Errors:**
   ```bash
   npx tsc --noEmit --project tsconfig.json
   # Address any TS errors one by one
   ```

2. **Common Angular 19 Fixes:**
   - Fix any template syntax issues
   - Update router configurations if needed
   - Fix injection patterns

3. **Test Development Server:**
   ```bash
   timeout 300 npm run ng-serve
   # Should start within 5 minutes
   ```

### **SUCCESS CRITERIA:**
- ✅ `npx tsc --noEmit` shows zero errors
- ✅ `npm run build` completes successfully
- ✅ `npm run ng-serve` starts successfully  
- ✅ Application loads in browser

### **FAILURE HANDLING:**
If cannot achieve working Angular 19 state within 60 minutes:
```bash
git reset --hard HEAD
git checkout angular-18-backup
```
**Document specific issues and create separate task**

---

## **Phase 3A: Angular 19→20 Package Update (30 minutes)**

### **Objectives:**
- Update to Angular 20 packages
- Clean install dependencies
- Verify packages install correctly

### **Tasks:**
1. **Update package.json to Angular 20:**
   ```json
   {
     "@angular/core": "^20.1.7",
     "@angular/cli": "^20.1.6",
     "@angular/common": "^20.1.7",
     "@angular/compiler": "^20.1.7",
     "@angular/compiler-cli": "^20.1.7",
     "@angular/forms": "^20.1.7",
     "@angular/platform-browser": "^20.1.7",
     "@angular/platform-browser-dynamic": "^20.1.7",
     "@angular/router": "^20.1.7"
   }
   ```

2. **Update TypeScript:**
   ```json
   "typescript": "~5.8.0"
   ```

3. **Clean Install:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### **SUCCESS CRITERIA:**
- ✅ npm install completes without errors
- ✅ Angular 20 packages installed correctly
- ✅ TypeScript 5.8+ installed

---

## **Phase 3B: Angular 19→20 Migration (45 minutes)**

### **Objectives:**
- Run official Angular 20 migrations  
- Document all changes made by migration
- Verify migration success

### **Tasks:**
1. **Run Angular 20 Migration:**
   ```bash
   npx ng update @angular/core@20 @angular/cli@20 --allow-dirty
   ```

2. **Document Migration Changes:**
   ```bash
   git status
   git diff --name-only > ANGULAR_20_MIGRATION_FILES.txt
   ```

3. **Critical Angular 20 Migration Verifications:**
   - Check for `afterRender` → `afterEveryRender` renames
   - Verify `provideExperimentalZonelessChangeDetection` renames
   - Check template changes for `{{ in }}` and `{{ void }}` fixes
   - Verify router guard type updates

### **Expected Migration Changes:**
- Lifecycle hook renames
- Provider function renames  
- Template expression fixes
- Router configuration updates
- Test file updates

### **Test Build:**
```bash
timeout 600 npx ng build --configuration development --verbose
```

### **SUCCESS CRITERIA:**
- ✅ Migration completes without errors
- ✅ Build progresses past setup phase (NO HANGING)
- ✅ Build either completes OR shows specific errors

### **FAILURE HANDLING:**
If build hangs at setup phase:
```bash
git reset --hard HEAD  
# Return to working Angular 19 state
```

---

## **Phase 3C: Fix Angular 20 Issues (90 minutes)**

### **Objectives:**
- Fix TypeScript compilation errors
- Address Angular 20 specific issues  
- Achieve working Angular 20 build

### **Tasks:**
1. **TypeScript Error Analysis:**
   ```bash
   npx tsc --noEmit --project tsconfig.json | head -50
   # Get first 50 errors to prioritize fixes
   ```

2. **Common Angular 20 Fixes:**
   - Fix template syntax issues (`{{ in }}`, `{{ void }}`, parentheses)
   - Update router guard types
   - Fix injection patterns (remove InjectFlags)
   - Update test files (TestBed changes)
   - Fix DatePipe issues

3. **Build Testing:**
   ```bash
   # Test development build
   timeout 600 npx ng build --configuration development
   
   # Test production build  
   timeout 600 npx ng build --configuration production
   ```

### **SUCCESS CRITERIA:**
- ✅ Zero TypeScript compilation errors
- ✅ Development build completes successfully
- ✅ Production build completes successfully
- ✅ Development server starts within 5 minutes
- ✅ Application loads and basic functionality works

### **FAILURE HANDLING:**
If cannot achieve working state within 90 minutes:
- Document specific blocking issues
- Return to working Angular 19 state
- Create detailed issue report for further investigation

---

## **Phase 4: Final Verification & Cleanup (45 minutes)**

### **Objectives:**
- Comprehensive testing of Angular 20 upgrade
- Performance verification
- Documentation of changes

### **Tasks:**
1. **Build Performance Testing:**
   ```bash
   time npm run build
   time npm run ng-serve
   # Document build times
   ```

2. **Functionality Testing:**
   - Application loads successfully
   - Routing works correctly  
   - Forms function properly
   - API calls work correctly

3. **Code Quality Verification:**
   ```bash
   npx madge --circular --extensions ts src/
   # Should show 0 or minimal circular dependencies
   ```

4. **Documentation:**
   - Create summary of all changes made
   - Document any remaining issues
   - Update README with Angular 20 requirements

### **SUCCESS CRITERIA:**
- ✅ Build times reasonable (< 5 minutes for dev, < 10 minutes for prod)
- ✅ Application fully functional
- ✅ No critical circular dependencies
- ✅ All changes documented

---

## **🚨 CRITICAL FAILURE SCENARIOS**

### **Scenario 1: Build Hangs at Setup Phase**
**Symptoms:** Build shows "Generating browser application bundles (phase: setup)" for >10 minutes
**Action:** IMMEDIATE ROLLBACK
```bash
git reset --hard HEAD
git checkout angular-18-backup
```

### **Scenario 2: Migration Creates Compilation Errors**  
**Symptoms:** Hundreds of TypeScript errors after migration
**Action:** Document errors, attempt fixes for 1 hour maximum, then rollback

### **Scenario 3: Application Doesn't Load After Upgrade**
**Symptoms:** Build succeeds but app shows blank page or errors
**Action:** Check browser console, fix critical runtime errors, rollback if >30 minutes

---

## **📋 AGENT ACCOUNTABILITY CHECKLIST**

**Each agent MUST provide:**

### **✅ Phase Completion Evidence:**
- Screenshot of successful command execution
- Build output logs showing success
- List of files modified during the phase
- Browser screenshot showing working application (where applicable)

### **✅ Verification Commands Run:**
```bash
# Must run and provide output for each phase:
npx ng version
npm run build --verbose  
npm run ng-serve (screenshot of working app)
git status (show file changes)
```

### **✅ Failure Documentation:**
If any phase fails:
- Exact error messages
- Complete build logs  
- Steps attempted to resolve
- Rollback confirmation

---

## **📊 SUCCESS METRICS**

### **Build Performance Targets:**
- Development build: < 5 minutes
- Production build: < 10 minutes  
- Development server start: < 5 minutes

### **Code Quality Targets:**
- Zero circular dependencies (or <5 unavoidable ones)
- Zero TypeScript compilation errors
- Zero Angular build warnings

### **Functionality Targets:**
- Application loads without errors
- Core navigation works
- Forms submit correctly
- No console errors on page load

---

## **🔄 ROLLBACK PROCEDURES**

### **Quick Rollback (Any Phase):**
```bash
git reset --hard HEAD
git checkout angular-18-backup
npm install
```

### **Complete Environment Reset:**
```bash
git reset --hard HEAD
git checkout angular-18-backup  
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

## **⚡ ESTIMATED TIMELINE**

- **Phase 0:** 30 minutes
- **Phase 1:** 45 minutes  
- **Phase 2A:** 30 minutes
- **Phase 2B:** 60 minutes
- **Phase 3A:** 30 minutes
- **Phase 3B:** 45 minutes  
- **Phase 3C:** 90 minutes
- **Phase 4:** 45 minutes

**Total: 6 hours maximum (with rollback buffers)**

---

## **🎯 FINAL NOTE**

**This upgrade plan prioritizes STABILITY over speed.** Each phase includes verification and rollback procedures. **DO NOT SKIP VERIFICATION STEPS** - they prevent hours of debugging broken states.

**If any phase takes longer than allocated time = ROLLBACK and investigate issues separately.**