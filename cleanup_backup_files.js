#!/usr/bin/env node

/**
 * Cleanup Backup Files and Temporary Migration Artifacts
 * Removes .pattern-fix-backup files and other temporary migration artifacts
 */

const fs = require('fs');
const path = require('path');

// Function to recursively find all backup files
function findBackupFiles(dir, fileList = []) {
    try {
        const files = fs.readdirSync(dir);
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            
            if (stat.isDirectory()) {
                findBackupFiles(filePath, fileList);
            } else if (file.endsWith('.pattern-fix-backup') || 
                       file.endsWith('.bak') || 
                       file.includes('backup')) {
                fileList.push(filePath);
            }
        });
    } catch (error) {
        console.error(`Error reading directory ${dir}:`, error.message);
    }
    
    return fileList;
}

// Function to remove backup files safely
function removeBackupFile(filePath) {
    try {
        fs.unlinkSync(filePath);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Main execution
function main() {
    const sourceDir = path.join(__dirname, 'code');
    
    if (!fs.existsSync(sourceDir)) {
        console.error('Code directory not found:', sourceDir);
        process.exit(1);
    }
    
    console.log('Finding backup files...');
    const backupFiles = findBackupFiles(sourceDir);
    console.log(`Found ${backupFiles.length} backup files`);
    
    if (backupFiles.length === 0) {
        console.log('✅ No backup files found to clean up');
        return;
    }
    
    let removedCount = 0;
    let errorCount = 0;
    const errors = [];
    
    backupFiles.forEach(filePath => {
        const result = removeBackupFile(filePath);
        
        if (result.success) {
            removedCount++;
            console.log(`🗑️ Removed: ${path.relative(sourceDir, filePath)}`);
        } else {
            errorCount++;
            errors.push({ file: filePath, error: result.error });
            console.error(`❌ Error removing ${filePath}: ${result.error}`);
        }
    });
    
    console.log('\n📊 Cleanup Summary:');
    console.log(`- Backup files found: ${backupFiles.length}`);
    console.log(`- Files removed: ${removedCount}`);
    console.log(`- Errors: ${errorCount}`);
    
    // Save results
    const results = {
        timestamp: new Date().toISOString(),
        totalBackupFiles: backupFiles.length,
        removed: removedCount,
        errors: errorCount,
        errorDetails: errors,
        status: errorCount === 0 ? 'SUCCESS' : 'PARTIAL_SUCCESS'
    };
    
    fs.writeFileSync(
        path.join(__dirname, 'backup_cleanup_results.json'), 
        JSON.stringify(results, null, 2)
    );
    
    console.log('✅ Results saved to backup_cleanup_results.json');
    
    if (removedCount > 0) {
        console.log(`\n🎉 Successfully cleaned up ${removedCount} backup files!`);
    }
}

main();