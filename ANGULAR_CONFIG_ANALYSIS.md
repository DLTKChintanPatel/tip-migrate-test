# Angular.json Analysis for Angular 20 Compatibility

**Generated:** 2025-08-16
**Current Angular:** 18.0.5
**Target Angular:** 20.x

## Current Angular.json Configuration

### Schema Version
- **Current Schema:** "./node_modules/@angular/cli/lib/config/schema.json"
- **Version:** 1
- **Status:** Will need update for Angular 20

### Project Configuration
- **Project Name:** tipiframe
- **Project Type:** application
- **Source Root:** src
- **Prefix:** (empty)

### Build Configuration Analysis

#### Builder Information
- **Main Builder:** @angular-devkit/build-angular:browser
- **Status:** ✅ Compatible with Angular 20
- **Custom Webpack:** @angular-builders/custom-webpack:browser
- **Version:** 18.0.0 → Will need update to latest

#### Build Options
- **Output Path:** dist/tipiframe
- **Base Href:** /TipQAWeb/views/
- **Index:** src/sm_client/index.spa.html
- **Main:** src/sm_client/main.ts
- **Polyfills:** src/sm_client/polyfills.ts
- **TS Config:** tsconfig.json

#### Asset Configuration
- **Complex Asset Setup:** 10+ asset configurations
- **TinyMCE Assets:** Specific handling for TinyMCE plugins, themes, skins
- **Static Assets:** Images, fonts, styles, scripts, clock_assets
- **Status:** ✅ Asset configuration should be compatible

#### Style Configuration
- **Bootstrap CSS:** Custom bootstrap.css
- **DevExtreme Theme:** devExTheme.css
- **Gantt CSS:** devexpress-gantt/dist/dx-gantt.css
- **jQuery UI:** jquery-ui.css
- **Custom SCSS:** app.scss
- **Status:** ✅ Should be compatible

#### Script Configuration
- **TinyMCE:** tinymce.min.js preloaded
- **Status:** ✅ Should be compatible

#### CommonJS Dependencies
- **Allowed Dependencies:** lodash, panzoom, stompjs, exceljs, tesseract.js, qrcode, raf, file-saver
- **Status:** ✅ Should be compatible

### Build Configurations

#### Production Configuration
- **Optimization:** false (⚠️ Unusual - typically true)
- **Output Hashing:** all
- **File Replacements:** environment.ts → environment.prod.ts
- **Budgets:** Very high (400MB initial, 400MB component styles)
- **Status:** ⚠️ May need review for Angular 20

#### Development Configuration
- **Build Optimizer:** false
- **Optimization:** false
- **Vendor Chunk:** true
- **Extract Licenses:** false
- **Source Map:** true
- **Named Chunks:** true
- **Additional Assets:** sfe/ directory
- **Status:** ✅ Should be compatible

### Serve Configuration
- **Builder:** @angular-devkit/build-angular:dev-server
- **Default Port:** 3000
- **Open Browser:** true
- **Status:** ✅ Should be compatible

### Test Configuration
- **Builder:** @angular-devkit/build-angular:karma
- **Main:** src/test.ts
- **Polyfills:** src/polyfills.ts
- **Karma Config:** karma.conf.js
- **Status:** ✅ Should be compatible

### Lint Configuration
- **Builder:** @angular-eslint/builder:lint
- **File Patterns:** src/**/*.ts, src/**/*.html
- **Status:** ✅ Should be compatible

## Angular 20 Compatibility Assessment

### ✅ Compatible Elements
- Basic project structure
- Asset configuration patterns
- Build target configurations
- Serve configuration
- Test configuration
- Lint configuration

### ⚠️ Areas Requiring Attention
- **Schema Reference:** May need update to Angular 20 schema
- **Builder Versions:** @angular-builders/custom-webpack needs update
- **Bundle Budgets:** Extremely high limits may indicate performance issues
- **Optimization Settings:** Production optimization disabled is unusual

### 🔧 Required Updates for Angular 20

#### 1. Schema Update
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1
}
```
**Action:** Verify schema is automatically updated with Angular CLI 20

#### 2. Builder Updates
- Update @angular-builders/custom-webpack to latest version
- Verify custom webpack configuration compatibility

#### 3. Dependency Updates
- Update all @angular-devkit packages to 20.x
- Update @angular packages to 20.x

#### 4. Configuration Review
- Review optimization settings for production
- Consider enabling optimization for better performance
- Review bundle budget limits

## Known Angular 20 Changes

### Deprecated Features (to watch for)
- Check for any usage of deprecated APIs
- Review custom webpack configuration for deprecated options
- Verify all asset patterns are still supported

### New Features Available
- Improved performance optimizations
- Better bundle analysis
- Enhanced development server

## Risk Assessment

### Low Risk
- ✅ Standard Angular project structure
- ✅ Standard asset configurations
- ✅ Standard build patterns

### Medium Risk
- ⚠️ Custom webpack configuration
- ⚠️ Complex asset setup with TinyMCE
- ⚠️ High bundle size limits

### Mitigation Strategy
1. **Backup First:** Use backup-and-rollback.sh before changes
2. **Incremental Testing:** Test build after each configuration update
3. **Custom Webpack Review:** Verify webpack.config.js compatibility
4. **Asset Verification:** Ensure all assets still load correctly

## Update Checklist

### Pre-Update
- [ ] Create backup with backup-and-rollback.sh
- [ ] Document current working state
- [ ] Verify custom webpack configuration

### During Update
- [ ] Update Angular CLI and packages
- [ ] Update @angular-builders/custom-webpack
- [ ] Test build process
- [ ] Verify asset loading

### Post-Update
- [ ] Full build test (development and production)
- [ ] Asset loading verification
- [ ] Custom webpack functionality test
- [ ] Performance baseline comparison

## Emergency Procedures

### If Build Fails
1. Check error messages for deprecated options
2. Review custom webpack configuration
3. Verify all asset paths are correct
4. Use rollback script if necessary

### If Assets Don't Load
1. Check TinyMCE asset configuration
2. Verify font and image paths
3. Check clock_assets and sfe directories
4. Review baseHref setting

## Conclusion
The angular.json configuration is well-structured and should be largely compatible with Angular 20. The main areas of concern are the custom webpack setup and the disabled optimization settings in production.