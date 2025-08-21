#!/usr/bin/env node

const fs = require('fs');

function removeCustomElementsSchema(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;
        
        // Skip app.module.ts as it legitimately uses Angular Elements
        if (filePath.includes('app.module.ts')) {
            return { modified: false, reason: 'Skipped app.module.ts - uses Angular Elements' };
        }
        
        const originalContent = content;
        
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
        
        return { modified: false, reason: 'No changes needed' };
    } catch (error) {
        return { modified: false, reason: `Error: ${error.message}` };
    }
}

// Test on specific files
const testFiles = [
    '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/5WhyPopup/5WhyPopup.module.ts',
    '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/processToCommonRelation/processToCommonRelationQuery/processToCommonRelationQuery.module.ts'
];

testFiles.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        const result = removeCustomElementsSchema(filePath);
        console.log(`${filePath}: ${result.modified ? 'MODIFIED' : 'NO CHANGE'} - ${result.reason}`);
    } else {
        console.log(`${filePath}: File not found`);
    }
});

module.exports = { removeCustomElementsSchema };