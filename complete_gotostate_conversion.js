#!/usr/bin/env node

/**
 * Agent 4: Complete GoToState Conversion
 * 
 * This script handles the remaining goToState() calls that need more sophisticated conversion
 */

const fs = require('fs');
const path = require('path');

const CLIENT_ROOT = './code/client/src/sm_client/app';

// Load state mappings from NavigationService
function loadStateMappings() {
    console.log('📋 Loading state mappings from NavigationService...');
    
    try {
        const navigationServicePath = path.join(CLIENT_ROOT, 'services/navigation.service.ts');
        const navigationServiceContent = fs.readFileSync(navigationServicePath, 'utf8');
        
        // Extract the complete stateToRouteMap
        const stateMapStart = navigationServiceContent.indexOf('private readonly stateToRouteMap');
        const stateMapEnd = navigationServiceContent.indexOf('};', stateMapStart) + 2;
        const stateMapSection = navigationServiceContent.substring(stateMapStart, stateMapEnd);
        
        const mappings = {};
        
        // Parse all state mappings
        const regex = /['"]([^'"]+)['"]:\s*['"]([^'"]+)['"]/g;
        let match;
        while ((match = regex.exec(stateMapSection)) !== null) {
            mappings[match[1]] = match[2];
        }
        
        console.log(`✅ Loaded ${Object.keys(mappings).length} state mappings`);
        return mappings;
    } catch (error) {
        console.error('❌ Error loading state mappings:', error.message);
        return {};
    }
}

// Find all files with remaining goToState calls
function findFilesWithGoToState() {
    console.log('🔍 Finding files with remaining goToState() calls...');
    
    const filesWithGoToState = [];
    
    function scanDirectory(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.endsWith('.ts') || item.endsWith('.js')) {
                try {
                    const content = fs.readFileSync(fullPath, 'utf8');
                    if (content.includes('.goToState(')) {
                        filesWithGoToState.push(fullPath);
                    }
                } catch (error) {
                    // Skip files that can't be read
                }
            }
        }
    }
    
    if (fs.existsSync(CLIENT_ROOT)) {
        scanDirectory(CLIENT_ROOT);
    }
    
    console.log(`✅ Found ${filesWithGoToState.length} files with remaining goToState() calls`);
    return filesWithGoToState;
}

// Advanced conversion for complex goToState patterns
function convertComplexGoToState(filePath, stateMappings) {
    console.log(`🔄 Converting ${path.relative('.', filePath)}...`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    let changesMade = 0;
    const originalContent = content;
    
    // Ensure Router is imported
    if (!content.includes("import { Router") && !content.includes("Router,")) {
        const angularRouterImportMatch = content.match(/import\s*{([^}]+)}\s*from\s*['"]@angular\/router['"];?/);
        if (angularRouterImportMatch) {
            // Add Router to existing import
            const imports = angularRouterImportMatch[1].split(',').map(imp => imp.trim());
            if (!imports.includes('Router')) {
                imports.push('Router');
                content = content.replace(
                    /import\s*{[^}]+}\s*from\s*['"]@angular\/router['"];?/,
                    `import { ${imports.join(', ')} } from '@angular/router';`
                );
                changesMade++;
            }
        } else {
            // Add new Router import after other Angular imports
            const lastAngularImport = content.lastIndexOf("from '@angular/");
            if (lastAngularImport !== -1) {
                const nextLinePos = content.indexOf('\n', lastAngularImport) + 1;
                content = content.slice(0, nextLinePos) + 
                         "import { Router } from '@angular/router';\n" +
                         content.slice(nextLinePos);
                changesMade++;
            }
        }
    }
    
    // Ensure Router is injected in constructor
    const constructorMatch = content.match(/constructor\s*\([^)]*\)/s);
    if (constructorMatch && !constructorMatch[0].includes('router:') && !constructorMatch[0].includes('Router')) {
        content = content.replace(
            /constructor\s*\(([^)]*)\)/s,
            (match, params) => {
                const paramList = params.split(',').map(p => p.trim()).filter(p => p && p !== '');
                paramList.push('private router: Router');
                return `constructor(${paramList.join(', ')})`;
            }
        );
        changesMade++;
    }
    
    // Convert all remaining goToState patterns
    const patterns = [
        // Standard pattern: this.navigationService.goToState('state', params)
        /this\.navigationService\.goToState\s*\(\s*['"]([^'"]+)['"](?:\s*,\s*([^)]+?))?\s*\)/g,
        
        // Variable state pattern: this.navigationService.goToState(stateVar, params)
        /this\.navigationService\.goToState\s*\(\s*([a-zA-Z_][a-zA-Z0-9_.]*)\s*(?:\s*,\s*([^)]+?))?\s*\)/g,
        
        // Complex expressions in goToState
        /this\.navigationService\.goToState\s*\(\s*([^,)]+)\s*(?:\s*,\s*([^)]+?))?\s*\)/g
    ];
    
    patterns.forEach((pattern, index) => {
        content = content.replace(pattern, (match, stateOrExpression, params) => {
            changesMade++;
            
            // Handle string literals vs variables/expressions
            let routePath;
            if (stateOrExpression.startsWith("'") || stateOrExpression.startsWith('"')) {
                // String literal - look up in mappings
                const stateName = stateOrExpression.slice(1, -1);
                routePath = stateMappings[stateName] || stateName;
                routePath = `'${routePath}'`;
            } else {
                // Variable or expression - needs runtime resolution
                routePath = `this.navigationService.getRouteForState(${stateOrExpression})`;
            }
            
            console.log(`  📝 Pattern ${index + 1}: Converting ${stateOrExpression}`);
            
            // Handle parameters
            if (params && params.trim() !== '{}' && params.trim() !== '') {
                // Clean up params - remove trailing commas and whitespace
                const cleanParams = params.replace(/,\s*$/, '').trim();
                
                // Check for reload options in the params
                if (cleanParams.includes("'reload'") || cleanParams.includes('"reload"')) {
                    return `this.router.navigate([${routePath}], { queryParams: ${cleanParams} }).then(() => window.location.reload())`;
                }
                return `this.router.navigate([${routePath}], { queryParams: ${cleanParams} })`;
            } else {
                return `this.router.navigate([${routePath}])`;
            }
        });
    });
    
    // Handle special cases with reload options as third parameter
    content = content.replace(
        /this\.navigationService\.goToState\s*\(\s*([^,)]+)\s*,\s*([^,)]+)\s*,\s*([^)]+)\s*\)/g,
        (match, state, params, options) => {
            changesMade++;
            
            let routePath;
            if (state.startsWith("'") || state.startsWith('"')) {
                const stateName = state.slice(1, -1);
                routePath = stateMappings[stateName] || stateName;
                routePath = `'${routePath}'`;
            } else {
                routePath = `this.navigationService.getRouteForState(${state})`;
            }
            
            console.log(`  📝 Special case: Converting ${state} with options`);
            
            if (options.includes('reload')) {
                if (params && params.trim() !== '{}') {
                    return `this.router.navigate([${routePath}], { queryParams: ${params} }).then(() => window.location.reload())`;
                } else {
                    return `this.router.navigate([${routePath}]).then(() => window.location.reload())`;
                }
            } else {
                if (params && params.trim() !== '{}') {
                    return `this.router.navigate([${routePath}], { queryParams: ${params} })`;
                } else {
                    return `this.router.navigate([${routePath}])`;
                }
            }
        }
    );
    
    if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`  ✅ Made ${changesMade} changes to ${path.basename(filePath)}`);
    }
    
    return changesMade;
}

