#!/usr/bin/env node

/**
 * Rollback Script for NG8002 Fix
 * 
 * This script restores files from the backup directory if issues occur
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

class RollbackNG8002Fix {
    constructor() {
        this.restoredFiles = [];
        this.errors = [];
    }

    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const icons = { info: 'ℹ️', error: '❌', success: '✅', warning: '⚠️' };
        console.log(`${icons[type] || 'ℹ️'} [${timestamp}] ${message}`);
    }

    findBackupDirectories() {
        const backupDirs = glob.sync('./backup-*ng8002*', { absolute: true });
        const testBackupDirs = glob.sync('./test-backup-*ng8002*', { absolute: true });
        
        return [...backupDirs, ...testBackupDirs].sort((a, b) => {
            // Sort by creation time (newest first)
            const statA = fs.statSync(a);
            const statB = fs.statSync(b);
            return statB.mtime.getTime() - statA.mtime.getTime();
        });
    }

    async selectBackupDirectory() {
        const backupDirs = this.findBackupDirectories();
        
        if (backupDirs.length === 0) {
            this.log('No backup directories found!', 'error');
            return null;
        }

        console.log('\n📁 Available backup directories:');
        backupDirs.forEach((dir, index) => {
            const stat = fs.statSync(dir);
            console.log(`   ${index + 1}. ${path.basename(dir)} (Created: ${stat.mtime.toLocaleString()})`);
        });

        // For now, just use the most recent one
        // In a real CLI, you'd prompt the user to choose
        const selectedDir = backupDirs[0];
        this.log(`Using most recent backup: ${path.basename(selectedDir)}`);
        return selectedDir;
    }

    restoreFromBackup(backupDir) {
        this.log('Starting restoration process...');
        
        const backupFiles = glob.sync(path.join(backupDir, '**/*.ts'), { absolute: true });
        
        for (const backupFile of backupFiles) {
            try {
                // Calculate the original file path
                const relativePath = path.relative(backupDir, backupFile);
                const originalFile = path.resolve(process.cwd(), relativePath);
                
                // Check if original file exists and is different
                if (fs.existsSync(originalFile)) {
                    const backupContent = fs.readFileSync(backupFile, 'utf8');
                    const currentContent = fs.readFileSync(originalFile, 'utf8');
                    
                    if (backupContent !== currentContent) {
                        fs.copyFileSync(backupFile, originalFile);
                        this.restoredFiles.push(originalFile);
                        this.log(`Restored: ${relativePath}`);
                    }
                } else {
                    // Original file doesn't exist, but backup does - restore it
                    const originalDir = path.dirname(originalFile);
                    if (!fs.existsSync(originalDir)) {
                        fs.mkdirSync(originalDir, { recursive: true });
                    }
                    fs.copyFileSync(backupFile, originalFile);
                    this.restoredFiles.push(originalFile);
                    this.log(`Restored: ${relativePath}`);
                }
            } catch (error) {
                this.log(`Error restoring ${backupFile}: ${error.message}`, 'error');
                this.errors.push({ file: backupFile, error: error.message });
            }
        }
    }

    printSummary() {
        console.log('\n' + '='.repeat(50));
        console.log('🔄 ROLLBACK SUMMARY');
        console.log('='.repeat(50));
        console.log(`Files restored: ${this.restoredFiles.length}`);
        console.log(`Errors: ${this.errors.length}`);
        
        if (this.restoredFiles.length > 0) {
            console.log('\n✅ Restored files:');
            this.restoredFiles.forEach(file => {
                console.log(`   ${path.relative(process.cwd(), file)}`);
            });
        }
        
        if (this.errors.length > 0) {
            console.log('\n❌ Errors:');
            this.errors.forEach(error => {
                console.log(`   ${path.relative(process.cwd(), error.file)}: ${error.error}`);
            });
        }
        
        console.log('\n🎯 Next steps:');
        console.log('1. Verify the rollback worked correctly');
        console.log('2. Run: npm run build');
        console.log('3. Check if original issues are resolved');
    }

    async run() {
        console.log('\n🔄 NG8002 FIX ROLLBACK UTILITY');
        console.log('================================');
        console.log('This will restore files from backup directories.\n');

        try {
            const backupDir = await this.selectBackupDirectory();
            if (!backupDir) {
                return;
            }

            this.restoreFromBackup(backupDir);
            this.printSummary();

            if (this.errors.length === 0) {
                this.log('🎉 Rollback completed successfully!', 'success');
            } else {
                this.log(`⚠️ Rollback completed with ${this.errors.length} errors`, 'warning');
            }

        } catch (error) {
            this.log(`Fatal error during rollback: ${error.message}`, 'error');
            console.error(error.stack);
            process.exit(1);
        }
    }
}

// Run if called directly
if (require.main === module) {
    const rollback = new RollbackNG8002Fix();
    rollback.run().catch(console.error);
}

module.exports = RollbackNG8002Fix;