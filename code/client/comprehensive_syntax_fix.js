#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function comprehensiveSyntaxFix(content, filePath) {
    let fixed = content;
    let changes = 0;
    
    // STEP 1: Remove incorrectly added commas
    
    // Remove commas after semicolons (statements)
    const commasAfterSemicolons = /;,/g;
    if (commasAfterSemicolons.test(fixed)) {
        fixed = fixed.replace(commasAfterSemicolons, ';');
        changes++;
    }
    
    // Remove commas after variable declarations (class properties)
    const commasAfterDeclarations = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,]+);,$/gm;
    if (commasAfterDeclarations.test(fixed)) {
        fixed = fixed.replace(commasAfterDeclarations, '$1;');
        changes++;
    }
    
    // Remove commas at end of assignment statements
    const commasAfterAssignments = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*(?:\.[a-zA-Z_$][a-zA-Z0-9_$]*)*\s*=\s*[^;,]+);,$/gm;
    if (commasAfterAssignments.test(fixed)) {
        fixed = fixed.replace(commasAfterAssignments, '$1;');
        changes++;
    }
    
    // Remove commas after constructor/method calls
    const commasAfterCalls = /^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\([^)]*\));,$/gm;
    if (commasAfterCalls.test(fixed)) {
        fixed = fixed.replace(commasAfterCalls, '$1;');
        changes++;
    }
    
    // STEP 2: Add necessary commas where they're actually needed
    
    const lines = fixed.split('\n');
    const fixedLines = [];
    let inArray = false;
    let inObject = false;
    let braceDepth = 0;
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        const trimmedLine = line.trim();
        const nextLine = i < lines.length - 1 ? lines[i + 1].trim() : '';
        
        // Track array/object context
        braceDepth += (line.match(/\{/g) || []).length;
        braceDepth -= (line.match(/\}/g) || []).length;
        
        // Detect if we're in an array context
        if (trimmedLine.includes('[') && !trimmedLine.includes(']')) {
            inArray = true;
        }
        if (trimmedLine.includes(']') && inArray) {
            inArray = false;
        }
        
        // Fix missing commas in object literals
        if (braceDepth > 0 && !inArray) {
            // Object property without comma, followed by another property
            if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^,{}\[\]]+$/) && 
                nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
                line = line + ',';
                changes++;
            }
            // String/boolean/number property without comma
            else if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*(true|false|"[^"]*"|\d+)$/) && 
                     nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
                line = line + ',';
                changes++;
            }
        }
        
        // Fix missing commas in arrays (like imports array)
        if (inArray) {
            if (trimmedLine.match(/^[A-Z][a-zA-Z0-9_]*$/) && 
                nextLine && nextLine.match(/^[A-Z][a-zA-Z0-9_]*$/)) {
                line = line + ',';
                changes++;
            }
        }
        
        // Fix missing commas between route objects
        if (trimmedLine === '}' && nextLine && nextLine.startsWith('{')) {
            line = line.replace(/}$/, '},');
            changes++;
        }
        
        // Fix missing commas after array properties
        if (trimmedLine.match(/\]$/) && nextLine && nextLine.match(/^[a-zA-Z_$]/)) {
            line = line + ',';
            changes++;
        }
        
        fixedLines.push(line);
    }
    
    return { content: fixedLines.join('\n'), changes };
}

// Get error-prone files from TypeScript compiler
function getErrorProneFiles() {
    try {
        const output = execSync('npx tsc --noEmit --skipLibCheck 2>&1', { encoding: 'utf8' });
        const errorLines = output.split('\n').filter(line => line.includes('error TS1005'));
        const files = new Set();
        
        errorLines.forEach(line => {
            const match = line.match(/^([^(]+)\(/);
            if (match) {
                const fullPath = path.resolve(match[1]);
                files.add(fullPath);
            }
        });
        
        return Array.from(files);
    } catch (error) {
        // Fallback to common problematic files
        return [
            path.resolve('src/environments/environment.prod.ts'),
            path.resolve('src/environments/environment.ts'),
            path.resolve('src/sm_client/app/app-routing.module.ts')
        ].filter(f => fs.existsSync(f));
    }
}

// Main execution
console.log('Starting comprehensive syntax fixes...');

const errorFiles = getErrorProneFiles();
console.log(`Found ${errorFiles.length} files with TS1005 errors to fix`);

let totalChanges = 0;
let filesChanged = 0;

// Process files in batches to avoid memory issues
const batchSize = 50;
for (let i = 0; i < errorFiles.length; i += batchSize) {
    const batch = errorFiles.slice(i, i + batchSize);
    console.log(`Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(errorFiles.length/batchSize)}`);
    
    batch.forEach(filePath => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const result = comprehensiveSyntaxFix(content, filePath);
            
            if (result.changes > 0) {
                fs.writeFileSync(filePath, result.content, 'utf8');
                totalChanges += result.changes;
                filesChanged++;
            }
        } catch (error) {
            console.error(`Error processing ${filePath}:`, error.message);
        }
    });
    
    // Check progress every batch
    if ((i + batchSize) % 200 === 0) {
        try {
            const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
            console.log(`Progress check - Current error count: ${result.trim()}`);
        } catch (e) {}
    }
}

console.log(`\nCompleted! Fixed ${totalChanges} issues in ${filesChanged} files`);

// Final error count
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Final error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}