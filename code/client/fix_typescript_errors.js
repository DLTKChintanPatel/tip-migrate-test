#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function fixTypeScriptFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Fix common TS1005 patterns
    const fixes = [
        // Fix missing semicolons after simple property declarations
        [/^(\s+\w+:\s*[^,;={}()]+),(\s*)$/gm, '$1;$2'],
        
        // Fix missing commas in object literals within function calls
        [/(\{\s*\w+:\s*[^,}]+)\s+(\w+:)/g, '$1, $2'],
        
        // Fix object literal properties in router.navigate calls
        [/router\.navigate\(\[\s*'[^']+'\s*\],\s*\{\s*queryParams:\s*\{([^}]+)\}\s*\}\)/g, (match, params) => {
            const fixedParams = params.replace(/(\w+):\s*([^,}]+)(?=[,}])/g, '"$1": $2');
            return match.replace(params, fixedParams);
        }],
        
        // Fix missing semicolons in import statements  
        [/^(\s*import\s+[^;]+),(\s*)$/gm, '$1;$2'],
        
        // Fix TS1442 - property declarations with commas
        [/^(\s+\w+:\s*[^=;]+),(\s*)$/gm, '$1;$2']
    ];
    
    for (const [pattern, replacement] of fixes) {
        const before = content;
        content = content.replace(pattern, replacement);
        if (content !== before) {
            modified = true;
        }
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed: ${filePath}`);
    }
}

function findTypeScriptFiles(dir) {
    const files = [];
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory() && !item.includes('node_modules')) {
            files.push(...findTypeScriptFiles(fullPath));
        } else if (item.endsWith('.ts') && !item.endsWith('.d.ts')) {
            files.push(fullPath);
        }
    }
    
    return files;
}

// Find all TypeScript files and fix them
const srcDir = './src/sm_client/app';
const files = findTypeScriptFiles(srcDir);

console.log(`Processing ${files.length} TypeScript files...`);

for (const file of files) {
    try {
        fixTypeScriptFile(file);
    } catch (error) {
        console.error(`Error processing ${file}:`, error.message);
    }
}

console.log('TypeScript error fixing complete!');