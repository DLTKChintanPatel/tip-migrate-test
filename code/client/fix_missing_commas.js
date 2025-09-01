#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Function to fix missing commas in objects and arrays
function fixMissingCommas(content, filePath) {
    let fixed = content;
    let changes = 0;
    
    // Split into lines for line-by-line processing
    const lines = fixed.split('\n');
    const fixedLines = [];
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        const trimmedLine = line.trim();
        const nextLine = i < lines.length - 1 ? lines[i + 1].trim() : '';
        
        // Skip empty lines or lines that are just whitespace
        if (!trimmedLine) {
            fixedLines.push(line);
            continue;
        }
        
        // Check if this line needs a comma
        let needsComma = false;
        
        // Pattern 1: Object property without trailing comma when next line is another property
        if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*.*[^,{}\[\]]$/) && 
            nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
            needsComma = true;
        }
        
        // Pattern 2: String/boolean/number value without trailing comma when next line is a property
        else if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*(true|false|"[^"]*"|\d+)$/) && 
                 nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
            needsComma = true;
        }
        
        // Pattern 3: Array element without comma when next line is another element
        else if (trimmedLine.match(/^\s*[a-zA-Z_$].*[^,\[\]{}]$/) && 
                 nextLine && nextLine.match(/^\s*[a-zA-Z_$]/)) {
            // Check if we're in an array or object context
            const indent = line.length - line.trimStart().length;
            const nextIndent = i < lines.length - 1 ? (lines[i + 1].length - lines[i + 1].trimStart().length) : 0;
            
            if (indent > 0 && indent === nextIndent) {
                needsComma = true;
            }
        }
        
        // Pattern 4: Route object in array without comma
        else if (trimmedLine === '}' && nextLine && nextLine.match(/^\s*\{/)) {
            needsComma = true;
        }
        
        // Pattern 5: Imports array elements without commas
        else if (trimmedLine.match(/^\s*[A-Z][a-zA-Z0-9_]*$/) && 
                 nextLine && nextLine.match(/^\s*[A-Z][a-zA-Z0-9_]*$/)) {
            needsComma = true;
        }
        
        if (needsComma && !trimmedLine.endsWith(',') && !trimmedLine.endsWith('{') && !trimmedLine.endsWith('[')) {
            line = line + ',';
            changes++;
        }
        
        fixedLines.push(line);
    }
    
    return { content: fixedLines.join('\n'), changes };
}

// Function to get all TypeScript files
function getAllTsFiles(dir, filesList = []) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
            getAllTsFiles(filePath, filesList);
        } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
            filesList.push(filePath);
        }
    });
    
    return filesList;
}

// Main execution
console.log('Starting missing comma fixes...');

const sourceDir = __dirname;
const tsFiles = getAllTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} TypeScript files to process`);

let totalChanges = 0;
let filesChanged = 0;

tsFiles.forEach((filePath, index) => {
    try {
        if (index % 500 === 0) {
            console.log(`Processing file ${index + 1}/${tsFiles.length}: ${filePath.replace(__dirname, '.')}`);
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const result = fixMissingCommas(content, filePath);
        
        if (result.changes > 0) {
            fs.writeFileSync(filePath, result.content, 'utf8');
            totalChanges += result.changes;
            filesChanged++;
        }
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
    }
});

console.log(`\nCompleted! Fixed ${totalChanges} missing commas in ${filesChanged} files`);
console.log('Running TypeScript check...');

try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}