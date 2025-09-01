#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function removePropertyCommas(content) {
    let fixed = content;
    let changes = 0;
    
    // Remove commas after class property declarations
    // Pattern: "property: type;," or "property: type," (at end of line)
    const beforeFix1 = fixed;
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,\r\n]+);,\s*$/gm, '$1;');
    if (fixed !== beforeFix1) changes++;
    
    // Remove commas after type declarations
    const beforeFix2 = fixed;  
    fixed = fixed.replace(/^(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^;,\r\n]+),\s*$/gm, '$1;');
    if (fixed !== beforeFix2) changes++;
    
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
console.log('Removing incorrect property commas...');

const sourceDir = path.join(__dirname, 'src');
const tsFiles = getAllTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} TypeScript files to process`);

let totalChanges = 0;
let filesChanged = 0;

tsFiles.forEach((filePath, index) => {
    try {
        if (index % 1000 === 0) {
            console.log(`Processing file ${index + 1}/${tsFiles.length}`);
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const result = removePropertyCommas(content);
        
        if (result.changes > 0) {
            fs.writeFileSync(filePath, result.content, 'utf8');
            totalChanges += result.changes;
            filesChanged++;
        }
    } catch (error) {
        // Skip files we can't process
    }
});

console.log(`\nCompleted! Fixed ${totalChanges} property comma issues in ${filesChanged} files`);

// Check error count
console.log('Running TypeScript check...');
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}