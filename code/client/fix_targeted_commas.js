#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Function to fix targeted comma issues
function fixTargetedCommas(content, filePath) {
    let fixed = content;
    let changes = 0;
    
    // Remove unwanted commas that were added after variable declarations
    const unwantedCommasAfterDeclarations = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[a-zA-Z_$][a-zA-Z0-9_$<>.\[\]]*)\s*;,/gm;
    if (unwantedCommasAfterDeclarations.test(fixed)) {
        fixed = fixed.replace(unwantedCommasAfterDeclarations, '$1;');
        changes++;
    }
    
    // Remove commas after constructor call statements
    const unwantedCommasAfterStatements = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\([^)]*\))\s*;,/gm;
    if (unwantedCommasAfterStatements.test(fixed)) {
        fixed = fixed.replace(unwantedCommasAfterStatements, '$1;');
        changes++;
    }
    
    // Remove commas after assignment statements
    const unwantedCommasAfterAssignments = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\.[a-zA-Z_$][a-zA-Z0-9_$]*\s*=\s*[^;]+)\s*;,/gm;
    if (unwantedCommasAfterAssignments.test(fixed)) {
        fixed = fixed.replace(unwantedCommasAfterAssignments, '$1;');
        changes++;
    }
    
    // Fix specific array patterns that need commas
    const lines = fixed.split('\n');
    const fixedLines = [];
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        const trimmedLine = line.trim();
        const nextLine = i < lines.length - 1 ? lines[i + 1].trim() : '';
        
        // Fix missing comma in arrays (Routes, objects, etc.)
        if (trimmedLine === '}' && nextLine && (nextLine.startsWith('{') || nextLine.match(/^path:/))) {
            line = line.replace(/}$/, '},');
            changes++;
        }
        // Fix missing commas in object properties
        else if (trimmedLine.match(/canActivate:\s*\[[^\]]+\]$/) && nextLine && nextLine.match(/^\s*canActivateChild:/)) {
            line = line + ',';
            changes++;
        }
        // Fix missing commas in route objects
        else if (trimmedLine.match(/pathMatch:\s*['"][^'"]+['"]$/) && nextLine && (nextLine.startsWith('}') || nextLine.match(/^\s*[a-zA-Z]/))){
            // Don't add comma if next line closes the object
            if (!nextLine.startsWith('}')) {
                line = line + ',';
                changes++;
            }
        }
        
        fixedLines.push(line);
    }
    
    return { content: fixedLines.join('\n'), changes };
}

// Function to get all TypeScript files that are likely to have comma issues
function getProblematicTsFiles(dir) {
    const problematicPaths = [
        'src/sm_client/app/app-routing.module.ts',
        'src/sm_client/app/app-shell/app-shell.component.ts',
        'src/sm_client/app/app-state/app-state.component.ts',
        'src/sm_client/app/app-state/app-state.module.ts',
        'src/environments/environment.prod.ts',
        'src/environments/environment.ts'
    ];
    
    return problematicPaths.map(p => path.join(dir, p)).filter(p => fs.existsSync(p));
}

// Main execution
console.log('Starting targeted comma fixes...');

const sourceDir = __dirname;
const tsFiles = getProblematicTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} problematic TypeScript files to fix`);

let totalChanges = 0;
let filesChanged = 0;

tsFiles.forEach((filePath) => {
    try {
        console.log(`Processing: ${filePath.replace(__dirname, '.')}`);
        
        const content = fs.readFileSync(filePath, 'utf8');
        const result = fixTargetedCommas(content, filePath);
        
        if (result.changes > 0) {
            fs.writeFileSync(filePath, result.content, 'utf8');
            totalChanges += result.changes;
            filesChanged++;
            console.log(`  Fixed ${result.changes} issues`);
        } else {
            console.log(`  No changes needed`);
        }
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
    }
});

console.log(`\nCompleted! Fixed ${totalChanges} issues in ${filesChanged} files`);
console.log('Running TypeScript check...');

try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}