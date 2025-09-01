#!/usr/bin/env node

/**
 * Agent 4: Final GoToState Cleanup
 * 
 * This script handles the final remaining goToState() calls including complex expressions
 */

const fs = require('fs');
const path = require('path');

const CLIENT_ROOT = './code/client/src/sm_client/app';

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changesMade = 0;
    const originalContent = content;
    
    // Pattern 1: Handle any remaining .goToState( calls regardless of object
    const goToStatePattern = /([a-zA-Z_$][a-zA-Z0-9_$.]*)\.goToState\s*\(/g;
    const matches = [...content.matchAll(goToStatePattern)];
    
    if (matches.length > 0) {
        console.log(`🔄 Processing ${path.relative('.', filePath)} - ${matches.length} calls found`);
        
        // Ensure Router is imported and injected
        if (!content.includes("import { Router") && !content.includes("Router,")) {
            const angularRouterImportMatch = content.match(/import\s*{([^}]+)}\s*from\s*['"]@angular\/router['"];?/);
            if (angularRouterImportMatch) {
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
                // Find a good place to add Router import
                const importLines = content.split('\n');
                let insertIndex = -1;
                
                for (let i = 0; i < importLines.length; i++) {
                    if (importLines[i].includes("import") && importLines[i].includes("@angular")) {
                        insertIndex = i + 1;
                    }
                }
                
                if (insertIndex !== -1) {
                    importLines.splice(insertIndex, 0, "import { Router } from '@angular/router';");
                    content = importLines.join('\n');
                    changesMade++;
                }
            }
        }
        
        // Ensure Router is in constructor if it's a component
        if (content.includes('constructor') && !content.includes('router:') && !content.includes('Router')) {
            const constructorMatch = content.match(/constructor\s*\(([^)]*)\)/s);
            if (constructorMatch) {
                const params = constructorMatch[1].split(',').map(p => p.trim()).filter(p => p && p !== '');
                params.push('private router: Router');
                content = content.replace(
                    /constructor\s*\([^)]*\)/s,
                    `constructor(${params.join(', ')})`
                );
                changesMade++;
            }
        }
        
        // Convert all remaining .goToState calls with comprehensive pattern matching
        content = content.replace(
            /([a-zA-Z_$][a-zA-Z0-9_$.]*)\.goToState\s*\(\s*([^)]+?)\s*\)/g,
            (match, obj, args) => {
                changesMade++;
                
                // Parse arguments more carefully
                const argParts = [];
                let currentArg = '';
                let parenCount = 0;
                let inString = false;
                let stringChar = '';
                
                for (let i = 0; i < args.length; i++) {
                    const char = args[i];
                    
                    if (!inString && (char === '"' || char === "'")) {
                        inString = true;
                        stringChar = char;
                    } else if (inString && char === stringChar && args[i-1] !== '\\') {
                        inString = false;
                    } else if (!inString && char === '(') {
                        parenCount++;
                    } else if (!inString && char === ')') {
                        parenCount--;
                    } else if (!inString && char === ',' && parenCount === 0) {
                        argParts.push(currentArg.trim());
                        currentArg = '';
                        continue;
                    }
                    
                    currentArg += char;
                }
                
                if (currentArg.trim()) {
                    argParts.push(currentArg.trim());
                }
                
                const [state, params, options] = argParts;
                
                console.log(`  📝 Converting: ${state}`);
                
                // Determine if we need NavigationService for state resolution
                const useNavigationService = !state.match(/^['"][^'"]*['"]$/);
                
                let navigationCall;
                if (useNavigationService) {
                    // Use NavigationService to resolve state to route
                    navigationCall = `this.router.navigate([this.navigationService.getRouteForState(${state})]`;
                } else {
                    // Direct navigation to literal route
                    navigationCall = `this.router.navigate([${state}]`;
                }
                
                // Handle parameters and options
                if (params && params !== '{}' && params !== 'null' && params !== 'undefined') {
                    navigationCall += `, { queryParams: ${params} }`;
                }
                
                navigationCall += ')';
                
                // Handle reload option
                if (options && (options.includes('reload') || options.includes("'reload'") || options.includes('"reload"'))) {
                    navigationCall += '.then(() => window.location.reload())';
                }
                
                return navigationCall;
            }
        );
    }
    
    if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`  ✅ Made ${changesMade} changes`);
        return changesMade;
    }
    
    return 0;
}

// Find and process all files
function main() {
    console.log('🚀 Final GoToState Cleanup...\n');
    
    const allFiles = [];
    
    function findAllFiles(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                findAllFiles(fullPath);
            } else if ((item.endsWith('.ts') || item.endsWith('.js')) && !item.endsWith('.d.ts')) {
                try {
                    const content = fs.readFileSync(fullPath, 'utf8');
                    if (content.includes('.goToState(')) {
                        allFiles.push(fullPath);
                    }
                } catch (error) {
                    // Skip files that can't be read
                }
            }
        }
    }
    
    findAllFiles(CLIENT_ROOT);
    
    console.log(`📁 Found ${allFiles.length} files with .goToState calls`);
    
    let totalChanges = 0;
    let filesModified = 0;
    
    for (const filePath of allFiles) {
        const changes = processFile(filePath);
        if (changes > 0) {
            totalChanges += changes;
            filesModified++;
        }
    }
    
    console.log('\n🎯 Final Results:');
    console.log(`✅ Files processed: ${allFiles.length}`);
    console.log(`✅ Files modified: ${filesModified}`);  
    console.log(`✅ Total changes: ${totalChanges}`);
    
    // Final verification
    console.log('\n🔍 Final verification...');
    let remainingCalls = 0;
    
    function countRemaining(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                countRemaining(fullPath);
            } else if ((item.endsWith('.ts') || item.endsWith('.js')) && !item.endsWith('.d.ts')) {
                try {
                    const content = fs.readFileSync(fullPath, 'utf8');
                    const matches = content.match(/\.goToState\(/g);
                    if (matches) {
                        remainingCalls += matches.length;
                        console.log(`⚠️ ${matches.length} calls remaining in ${path.relative('.', fullPath)}`);
                    }
                } catch (error) {
                    // Skip files that can't be read
                }
            }
        }
    }
    
    countRemaining(CLIENT_ROOT);
    
    const finalReport = {
        timestamp: new Date().toISOString(),
        finalProcessedFiles: allFiles.length,
        finalFilesModified: filesModified,
        finalTotalChanges: totalChanges,
        finalRemainingCalls: remainingCalls,
        missionComplete: remainingCalls === 0
    };
    
    fs.writeFileSync('./final_cleanup_report.json', JSON.stringify(finalReport, null, 2));
    
    if (remainingCalls === 0) {
        console.log('\n🎉 MISSION COMPLETE: All .goToState() calls converted to Angular Router!');
    } else {
        console.log(`\n📝 ${remainingCalls} calls may need manual review`);
    }
}

if (require.main === module) {
    main();
}