// Add getRouteForState method to NavigationService if not present
function addGetRouteForStateMethod() {
    const navigationServicePath = path.join(CLIENT_ROOT, 'services/navigation.service.ts');
    let content = fs.readFileSync(navigationServicePath, 'utf8');
    
    if (!content.includes('getRouteForState')) {
        console.log('📝 Adding getRouteForState method to NavigationService...');
        
        // Find the end of the class
        const classEnd = content.lastIndexOf('}');
        
        const methodCode = `
  /**
   * Get Angular Router path for a given UI-Router state name
   * @param stateName The UI-Router state name
   * @returns The corresponding Angular Router path
   */
  getRouteForState(stateName: string): string {
    return this.stateToRouteMap[stateName] || stateName;
  }

`;
        
        content = content.slice(0, classEnd) + methodCode + content.slice(classEnd);
        fs.writeFileSync(navigationServicePath, content);
        console.log('✅ Added getRouteForState method to NavigationService');
        return 1;
    }
    
    return 0;
}

// Main conversion process
function main() {
    console.log('🚀 Starting Complete GoToState Conversion...\n');
    
    const stateMappings = loadStateMappings();
    const filesWithGoToState = findFilesWithGoToState();
    
    // Add helper method to NavigationService
    const navigationChanges = addGetRouteForStateMethod();
    
    let totalChanges = navigationChanges;
    let filesModified = navigationChanges > 0 ? 1 : 0;
    
    console.log('\n📝 Converting remaining goToState() calls...\n');
    
    for (const filePath of filesWithGoToState) {
        const changes = convertComplexGoToState(filePath, stateMappings);
        if (changes > 0) {
            totalChanges += changes;
            filesModified++;
        }
    }
    
    console.log('\n📊 Final Conversion Summary:');
    console.log(`✅ Files processed: ${filesWithGoToState.length}`);
    console.log(`✅ Files modified: ${filesModified}`);
    console.log(`✅ Total changes made: ${totalChanges}`);
    
    // Verify no goToState calls remain
    console.log('\n🔍 Verifying conversion completeness...');
    let remainingCalls = 0;
    
    function countRemainingCalls(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                countRemainingCalls(fullPath);
            } else if (item.endsWith('.ts') || item.endsWith('.js')) {
                try {
                    const content = fs.readFileSync(fullPath, 'utf8');
                    const matches = content.match(/\.goToState\(/g);
                    if (matches) {
                        remainingCalls += matches.length;
                        console.log(`⚠️  ${matches.length} remaining calls in ${path.relative('.', fullPath)}`);
                    }
                } catch (error) {
                    // Skip files that can't be read
                }
            }
        }
    }
    
    if (fs.existsSync(CLIENT_ROOT)) {
        countRemainingCalls(CLIENT_ROOT);
    }
    
    // Create final conversion report
    const report = {
        timestamp: new Date().toISOString(),
        totalFilesProcessed: filesWithGoToState.length,
        filesModified: filesModified,
        totalChanges: totalChanges,
        remainingGoToStateCalls: remainingCalls,
        conversionComplete: remainingCalls === 0
    };
    
    fs.writeFileSync('./complete_conversion_report.json', JSON.stringify(report, null, 2));
    
    if (remainingCalls === 0) {
        console.log('\n🎉 SUCCESS: All goToState() calls have been converted to Angular Router!');
    } else {
        console.log(`\n⚠️  ${remainingCalls} goToState() calls still need manual conversion`);
    }
    
    console.log('📋 Final conversion report saved to complete_conversion_report.json');
}

if (require.main === module) {
    main();
}