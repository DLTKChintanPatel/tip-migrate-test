# NG8002 Error Fix Automation Scripts

This collection of scripts systematically fixes NG8002 errors across hundreds of Angular standalone components by automatically analyzing templates and adding the required imports.

## 🎯 What These Scripts Fix

The scripts identify and fix the following common NG8002 error patterns:

### 1. **FormsModule Fixes**
- Components using `[(ngModel)]`, `ngModel=`, or `(ngModelChange)`
- Adds `FormsModule` import from `@angular/forms`

### 2. **CommonModule Fixes**  
- Components using `*ngFor`, `*ngIf`, `[ngClass]`, `[ngStyle]`, pipes
- Adds `CommonModule` import from `@angular/common`

### 3. **Router Component Fixes**
- Components using `<router-outlet>`, `[routerLink]`, `routerLinkActive`
- Adds `RouterOutlet`, `RouterLink`, `RouterLinkActive` from `@angular/router`

### 4. **DevExtreme Module Fixes**
- Components using `<dx-*>` elements (data-grid, button, text-box, etc.)
- Adds appropriate DevExtreme module imports

### 5. **Custom TIP Component Fixes**
- Components using `<tip-*>` elements
- Adds corresponding component imports with smart name resolution

## 📁 Script Files

| Script | Purpose | Usage |
|--------|---------|--------|
| `test-ng8002-fix.js` | Test on a few components first | **Start here** |
| `fix-ng8002-advanced.js` | Full automation script | Main script |
| `fix-ng8002-errors.js` | Basic version | Alternative |
| `rollback-ng8002-fix.js` | Restore from backup | Emergency rollback |

## 🚀 Quick Start

### Step 1: Test First (Recommended)
```bash
# Install dependencies
npm install glob --save-dev

# Test on just a few components
node test-ng8002-fix.js
```

### Step 2: Review Test Results
- Check the modified files manually
- Run `npm run build` to verify no new errors
- If satisfied, proceed to full fix

### Step 3: Run Full Fix
```bash
# Run on all standalone components
node fix-ng8002-advanced.js
```

### Step 4: Verify Results
```bash
# Build and check for remaining errors
npm run build

# Run tests
npm test

# Commit if everything works
git add .
git commit -m "Fix NG8002 errors with automated import resolution"
```

## 🛡️ Safety Features

### Automatic Backups
- Every script creates timestamped backups before making changes
- Backup directories: `./backup-ng8002-YYYY-MM-DD-HH-MM-SS/`
- **Files are never modified without backup**

### Rollback Capability
```bash
# If something goes wrong, restore everything:
node rollback-ng8002-fix.js
```

### Incremental Processing
- Scripts process components one at a time
- Detailed logging shows exactly what's happening
- Errors in one file don't stop the entire process

## 📊 Example Output

```
🚀 ADVANCED NG8002 ERROR FIX AUTOMATION
==========================================

ℹ️ [10:30:15] Creating backup directory...
ℹ️ [10:30:15] Scanning for standalone components...
ℹ️ [10:30:16] Found 847 standalone components

🔄 Starting to process 847 components...

ℹ️ [10:30:16] Processing: src/app/components/massDocReassignment/massDocReassignmentQuery.component.ts
📦 [10:30:16] Required imports: FormsModule, CommonModule, LoginIdFindFormComponent
✅ [10:30:16] Fixed massDocReassignmentQuery.component.ts successfully

ℹ️ [10:30:16] Processing: src/app/components/tip-gantt/tip-gantt.component.ts
📦 [10:30:16] Required imports: CommonModule, DxGanttModule
✅ [10:30:16] Fixed tip-gantt.component.ts successfully

...

🎯 NG8002 FIX AUTOMATION - DETAILED REPORT
============================================

📊 STATISTICS:
   Total Files Processed: 847
   Files Successfully Fixed: 623
   Errors Encountered: 3
   Total Imports Added: 1,247

🔧 BREAKDOWN BY CATEGORY:
   FormsModule Fixes: 234
   CommonModule Fixes: 445
   Router Component Fixes: 67
   DevExtreme Fixes: 156
   Custom Component Fixes: 345
```

## 🔧 How It Works

### 1. **Component Discovery**
- Scans `src/**/*.component.ts` for `standalone: true`
- Filters out node_modules, dist, and backup directories

### 2. **Template Analysis**
- Finds template files via `templateUrl` or inline `template`
- Uses regex patterns to identify required imports
- Maps HTML elements to required Angular/DevExtreme modules

### 3. **Smart Import Resolution**
- Parses existing imports to avoid duplicates
- Groups imports by module for cleaner code
- Updates both import statements AND the `imports` array

### 4. **Safe File Updates**
- Creates backup before any modifications
- Preserves existing code formatting where possible
- Only modifies files that actually need changes

## 🎯 Supported Patterns

### Forms Module Triggers
```html
[(ngModel)]="value"
ngModel="value"  
(ngModelChange)="handler()"
<form>...</form>
```

### Common Module Triggers
```html
*ngFor="let item of items"
*ngIf="condition"
[ngClass]="classes"
[ngStyle]="styles"
{{ value | pipe }}
```

### Router Triggers
```html
<router-outlet></router-outlet>
[routerLink]="['/path']"
routerLinkActive="active"
```

### DevExtreme Triggers
```html
<dx-data-grid>
<dx-button>
<dx-text-box>
<!-- ... and many more dx-* components -->
```

### Custom Component Mapping
```html
<tip-gantt> → TipGanttComponent
<tip-attachment-bar> → TipAttachmentBarComponent
<tip-nav-bar> → TipNavBarComponent
<!-- Automatically handles kebab-case to PascalCase conversion -->
```

## ⚠️ Limitations & Notes

### What It Doesn't Handle
- **Complex custom components** not following naming conventions
- **Components with missing template files**
- **Circular dependencies** (rare but possible)
- **Components requiring specific constructor injection**

### Manual Review Recommended For
- Components with complex inheritance
- Components with unusual template patterns
- Components using dynamic imports or lazy loading

## 🐛 Troubleshooting

### "No standalone components found"
- Ensure you're running from the correct directory
- Check that components actually have `standalone: true`
- Verify paths in glob patterns match your project structure

### "Template file not found"
- Some components might have incorrect `templateUrl` paths
- Check for typos in template file references
- Ensure template files exist and are accessible

### Build errors after running
- Check the detailed error messages for specific issues
- Some components might need additional imports not detected
- Use `npm run build -- --verbose` for detailed error info

### Import conflicts
- Rare, but may occur with complex existing import structures
- Check specific files mentioned in build errors
- May need manual adjustment of import order

## 🎯 Next Steps After Running

1. **Build Verification**
   ```bash
   npm run build
   ```

2. **Test Verification**
   ```bash
   npm test
   ```

3. **Runtime Verification**
   - Start your dev server
   - Test critical user flows
   - Check browser console for errors

4. **Performance Check**
   - Monitor bundle size changes
   - Verify no unnecessary imports were added

## 📞 Support

If you encounter issues:

1. **Check the backup directory** - all original files are preserved
2. **Use the rollback script** - `node rollback-ng8002-fix.js`  
3. **Review the detailed logs** - all operations are logged
4. **Manual inspection** - check specific files that had errors

---

**Remember**: These scripts are powerful automation tools, but always review changes and test thoroughly before committing to production! 🚀