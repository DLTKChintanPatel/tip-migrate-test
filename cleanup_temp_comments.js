#!/usr/bin/env node

/**
 * Cleanup Temporary Migration Comments and Console Logs
 * Removes temporary migration comments, TODO items, and debug console logs
 */

const fs = require('fs');
const path = require('path');

// Function to recursively find TypeScript and JavaScript files
function findSourceFiles(dir, fileList = []) {
    try {
        const files = fs.readdirSync(dir);
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            
            if (stat.isDirectory()) {
                findSourceFiles(filePath, fileList);
            } else if (file.endsWith('.ts') || file.endsWith('.js')) {
                // Skip test files and configuration files
                if (!file.includes('.spec.') && 
                    !file.includes('.test.') && 
                    !file.includes('test.') &&
                    !file.includes('.d.ts') &&
                    !file.includes('config.') &&
                    !file.includes('.config.')) {
                    fileList.push(filePath);
                }
            }
        });
    } catch (error) {
        console.error(`Error reading directory ${dir}:`, error.message);
    }
    
    return fileList;
}

// Function to clean up temporary comments and logs
function cleanupTemporaryCode(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        let updatedContent = content;
        let changes = 0;
        
        // Remove LINT_TAG comments
        const lintTagPattern = /\/\/\s*LINT_TAG\s+[A-F0-9]+\s*\n/g;
        const lintTagMatches = updatedContent.match(lintTagPattern);
        if (lintTagMatches) {
            updatedContent = updatedContent.replace(lintTagPattern, '');
            changes += lintTagMatches.length;
        }
        
        // Remove TODO comments related to hlog import fixes
        const hlogTodoPattern = /\/\/\s*TODO:\s*Fix hlog import[^\n]*\n/g;
        const hlogMatches = updatedContent.match(hlogTodoPattern);
        if (hlogMatches) {
            updatedContent = updatedContent.replace(hlogTodoPattern, '');
            changes += hlogMatches.length;
        }
        
        // Remove empty // TODO: comments (but preserve meaningful ones)
        const emptyTodoPattern = /\/\/\s*TODO:\s*\n/g;
        const emptyTodoMatches = updatedContent.match(emptyTodoPattern);
        if (emptyTodoMatches) {
            updatedContent = updatedContent.replace(emptyTodoPattern, '');
            changes += emptyTodoMatches.length;
        }
        
        // Remove migration-related console.log statements
        const migrationLogPattern = /console\.(log|warn|info|debug)\(['"`][^'"`]*migration[^'"`]*['"`][^;]*\);\s*\n/gi;
        const migrationLogMatches = updatedContent.match(migrationLogPattern);
        if (migrationLogMatches) {
            updatedContent = updatedContent.replace(migrationLogPattern, '');
            changes += migrationLogMatches.length;
        }
        
        // Remove temporary console.log statements with DEBUG, TEMP, or FIXME
        const tempLogPattern = /console\.(log|warn|info|debug)\(['"`][^'"`]*(DEBUG|TEMP|FIXME|MIGRATION)[^'"`]*['"`][^;]*\);\s*\n/gi;
        const tempLogMatches = updatedContent.match(tempLogPattern);
        if (tempLogMatches) {
            updatedContent = updatedContent.replace(tempLogPattern, '');
            changes += tempLogMatches.length;
        }
        
        // Clean up excessive blank lines (more than 2 consecutive)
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
    const sourceDir = path.join(__dirname, 'code');
    
    if (!fs.existsSync(sourceDir)) {
        console.error('Code directory not found:', sourceDir);
        process.exit(1);
    }
    
    console.log('Finding source files...');
    const sourceFiles = findSourceFiles(sourceDir);
    console.log(`Found ${sourceFiles.length} source files`);
    
    let updatedCount = 0;
    let totalChanges = 0;
    let errorCount = 0;
    const errors = [];
    
    sourceFiles.forEach(filePath => {
        const result = cleanupTemporaryCode(filePath);
        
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
    
    console.log('\n📊 Cleanup Summary:');
    console.log(`- Files processed: ${sourceFiles.length}`);
    console.log(`- Files cleaned: ${updatedCount}`);
    console.log(`- Total changes: ${totalChanges}`);
    console.log(`- Errors: ${errorCount}`);
    
    // Save results
    const results = {
        timestamp: new Date().toISOString(),
        totalFiles: sourceFiles.length,
        updated: updatedCount,
        totalChanges: totalChanges,
        errors: errorCount,
        errorDetails: errors,
        status: errorCount === 0 ? 'SUCCESS' : 'PARTIAL_SUCCESS'
    };
    
    fs.writeFileSync(
        path.join(__dirname, 'temp_comment_cleanup_results.json'), 
        JSON.stringify(results, null, 2)
    );
    
    console.log('✅ Results saved to temp_comment_cleanup_results.json');
    
    if (updatedCount > 0) {
        console.log(`\n🎉 Successfully cleaned ${totalChanges} temporary artifacts from ${updatedCount} files!`);
    }
}

main();