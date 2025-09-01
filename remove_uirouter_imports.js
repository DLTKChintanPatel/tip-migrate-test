#!/usr/bin/env node

/**
 * Remove Unused UI-Router Imports and Dependencies
 * Cleans up any remaining UI-Router imports and type references
 */

const fs = require('fs');
const path = require('path');

// Function to recursively find TypeScript files
function findTSFiles(dir, fileList = []) {
    try {
        const files = fs.readdirSync(dir);
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            
            if (stat.isDirectory()) {
                findTSFiles(filePath, fileList);
            } else if (file.endsWith('.ts') && !file.includes('.d.ts')) {
                fileList.push(filePath);
            }
        });
    } catch (error) {
        console.error(`Error reading directory ${dir}:`, error.message);
    }
    
    return fileList;
}

// Function to remove UI-Router imports and unused references
function removeUIRouterImports(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        let updatedContent = content;
        let changes = 0;
        
        // Remove UI-Router imports
        const uiRouterImportPattern = /import\s*\{[^}]*\}\s*from\s*['"]@uirouter\/[^'"]*['"];\s*\n?/g;
        const uiRouterMatches = updatedContent.match(uiRouterImportPattern);
        if (uiRouterMatches) {
            updatedContent = updatedContent.replace(uiRouterImportPattern, '');
            changes += uiRouterMatches.length;
        }
        
        // Remove UI-Router core imports
        const uiRouterCorePattern = /import\s*\{[^}]*\}\s*from\s*['"]ui-router-ng2['"];\s*\n?/g;
        const uiRouterCoreMatches = updatedContent.match(uiRouterCorePattern);
        if (uiRouterCoreMatches) {
            updatedContent = updatedContent.replace(uiRouterCorePattern, '');
            changes += uiRouterCoreMatches.length;
        }
        
        // Remove Ng2StateDeclaration type references that aren't in comments
        const ng2StatePattern = /^[^\/]*Ng2StateDeclaration[^\/\n]*$/gm;
        const ng2StateMatches = updatedContent.match(ng2StatePattern);
        if (ng2StateMatches) {
            // Only remove if not in comments
            ng2StateMatches.forEach(match => {
                if (!match.trim().startsWith('//') && !match.includes('/*')) {
                    updatedContent = updatedContent.replace(match, '');
                    changes++;
                }
            });
        }
        
        // Remove unused StateService imports
        const stateServicePattern = /import\s*\{[^}]*StateService[^}]*\}\s*from[^;]*;\s*\n?/g;
        const stateServiceMatches = updatedContent.match(stateServicePattern);
        if (stateServiceMatches) {
            updatedContent = updatedContent.replace(stateServicePattern, '');
            changes += stateServiceMatches.length;
        }
        
        // Clean up excessive blank lines
        updatedContent = updatedContent.replace(/\n\s*\n\s*\n+/g, '\n\n');
        
        // Write updated content if changes were made
        if (updatedContent !== content) {
            fs.writeFileSync(filePath, updatedContent, 'utf8');
            return { updated: true, changes: changes };
        }
        
        return { updated: false, changes: 0 };
        
    } catch (error) {
        return { updated: false, changes: 0, error: error.message };
    }
}

// Main execution
function main() {
    const sourceDir = path.join(__dirname, 'code', 'client');
    
    if (!fs.existsSync(sourceDir)) {
        console.error('Client code directory not found:', sourceDir);
        process.exit(1);
    }
    
    console.log('Finding TypeScript files...');
    const tsFiles = findTSFiles(sourceDir);
    console.log(`Found ${tsFiles.length} TypeScript files`);
    
    let updatedCount = 0;
    let totalChanges = 0;
    let errorCount = 0;
    const errors = [];
    
    tsFiles.forEach(filePath => {
        const result = removeUIRouterImports(filePath);
        
        if (result.updated) {
            updatedCount++;
            totalChanges += result.changes;
            console.log(`🧹 Cleaned: ${path.relative(sourceDir, filePath)} (${result.changes} changes)`);
        } else if (result.error) {
            errorCount++;
            errors.push({ file: filePath, error: result.error });
            console.error(`❌ Error in ${filePath}: ${result.error}`);
        }
    });
    
    console.log('\n📊 UI-Router Import Cleanup Summary:');
    console.log(`- Files processed: ${tsFiles.length}`);
    console.log(`- Files cleaned: ${updatedCount}`);
    console.log(`- Total imports removed: ${totalChanges}`);
    console.log(`- Errors: ${errorCount}`);
    
    // Save results
    const results = {
        timestamp: new Date().toISOString(),
        totalFiles: tsFiles.length,
        updated: updatedCount,
        totalChanges: totalChanges,
        errors: errorCount,
        errorDetails: errors,
        status: errorCount === 0 ? 'SUCCESS' : 'PARTIAL_SUCCESS'
    };
    
    fs.writeFileSync(
        path.join(__dirname, 'uirouter_import_cleanup_results.json'), 
        JSON.stringify(results, null, 2)
    );
    
    console.log('✅ Results saved to uirouter_import_cleanup_results.json');
    
    if (updatedCount > 0) {
        console.log(`\n🎉 Successfully removed ${totalChanges} UI-Router imports from ${updatedCount} files!`);
    } else {
        console.log('\n✅ No UI-Router imports found - cleanup already complete!');
    }
}

main();