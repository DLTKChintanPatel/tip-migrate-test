#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function fixArrayCommas(content) {
    let fixed = content;
    let changes = 0;
    
    // Pattern 1: Fix missing commas after closing braces in array/object (Routes array)
    const missingCommaAfterBrace = /}\s*(\r?\n)\s*{/g;
    const braceMatches = fixed.match(missingCommaAfterBrace);
    if (braceMatches) {
        fixed = fixed.replace(missingCommaAfterBrace, '},$1  {');
        changes += braceMatches.length;
    }
    
    // Pattern 2: Fix missing commas after properties when next line has another property
    const missingCommaAfterProperty = /(\]\s*)(\r?\n)(\s*)(canActivateChild:|children:|path:|redirectTo:|loadChildren:|loadComponent:)/g;
    const propMatches = fixed.match(missingCommaAfterProperty);
    if (propMatches) {
        fixed = fixed.replace(missingCommaAfterProperty, '$1,$2$3$4');
        changes += propMatches.length;
    }
    
    // Pattern 3: Fix missing comma after pathMatch when followed by }
    const missingCommaBeforeCloseBrace = /(pathMatch:\s*['"][^'"]*['"])(\s*)(\r?\n\s*})/g;
    const pathMatchMatches = fixed.match(missingCommaBeforeCloseBrace);
    if (pathMatchMatches) {
        // Only add comma if not already there and if there are other properties in the object above it
        fixed = fixed.replace(missingCommaBeforeCloseBrace, (match, prop, space, closeBrace) => {
            // Check if this pathMatch is the last property by looking at the content before it
            const beforeMatch = fixed.substring(0, fixed.indexOf(match));
            const hasOtherPropsInObject = beforeMatch.includes('path:') || beforeMatch.includes('redirectTo:');
            return hasOtherPropsInObject ? prop + ',' + space + closeBrace : match;
        });
        changes++;
    }
    
    return { content: fixed, changes };
}

// Function to fix specific files that have array/object comma issues
function fixSpecificFiles() {
    const filesToFix = [
        'src/sm_client/app/app-routing.module.ts',
        'src/sm_client/app/app-shell/app-shell.component.ts',
        'src/sm_client/app/app-state/app-state.module.ts'
    ];
    
    let totalChanges = 0;
    let filesChanged = 0;
    
    filesToFix.forEach(relativePath => {
        const filePath = path.join(__dirname, relativePath);
        if (fs.existsSync(filePath)) {
            try {
                console.log(`Processing: ${relativePath}`);
                const content = fs.readFileSync(filePath, 'utf8');
                const result = fixArrayCommas(content);
                
                if (result.changes > 0) {
                    fs.writeFileSync(filePath, result.content, 'utf8');
                    totalChanges += result.changes;
                    filesChanged++;
                    console.log(`  Fixed ${result.changes} issues`);
                } else {
                    console.log(`  No changes needed`);
                }
            } catch (error) {
                console.error(`Error processing ${filePath}:`, error.message);
            }
        } else {
            console.log(`File not found: ${filePath}`);
        }
    });
    
    console.log(`\nCompleted! Fixed ${totalChanges} issues in ${filesChanged} files`);
    
    // Check current error count
    try {
        const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
        console.log(`Current error count: ${result.trim()}`);
    } catch (error) {
        console.error('Error running TypeScript check:', error.message);
    }
}

console.log('Starting targeted array/object comma fixes...');
fixSpecificFiles();