#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function fixPropertyDeclarations(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let lines = content.split('\n');
    let modified = false;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Fix property declarations ending with comma instead of semicolon
        // Only target class property declarations, not object literals
        if (line.match(/^\s+\w+:\s*[^=,(){}]+,\s*$/) && 
            !line.includes('selector:') && 
            !line.includes('templateUrl:') && 
            !line.includes('styleUrls:') &&
            !line.includes('imports:') &&
            !line.includes('providers:') &&
            !line.includes('path:') &&
            !line.includes('component:') &&
            !line.includes('canActivate:') &&
            !line.includes('loadComponent:') &&
            !line.includes('redirectTo:')) {
            
            const fixedLine = line.replace(/,\s*$/, ';');
            if (fixedLine !== line) {
                lines[i] = fixedLine;
                modified = true;
            }
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, lines.join('\n'));
        return true;
    }
    return false;
}

function findTypeScriptFiles(dir) {
    const files = [];
    const items = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.isDirectory() && !item.name.includes('node_modules')) {
            files.push(...findTypeScriptFiles(fullPath));
        } else if (item.name.endsWith('.ts') && !item.name.endsWith('.d.ts')) {
            files.push(fullPath);
        }
    }
    
    return files;
}

// Process all files in larger batches  
const srcDir = './src/sm_client/app';
const files = findTypeScriptFiles(srcDir);

console.log(`Processing ${files.length} TypeScript files in batches...`);

let totalFixed = 0;
const batchSize = 500;

for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    let batchFixed = 0;
    
    for (const file of batch) {
        try {
            if (fixPropertyDeclarations(file)) {
                batchFixed++;
                totalFixed++;
            }
        } catch (error) {
            console.error(`Error processing ${file}:`, error.message);
        }
    }
    
    console.log(`Batch ${Math.floor(i/batchSize) + 1}: Fixed ${batchFixed} files`);
}

console.log(`Total files fixed: ${totalFixed}`);