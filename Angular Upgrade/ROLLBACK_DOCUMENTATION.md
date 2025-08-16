# Angular 20 Upgrade - Rollback Documentation

## Pre-Upgrade Package Versions (Backup Reference)

**Backup Location:** `backup/pre-upgrade-20250815_225814/`

### Core Angular Packages (Current: v18.0.5)
- @angular/cli: ^18.0.6
- @angular/common: ^18.0.5
- @angular/compiler: ^18.0.5
- @angular/core: ^18.0.5
- @angular/elements: ^18.0.5
- @angular/forms: ^18.0.5
- @angular/platform-browser: ^18.0.5
- @angular/platform-browser-dynamic: ^18.0.5
- @angular/router: ^18.0.5
- @angular-devkit/build-angular: ^18.0.6
- @angular/compiler-cli: ^18.0.5
- @ngtools/webpack: ^18.0.6

### TypeScript (Current: v5.4.5)
- typescript: ^5.4.5
- @types/node: ^17.0.31

### Angular Builders
- @angular-builders/custom-webpack: ^18.0.0

### Third-Party Libraries (Current Versions)
- devextreme: ^24.1.3
- devextreme-angular: ^24.1.3
- @uirouter/angular: ^14.0.0
- @uirouter/core: ^6.1.0
- @uirouter/rx: ^1.0.0
- ngx-bootstrap: ^18.0.0
- angular-split: ^13.2.0

### Critical Dependencies
- zone.js: ^0.14.7
- rxjs: ^7.8.1
- reflect-metadata: ^0.1.13
- core-js: ^3.30.0

## Rollback Instructions

### Quick Rollback Command
```bash
# Navigate to client directory
cd "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/agents/agent-production-safety-rollback-agent/code/client"

# Restore backup files
cp ../../backup/pre-upgrade-20250815_225814/package.json ./
cp ../../backup/pre-upgrade-20250815_225814/package-lock.json ./

# Clean and reinstall
rm -rf node_modules
npm install

# Verify rollback
npm list --depth=0
```

### Manual Rollback (if backup files are unavailable)
Refer to the package versions listed above and manually downgrade using:
```bash
npm install package@version
```

## Emergency Rollback Script
See: `rollback-script.sh` (created separately)