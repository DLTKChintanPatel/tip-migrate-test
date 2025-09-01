#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function finalCommaFix(content) {
    let fixed = content;
    let changes = 0;
    
    // REMOVE bad commas first
    
    // Remove commas after class property declarations
    // Pattern: "property: type;," -> "property: type;"
    const beforeFix1 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,]+);,$/gm, '$1;');
    if (fixed !== beforeFix1) changes++;
    
    // Remove commas after type declarations without semicolon
    const beforeFix2 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,]+),$/gm, '$1');
    if (fixed !== beforeFix2) changes++;
    
    // ADD necessary commas only where required
    
    // Fix object literals in specific contexts (like @Component decorator)
    const componentDecoratorRegex = /@Component\(\s*\{([^}]*)\}\s*\)/gs;
    const componentMatches = content.match(componentDecoratorRegex);
    
    if (componentMatches) {
        componentMatches.forEach(decorator => {
            let fixedDecorator = decorator;
            
            // Only fix specific known patterns in @Component
            // selector, templateUrl, standalone, imports need commas between them
            
            // Fix missing comma after selector when followed by templateUrl
            fixedDecorator = fixedDecorator.replace(
                /(selector:\s*['"'][^'"]*['"])\s*(\r?\n\s*templateUrl:)/g,
                '$1,$2'
            );
            
            // Fix missing comma after templateUrl when followed by standalone
            fixedDecorator = fixedDecorator.replace(
                /(templateUrl:\s*['"'][^'"]*['"])\s*(\r?\n\s*standalone:)/g,
                '$1,$2'
            );
            
            // Fix missing comma after standalone when followed by imports
            fixedDecorator = fixedDecorator.replace(
                /(standalone:\s*(?:true|false))\s*(\r?\n\s*imports:)/g,
                '$1,$2'
            );
            
            if (fixedDecorator !== decorator) {
                fixed = fixed.replace(decorator, fixedDecorator);
                changes++;
            }
        });
    }
    
    // Fix object properties that actually need commas (limited scope)
    // Only fix in specific object contexts (like route configurations)
    const routesArrayRegex = /export const routes: Routes = \[[^\]]*\]/gs;
    const routesMatches = content.match(routesArrayRegex);
    
    if (routesMatches) {
        routesMatches.forEach(routesArray => {
            let fixedRoutes = routesArray;
            
            // Fix missing comma between route objects
            fixedRoutes = fixedRoutes.replace(/}\s*(\r?\n\s*{)/g, '},$1');
            
            // Fix missing comma after path property when followed by another property
            fixedRoutes = fixedRoutes.replace(
                /(path:\s*['"'][^'"]*['"])\s*(\r?\n\s*(?:redirectTo|loadComponent|loadChildren|canActivate):)/g,
                '$1,$2'
            );
            
            // Fix missing comma after redirectTo when followed by pathMatch
            fixedRoutes = fixedRoutes.replace(
                /(redirectTo:\s*['"'][^'"]*['"])\s*(\r?\n\s*pathMatch:)/g,
                '$1,$2'
            );
            
            if (fixedRoutes !== routesArray) {
                fixed = fixed.replace(routesArray, fixedRoutes);
                changes++;
            }
        });
    }
    
    return { content: fixed, changes };
}

function processErrorFiles() {
    // Get files with specific comma errors
    let errorFiles = [];
    try {
        const output = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | grep "TS1005.*\',\' expected"', { encoding: 'utf8' });
        const errorLines = output.split('\n').filter(line => line.trim());
        const files = new Set();
        
        errorLines.forEach(line => {
            const match = line.match(/^([^(]+)\(/);
            if (match) {
                files.add(match[1]);
            }
        });
        
        errorFiles = Array.from(files);
    } catch (error) {
        // If we can't get error files, process core files
        errorFiles = [
            'src/sm_client/app/app-routing.module.ts',
            'src/sm_client/app/app-shell/app-shell.component.ts',
            'src/sm_client/app/app-state/app-state.module.ts'
        ];
    }
    
    console.log(`Processing ${errorFiles.length} files with comma errors`);
    
    let totalChanges = 0;
    let filesChanged = 0;
    
    errorFiles.forEach(relativePath => {
        const fullPath = path.resolve(relativePath);
        if (fs.existsSync(fullPath)) {
            try {
                const content = fs.readFileSync(fullPath, 'utf8');
                const result = finalCommaFix(content);
                
                if (result.changes > 0) {
                    fs.writeFileSync(fullPath, result.content, 'utf8');
                    totalChanges += result.changes;
                    filesChanged++;
                    console.log(`Fixed ${result.changes} issues in ${relativePath}`);
                }
            } catch (error) {
                console.error(`Error processing ${fullPath}:`, error.message);
            }
        }
    });
    
    console.log(`\nFixed ${totalChanges} issues in ${filesChanged} files`);
    
    // Final error check
    try {
        const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
        console.log(`Current error count: ${result.trim()}`);
    } catch (error) {
        console.error('Error running TypeScript check:', error.message);
    }
}

console.log('Starting final targeted comma fixes...');
processErrorFiles();