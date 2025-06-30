# Current State Analysis - Angular Upgrade Infrastructure

## Analysis Date
**Date**: June 30, 2025

## Current Angular State

### Framework Versions
- **Angular CLI**: ^18.0.6
- **Angular Core**: ^18.0.5
- **Angular Compiler**: ^18.0.5
- **TypeScript**: ^5.4.5
- **Node.js**: ^20.15.0

### Key Dependencies
**Critical Framework Dependencies:**
- @angular/animations: ^18.0.5
- @angular/common: ^18.0.5
- @angular/compiler: ^18.0.5
- @angular/core: ^18.0.5
- @angular/elements: ^18.0.5
- @angular/forms: ^18.0.5
- @angular/platform-browser: ^18.0.5
- @angular/platform-browser-dynamic: ^18.0.5
- @angular/router: ^18.0.5

**Build Tools:**
- @angular-builders/custom-webpack: ^18.0.0
- @angular-devkit/build-angular: ^18.0.6
- @angular/compiler-cli: ^18.0.5
- @ngtools/webpack: ^18.0.6

**Third-Party Libraries (Critical):**
- DevExtreme: ^24.1.3
- DevExtreme Angular: ^24.1.3
- UI Router: ^14.0.0 (@uirouter/angular)
- TinyMCE Angular: ^8.0.1
- NgBootstrap: ^18.0.0
- jQuery: ^3.7.1

### Configuration Analysis

**Angular.json Configuration:**
- Project name: tipiframe
- Schema version: Angular CLI standard
- Builder: @angular-devkit/build-angular:browser
- Source root: src
- Main entry: src/sm_client/main.ts
- Assets include TinyMCE plugins and custom assets
- Optimization disabled for production (optimization: false)
- Large bundle size limits (400MB max)

**TypeScript Configuration:**
- Target: ES2022
- Module: ESNext
- Strict mode: DISABLED (all strict flags are false)
- Decorators: Enabled (legacy support)
- Root directory: ./src
- Custom path mappings for legacy jQuery/Globalize
- Library support: ESNext + DOM
- Skip lib check: true

### Project Structure Insights
- Custom source location: `src/sm_client/` (not standard Angular src/)
- Multiple entry points: index.spa.html, login.html, home.html
- Heavy use of legacy jQuery and Globalize
- DevExtreme integration for UI components
- TinyMCE rich text editor integration
- Custom webpack configuration with @angular-builders/custom-webpack

### Potential Migration Challenges

**High Risk Areas:**
1. **Strict Mode Disabled**: TypeScript strict mode completely disabled, may cause issues with Angular 20
2. **Custom Source Structure**: Non-standard src/sm_client directory structure
3. **Legacy Dependencies**: Heavy reliance on jQuery and older Angular patterns
4. **DevExtreme Compatibility**: Need to verify Angular 20 compatibility
5. **Custom Webpack Config**: May need updates for Angular 20 builders

**Medium Risk Areas:**
1. UI Router compatibility with Angular 20
2. TinyMCE integration updates
3. Large bundle sizes may need optimization
4. ES2022 target may need adjustment

**Low Risk Areas:**
1. Node.js version is current (20.15.0)
2. Most Angular packages are recent 18.x versions
3. TypeScript 5.4.5 is relatively recent

## Recommended Upgrade Strategy

1. **Pre-upgrade**: Backup current state
2. **TypeScript First**: Upgrade to 5.8.2 before Angular
3. **Dependencies**: Update compatible libraries first
4. **Angular Core**: Upgrade Angular packages systematically
5. **Testing**: Extensive build and functionality testing
6. **Configuration**: Update build configurations last

## Files Requiring Attention
- package.json (dependencies)
- angular.json (schema and builder updates)
- tsconfig.json (compiler options review)
- Custom webpack configurations
- Asset pipeline for TinyMCE and DevExtreme