#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function removeCustomElementsSchema(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Skip app.module.ts as it legitimately uses Angular Elements
        if (filePath.includes('app.module.ts')) {
            return { modified: false, reason: 'Skipped app.module.ts - uses Angular Elements' };
        }
        
        // Skip files that might actually need CUSTOM_ELEMENTS_SCHEMA
        if (content.includes('createCustomElement') || 
            content.includes('customElements.define') || 
            content.includes('Angular Elements') ||
            content.includes('@angular/elements')) {
            return { modified: false, reason: 'Kept - likely needs schema for web components' };
        }
        
        const originalContent = content;
        let modified = false;
        
        // Remove from import statement
        content = content.replace(
            /import\s*\{\s*([^}]*),?\s*CUSTOM_ELEMENTS_SCHEMA\s*,?\s*([^}]*)\s*\}\s*from\s*["']@angular\/core["'];?/g,
            (match, before, after) => {
                modified = true;
                const imports = [];
                if (before && before.trim()) {
                    imports.push(before.trim().replace(/,$/, ''));
                }
                if (after && after.trim()) {
                    imports.push(after.trim().replace(/^,/, ''));
                }
                
                const cleanImports = imports.filter(imp => imp && imp.trim()).join(', ');
                return `import { ${cleanImports || 'NgModule'} } from "@angular/core";`;
            }
        );
        
        // Remove schemas line
        content = content.replace(/\s*schemas:\s*\[\s*CUSTOM_ELEMENTS_SCHEMA\s*\]\s*,?\s*/g, () => {
            modified = true;
            return '';
        });
        
        if (modified && content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            return { modified: true, reason: 'Removed CUSTOM_ELEMENTS_SCHEMA' };
        }
        
        return { modified: false, reason: 'No changes found' };
    } catch (error) {
        return { modified: false, reason: `Error: ${error.message}` };
    }
}

// Read file list
const fileList = fs.readFileSync('/tmp/module_files_batch2.txt', 'utf8').trim().split('\n').filter(Boolean);
const srcPath = '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src';

console.log(`Processing batch 2: ${fileList.length} module files...`);

let processed = 0;
let modified = 0;
let kept = 0;
let errors = 0;

for (const filePath of fileList) {
    if (!fs.existsSync(filePath)) {
        continue;
    }
    
    const result = removeCustomElementsSchema(filePath);
    processed++;
    
    const relativePath = path.relative(srcPath, filePath);
    
    if (result.modified) {
        modified++;
        console.log(`✓ ${relativePath}`);
    } else if (result.reason.includes('Kept') || result.reason.includes('Skipped')) {
        kept++;
        console.log(`⚠ ${relativePath} - ${result.reason}`);
    } else if (result.reason.includes('Error')) {
        errors++;
        console.log(`✗ ${relativePath} - ${result.reason}`);
    }
}

console.log(`\nBatch 2 Summary:`);
console.log(`- Processed: ${processed} files`);
console.log(`- Modified: ${modified} files`);
console.log(`- Kept schema: ${kept} files`);
console.log(`- Errors: ${errors} files`);
console.log(`- No changes: ${processed - modified - kept - errors} files`);