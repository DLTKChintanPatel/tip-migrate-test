#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Get all TypeScript files
function getAllTsFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            getAllTsFiles(filePath, fileList);
        } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
            fileList.push(filePath);
        }
    });
    
    return fileList;
}

// Fix property declarations in a file
function fixPropertyDeclarations(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Split into lines for processing
    const lines = content.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        
        // Skip empty lines, comments, imports, etc.
        if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*') || 
            trimmed.startsWith('import') || trimmed.startsWith('export') ||
            trimmed.startsWith('@') || trimmed.includes('function') ||
            trimmed.includes('=>') || trimmed.includes('constructor') ||
            trimmed.includes('class ') || trimmed.includes('interface ') ||
            trimmed.includes('enum ') || trimmed.includes('type ')) {
            continue;
        }
        
        // Match property declarations ending with comma
        // Pattern: propertyName: Type,  or  propertyName: Type = value,
        const propertyPattern = /^(\s*)([\w$]+)\s*:\s*([^,=;]+)(\s*=\s*[^,;]+)?\s*,\s*$/;
        const match = line.match(propertyPattern);
        
        if (match) {
            const indent = match[1];
            const propName = match[2];
            const propType = match[3];
            const assignment = match[4] || '';
            
            // Replace comma with semicolon
            lines[i] = `${indent}${propName}: ${propType}${assignment};`;
            modified = true;
        }
    }
    
    if (modified) {
        const newContent = lines.join('\n');
        fs.writeFileSync(filePath, newContent, 'utf8');
        return true;
    }
    
    return false;
}

// Main execution
const srcDir = './src';
const tsFiles = getAllTsFiles(srcDir);

console.log(`Found ${tsFiles.length} TypeScript files to process...`);

let filesModified = 0;
let totalModifications = 0;

tsFiles.forEach(file => {
    try {
        if (fixPropertyDeclarations(file)) {
            filesModified++;
            console.log(`Fixed: ${file}`);
        }
    } catch (error) {
        console.error(`Error processing ${file}:`, error.message);
    }
});

console.log(`\nProcessing complete:`);
console.log(`Files modified: ${filesModified}`);
console.log(`Total files processed: ${tsFiles.length}`);