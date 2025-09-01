#!/usr/bin/env node

/**
 * Agent 4: Component GoToState Conversion Specialist
 * 
 * This script converts all goToState() calls to Angular Router navigation
 * following Angular 20 best practices.
 */

const fs = require('fs');
const path = require('path');

const CLIENT_ROOT = './code/client/src/sm_client/app/components';
const NAVIGATION_SERVICE_PATH = './code/client/src/sm_client/app/services/navigation.service.ts';

// Load state mappings from NavigationService
function loadStateMappings() {
    console.log('📋 Loading state mappings from NavigationService...');
    
    try {
        const navigationServiceContent = fs.readFileSync(NAVIGATION_SERVICE_PATH, 'utf8');
        const stateToRouteMapMatch = navigationServiceContent.match(
            /private readonly stateToRouteMap[^{]*{([^}]*)}/s
        );
        
        if (!stateToRouteMapMatch) {
            throw new Error('Could not find stateToRouteMap in NavigationService');
        }
        
        const mappingContent = stateToRouteMapMatch[1];
        const mappings = {};
        
        // Parse the mapping object
        const lines = mappingContent.split('\n');
        for (const line of lines) {
            const match = line.match(/['"]([^'"]+)['"]:\s*['"]([^'"]+)['"]/);
            if (match) {
                mappings[match[1]] = match[2];
            }
        }
        
        console.log(`✅ Loaded ${Object.keys(mappings).length} state mappings`);
        return mappings;
    } catch (error) {
        console.error('❌ Error loading state mappings:', error.message);
        return {};
    }
}

// Find all component files with goToState calls
function findComponentsWithGoToState() {
    console.log('🔍 Finding components with goToState() calls...');
    
    const componentFiles = [];
    
    function scanDirectory(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.endsWith('.component.ts') || item.endsWith('.controller.ts')) {
                const content = fs.readFileSync(fullPath, 'utf8');
                if (content.includes('goToState')) {
                    componentFiles.push(fullPath);
                }
            }
        }
    }
    
    if (fs.existsSync(CLIENT_ROOT)) {
        scanDirectory(CLIENT_ROOT);
    }
    
    console.log(`✅ Found ${componentFiles.length} components with goToState() calls`);
    return componentFiles;
}

// Convert goToState calls in a single file
function convertGoToStateInFile(filePath, stateMappings) {
    console.log(`🔄 Converting ${path.basename(filePath)}...`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    let changesMade = 0;
    
    // Check if Router is imported
    const hasRouterImport = content.includes("import { Router") || content.includes("from '@angular/router'");
    
    // Add Router import if missing
    if (!hasRouterImport) {
        const importMatch = content.match(/(import[^;]+from\s+['"]@angular\/router['"];?\n)/);
        if (importMatch) {
            // Update existing Angular router import to include Router
            content = content.replace(
                /import\s*{\s*([^}]+)\s*}\s*from\s*['"]@angular\/router['"];?/,
                (match, imports) => {
                    const importList = imports.split(',').map(imp => imp.trim());
                    if (!importList.includes('Router')) {
                        importList.push('Router');
                    }
                    return `import { ${importList.join(', ')} } from '@angular/router';`;
                }
            );
        } else {
            // Add new Router import after other Angular imports
            const lastAngularImport = content.lastIndexOf("from '@angular/");
            if (lastAngularImport !== -1) {
                const nextLinePos = content.indexOf('\n', lastAngularImport) + 1;
                content = content.slice(0, nextLinePos) + 
                         "import { Router } from '@angular/router';\n" +
                         content.slice(nextLinePos);
            }
        }
        changesMade++;
    }
    
    // Update constructor to inject Router if not already present
    const constructorMatch = content.match(/constructor\([^)]+\)/s);
    if (constructorMatch && !constructorMatch[0].includes('router: Router')) {
        content = content.replace(
            /constructor\(([^)]+)\)/s,
            (match, params) => {
                // Add private router: Router to constructor parameters
                const paramList = params.split(',').map(p => p.trim()).filter(p => p);
                paramList.push('private router: Router');
                return `constructor(${paramList.join(', ')})`;
            }
        );
        changesMade++;
    }
    
    // Convert goToState calls
    const goToStatePattern = /this\.navigationService\.goToState\s*\(\s*['"]([^'"]+)['"](?:\s*,\s*([^)]+))?\s*(?:\s*,\s*([^)]+))?\s*\)/g;
    
    content = content.replace(goToStatePattern, (match, stateName, params, options) => {
        const routePath = stateMappings[stateName] || stateName;
        changesMade++;
        
        console.log(`  📝 Converting: ${stateName} → ${routePath}`);
        
        // Handle parameters
        if (params && params.trim() !== '{}' && params.trim() !== '') {
            // Handle reload option in options parameter
            if (options && options.includes('reload')) {
                return `this.router.navigate(['${routePath}'], { queryParams: ${params}, skipLocationChange: false }).then(() => window.location.reload())`;
            }
            return `this.router.navigate(['${routePath}'], { queryParams: ${params} })`;
        } else {
            // Handle reload option without parameters
            if (options && options.includes('reload')) {
                return `this.router.navigate(['${routePath}']).then(() => window.location.reload())`;
            }
            return `this.router.navigate(['${routePath}'])`;
        }
    });
    
    if (changesMade > 0) {
        fs.writeFileSync(filePath, content);
        console.log(`  ✅ Made ${changesMade} changes to ${path.basename(filePath)}`);
    }
    
    return changesMade;
}

// Main conversion process
function main() {
    console.log('🚀 Starting Component GoToState Conversion...\n');
    
    const stateMappings = loadStateMappings();
    const componentFiles = findComponentsWithGoToState();
    
    let totalChanges = 0;
    let filesModified = 0;
    
    console.log('\n📝 Converting goToState() calls to router.navigate()...\n');
    
    for (const filePath of componentFiles) {
        const changes = convertGoToStateInFile(filePath, stateMappings);
        if (changes > 0) {
            totalChanges += changes;
            filesModified++;
        }
    }
    
    console.log('\n📊 Conversion Summary:');
    console.log(`✅ Files processed: ${componentFiles.length}`);
    console.log(`✅ Files modified: ${filesModified}`);
    console.log(`✅ Total goToState() calls converted: ${totalChanges}`);
    
    // Create conversion report
    const report = {
        timestamp: new Date().toISOString(),
        filesProcessed: componentFiles.length,
        filesModified: filesModified,
        totalConversions: totalChanges,
        stateMappingsUsed: Object.keys(stateMappings).length
    };
    
    fs.writeFileSync('./gotostate_conversion_report.json', JSON.stringify(report, null, 2));
    console.log('📋 Conversion report saved to gotostate_conversion_report.json');
    
    if (totalChanges > 0) {
        console.log('\n🎯 Next steps:');
        console.log('1. Test navigation functionality');
        console.log('2. Verify authentication guards work');
        console.log('3. Check parameter handling');
        console.log('4. Commit changes to git');
    }
}

if (require.main === module) {
    main();
}