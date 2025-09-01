#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function cleanupBadCommas(content) {
    let fixed = content;
    let changes = 0;
    
    // 1. Remove commas after semicolons (should never happen)
    const beforeFix1 = fixed;
    fixed = fixed.replace(/;,/g, ';');
    if (fixed !== beforeFix1) changes++;
    
    // 2. Remove commas after variable/property declarations in class
    // Pattern: "property: type;," -> "property: type;"
    const beforeFix2 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,]+);,$/gm, '$1;');
    if (fixed !== beforeFix2) changes++;
    
    // 3. Remove commas after method calls
    // Pattern: "method();," -> "method();"
    const beforeFix3 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*(?:\.[a-zA-Z_$][a-zA-Z0-9_$]*)*\([^)]*\));,$/gm, '$1;');
    if (fixed !== beforeFix3) changes++;
    
    // 4. Remove commas after assignments
    // Pattern: "variable = value;," -> "variable = value;"
    const beforeFix4 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*(?:\.[a-zA-Z_$][a-zA-Z0-9_$]*)*\s*=\s*[^;,]+);,$/gm, '$1;');
    if (fixed !== beforeFix4) changes++;
    
    // 5. Remove commas after constructor calls
    // Pattern: "super(param);," -> "super(param);"
    const beforeFix5 = fixed;
    fixed = fixed.replace(/^(\s*super\([^)]*\));,$/gm, '$1;');
    if (fixed !== beforeFix5) changes++;
    
    // 6. Remove commas after break/continue/return statements
    const beforeFix6 = fixed;
    fixed = fixed.replace(/^(\s*(break|continue|return(?:\s+[^;,]+)?));,$/gm, '$1;');
    if (fixed !== beforeFix6) changes++;
    
    // 7. Remove commas after closing braces when not in array/object
    // Pattern: "},\n\s*case" -> "}\n\s*case"
    const beforeFix7 = fixed;
    fixed = fixed.replace(/},(\s*\r?\n\s*(case|default|break|if|for|while|switch|try|catch|finally))/g, '}$1');
    if (fixed !== beforeFix7) changes++;
    
    // 8. Remove commas after single statements
    // Pattern: "if (condition) statement;," -> "if (condition) statement;"
    const beforeFix8 = fixed;
    fixed = fixed.replace(/^(\s*(?:if|while|for)\s*\([^)]*\)\s*[^{;,]+);,$/gm, '$1;');
    if (fixed !== beforeFix8) changes++;
    
    return { content: fixed, changes };
}

function getAllTsFiles(dir, filesList = []) {
    try {
        const files = fs.readdirSync(dir);
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            try {
                const stat = fs.statSync(filePath);
                
                if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
                    getAllTsFiles(filePath, filesList);
                } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
                    filesList.push(filePath);
                }
            } catch (statError) {
                // Skip files we can't stat
            }
        });
    } catch (readError) {
        // Skip directories we can't read
    }
    
    return filesList;
}

// Main execution
console.log('Starting cleanup of bad commas...');

const sourceDir = path.join(__dirname, 'src');
const tsFiles = getAllTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} TypeScript files to process`);

let totalChanges = 0;
let filesChanged = 0;
let processedCount = 0;

tsFiles.forEach((filePath, index) => {
    try {
        if (index % 1000 === 0) {
            console.log(`Processing file ${index + 1}/${tsFiles.length}: ${filePath.replace(__dirname, '.')}`);
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const result = cleanupBadCommas(content);
        
        if (result.changes > 0) {
            fs.writeFileSync(filePath, result.content, 'utf8');
            totalChanges += result.changes;
            filesChanged++;
        }
        processedCount++;
    } catch (error) {
        // Skip files we can't process
        if (index % 1000 === 0) {
            console.error(`Error processing ${filePath}:`, error.message);
        }
    }
});

console.log(`\nCompleted! Processed ${processedCount} files`);
console.log(`Fixed ${totalChanges} comma issues in ${filesChanged} files`);

// Check error count
console.log('Running TypeScript check...');
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}