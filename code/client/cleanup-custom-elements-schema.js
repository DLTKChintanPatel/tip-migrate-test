#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Patterns that indicate a module likely needs CUSTOM_ELEMENTS_SCHEMA
const KEEP_SCHEMA_PATTERNS = [
    /createCustomElement/,
    /customElements\.define/,
    /Angular Elements/,
    /web components?/i,
    /@angular\/elements/,
    /custom-element/i,
    /spec-inst-with-ds-element/,
    // Keep in main app.module.ts as it uses Angular Elements
    /app\.module\.ts$/
];

// Patterns that indicate a module is safe to remove CUSTOM_ELEMENTS_SCHEMA from
const SAFE_TO_REMOVE_PATTERNS = [
    // Only imports DevExtreme, Angular common modules, and custom Angular components
    /DxDataGridModule|DxButtonModule|DxCheckBoxModule|DxHtmlEditorModule/,
    /CommonModule|FormsModule|BrowserModule/,
    /FindFormModule|TipQaUiModule|GridModule/,
    // Standard component modules
    /\.component\.ts|\.service\.ts|\.directive\.ts/
];

function shouldKeepCustomElementsSchema(content, filePath) {
    // Always keep in app.module.ts (uses Angular Elements)
    if (filePath.endsWith('app.module.ts')) {
        return true;
    }
    
    // Check for patterns that require CUSTOM_ELEMENTS_SCHEMA
    return KEEP_SCHEMA_PATTERNS.some(pattern => pattern.test(content));
}

function removeCustomElementsSchema(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Skip if this module should keep CUSTOM_ELEMENTS_SCHEMA
        if (shouldKeepCustomElementsSchema(content, filePath)) {
            return { modified: false, reason: 'Kept - likely needs schema' };
        }
        
        let modified = false;
        let newContent = content;
        
        // Remove CUSTOM_ELEMENTS_SCHEMA from import - handle various spacing patterns
        const importRegex = /import\s*\{\s*([^}]*?)\s*,?\s*CUSTOM_ELEMENTS_SCHEMA\s*,?\s*([^}]*?)\s*\}\s*from\s*['"]@angular\/core['"]/g;
        newContent = newContent.replace(importRegex, (match, before, after) => {
            modified = true;
            let imports = [];
            
            // Clean up before part
            if (before && before.trim()) {
                imports.push(before.trim().replace(/,$/, ''));
            }
            // Clean up after part
            if (after && after.trim()) {
                imports.push(after.trim().replace(/^,/, ''));
            }
            
            // Filter out empty strings
            imports = imports.filter(imp => imp && imp.trim());
            
            if (imports.length > 0) {
                return `import { ${imports.join(', ')} } from "@angular/core";`;
            } else {
                return `import { NgModule } from "@angular/core";`;
            }
        });
        
        // Remove schemas: [CUSTOM_ELEMENTS_SCHEMA] line - handle various spacing and comma patterns
        const schemaRegex = /,?\s*schemas:\s*\[\s*CUSTOM_ELEMENTS_SCHEMA\s*\]\s*,?/g;
        newContent = newContent.replace(schemaRegex, () => {
            modified = true;
            return '';
        });
        
        if (modified) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            return { modified: true, reason: 'Removed CUSTOM_ELEMENTS_SCHEMA' };
        }
        
        return { modified: false, reason: 'No changes needed' };
    } catch (error) {
        return { modified: false, reason: `Error: ${error.message}` };
    }
}

function main() {
    const srcPath = '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src';
    const moduleFiles = glob.sync('**/*.module.ts', { cwd: srcPath, absolute: true });
    
    console.log(`Found ${moduleFiles.length} module files`);
    
    let processed = 0;
    let modified = 0;
    let kept = 0;
    
    moduleFiles.forEach(filePath => {
        const result = removeCustomElementsSchema(filePath);
        processed++;
        
        if (result.modified) {
            modified++;
            console.log(`✓ ${path.relative(srcPath, filePath)}`);
        } else if (result.reason.includes('Kept')) {
            kept++;
            console.log(`⚠ ${path.relative(srcPath, filePath)} - ${result.reason}`);
        }
        
        if (processed % 100 === 0) {
            console.log(`Processed ${processed}/${moduleFiles.length} files...`);
        }
    });
    
    console.log(`\nSummary:`);
    console.log(`- Processed: ${processed} files`);
    console.log(`- Modified: ${modified} files`);
    console.log(`- Kept schema: ${kept} files`);
    console.log(`- No changes: ${processed - modified - kept} files`);
}

if (require.main === module) {
    main();
}

module.exports = { removeCustomElementsSchema, shouldKeepCustomElementsSchema };