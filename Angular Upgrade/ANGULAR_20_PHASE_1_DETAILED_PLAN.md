# Angular 20 Upgrade - Phase 1: Core Upgrade

## Simple Step-by-Step Process

### Step 1: Upgrade TypeScript (5.4.5 → 5.8.2)
```bash
npm install --save-dev typescript@5.8.2
npm install --save-dev @types/node@latest
npx tsc --version
```

### Step 2: Upgrade Angular Core (18.0.5 → 20.0)
```bash
npm install -g @angular/cli@20
npm install @angular/animations@20 @angular/common@20 @angular/compiler@20 @angular/core@20 @angular/forms@20 @angular/platform-browser@20 @angular/platform-browser-dynamic@20 @angular/router@20
npm install --save-dev @angular/cli@20 @angular/compiler-cli@20 @angular-devkit/build-angular@20
```

### Step 3: Update Angular Builders
```bash
npm install --save-dev @angular-builders/custom-webpack@20
```

### Step 4: Update Compatible Third-Party Libraries
```bash
npm update devextreme devextreme-angular
npm update @uirouter/angular @uirouter/core @uirouter/rx
npm update ngx-bootstrap angular-split
```

### Step 5: Test Everything Works
```bash
# Test TypeScript compilation
npx tsc --skipLibCheck --noEmit

# Test development build
ng build --configuration development

# Test production build
ng build --configuration production

# Test application runs
ng serve --port 3001 &
sleep 15
curl -f http://localhost:3001
pkill -f "ng serve"
```

### Step 6: Document Results
Create `PHASE_1_RESULTS.md` with:
- All upgrade commands executed
- Any errors encountered and how they were fixed
- Final versions of all upgraded packages
- Build test results

## Success Criteria
- [ ] TypeScript 5.8.2 installed and compiling
- [ ] Angular 20 packages installed 
- [ ] Development build works
- [ ] Production build works
- [ ] Application runs without errors
- [ ] All tests pass
- [ ] PHASE_1_RESULTS.md documented

**Ready for Phase 2**: Template migration (902 HTML files)