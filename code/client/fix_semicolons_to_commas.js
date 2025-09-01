#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function fixSemicolonsToCommas(content) {
    let fixed = content;
    let changes = 0;
    
    // Fix @Component decorators - semicolons should be commas between properties
    const componentDecoratorRegex = /@Component\(\s*\{([^}]*)\}\s*\)/gs;
    const componentMatches = content.match(componentDecoratorRegex);
    
    if (componentMatches) {
        componentMatches.forEach(decorator => {
            let fixedDecorator = decorator;
            
            // Fix semicolons to commas between component properties
            fixedDecorator = fixedDecorator.replace(
                /(selector:\s*['"'][^'"]*['"];)(\s*\r?\n\s*)(template|templateUrl)/g,
                'selector: $1,$2$3'
            ).replace(
                /(templateUrl:\s*['"'][^'"]*['"];)(\s*\r?\n\s*)(selector|standalone)/g,
                'templateUrl: $1,$2$3'
            ).replace(
                /(standalone:\s*(?:true|false);)(\s*\r?\n\s*)(imports|selector)/g,
                'standalone: $1,$2$3'
            );
            
            // More specific fixes for @Component properties
            fixedDecorator = fixedDecorator.replace(/selector:\s*['"']([^'"]*)['"'];/g, "selector: '$1',");
            fixedDecorator = fixedDecorator.replace(/templateUrl:\s*['"']([^'"]*)['"'];/g, "templateUrl: '$1',");
            fixedDecorator = fixedDecorator.replace(/standalone:\s*(true|false);/g, 'standalone: $1,');
            
            if (fixedDecorator !== decorator) {
                fixed = fixed.replace(decorator, fixedDecorator);
                changes++;
            }
        });
    }
    
    // Fix object literal syntax - semicolons should be commas between properties
    const objectLiteralRegex = /export const \w+ = \{([^}]*)\}/gs;
    const objectMatches = content.match(objectLiteralRegex);
    
    if (objectMatches) {
        objectMatches.forEach(obj => {
            let fixedObj = obj;
            
            // Fix semicolons to commas in object properties
            fixedObj = fixedObj.replace(
                /(\w+:\s*[^;,\r\n]+);(?=\s*\r?\n\s*\w+:)/g,
                '$1,'
            );
            
            if (fixedObj !== obj) {
                fixed = fixed.replace(obj, fixedObj);
                changes++;
            }
        });
    }
    
    // Fix Route object properties
    const routeObjectRegex = /\{\s*path:\s*['"'][^'"]*['"];\s*(?:[^}]*)\}/gs;
    const routeMatches = content.match(routeObjectRegex);
    
    if (routeMatches) {
        routeMatches.forEach(route => {
            let fixedRoute = route;
            
            // Fix semicolons to commas in route object properties
            fixedRoute = fixedRoute.replace(/path:\s*(['"'][^'"]*['"]);\s*/g, 'path: $1, ');
            fixedRoute = fixedRoute.replace(/redirectTo:\s*(['"'][^'"]*['"]);\s*/g, 'redirectTo: $1, ');
            fixedRoute = fixedRoute.replace(/pathMatch:\s*(['"'][^'"]*['"]);\s*/g, 'pathMatch: $1, ');
            fixedRoute = fixedRoute.replace(/loadComponent:\s*([^;]+);\s*/g, 'loadComponent: $1, ');
            fixedRoute = fixedRoute.replace(/canActivate:\s*([^;]+);\s*/g, 'canActivate: $1, ');
            
            if (fixedRoute !== route) {
                fixed = fixed.replace(route, fixedRoute);
                changes++;
            }
        });
    }
    
    return { content: fixed, changes };
}

// Get specific files that have these issues
const problematicFiles = [
    'src/sm_client/app/app-routing.module.ts',
    'src/sm_client/app/app-shell/app-shell.component.ts', 
    'src/sm_client/app/app-state/app-state.component.ts',
    'src/environments/environment.ts',
    'src/environments/environment.prod.ts',
    'src/sm_client/app/app-state/app.state.ts'
];

console.log('Fixing semicolons to commas in object literals and component decorators...');

let totalChanges = 0;
let filesChanged = 0;

problematicFiles.forEach(relativePath => {
    const fullPath = path.resolve(relativePath);
    if (fs.existsSync(fullPath)) {
        try {
            console.log(`Processing: ${relativePath}`);
            const content = fs.readFileSync(fullPath, 'utf8');
            const result = fixSemicolonsToCommas(content);
            
            if (result.changes > 0) {
                fs.writeFileSync(fullPath, result.content, 'utf8');
                totalChanges += result.changes;
                filesChanged++;
                console.log(`  Fixed ${result.changes} issues`);
            } else {
                console.log(`  No changes needed`);
            }
        } catch (error) {
            console.error(`Error processing ${fullPath}:`, error.message);
        }
    } else {
        console.log(`File not found: ${relativePath}`);
    }
});

console.log(`\nFixed ${totalChanges} semicolon-to-comma issues in ${filesChanged} files`);

// Check error count
console.log('Running TypeScript check...');
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}