#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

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

function main() {
    const srcPath = '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src';
    
    // Get all module files with CUSTOM_ELEMENTS_SCHEMA
    console.log('Finding module files with CUSTOM_ELEMENTS_SCHEMA...');
    const moduleFiles = execSync(
        `find "${srcPath}" -name "*.module.ts" -exec grep -l "CUSTOM_ELEMENTS_SCHEMA" {} \\;`,
        { encoding: 'utf8' }
    ).trim().split('\n').filter(Boolean);
    
    console.log(`Found ${moduleFiles.length} module files with CUSTOM_ELEMENTS_SCHEMA`);
    
    let processed = 0;
    let modified = 0;
    let kept = 0;
    let errors = 0;
    
    for (const filePath of moduleFiles) {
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
        
        if (processed % 50 === 0) {
            console.log(`Progress: ${processed}/${moduleFiles.length} files processed...`);
        }
    }
    
    console.log(`\nCOMPLETE! Summary:`);
    console.log(`- Processed: ${processed} files`);
    console.log(`- Modified: ${modified} files (CUSTOM_ELEMENTS_SCHEMA removed)`);
    console.log(`- Kept schema: ${kept} files (legitimately need it)`);
    console.log(`- Errors: ${errors} files`);
    console.log(`- No changes: ${processed - modified - kept - errors} files`);
    
    // Check final count
    try {
        const finalCount = execSync(
            `grep -r "CUSTOM_ELEMENTS_SCHEMA" "${srcPath}" --include="*.ts" | wc -l`,
            { encoding: 'utf8' }
        ).trim();
        console.log(`\nRemaining CUSTOM_ELEMENTS_SCHEMA instances: ${finalCount}`);
    } catch (e) {
        console.log('Could not get final count');
    }
}

if (require.main === module) {
    main();
}

module.exports = { removeCustomElementsSchema };