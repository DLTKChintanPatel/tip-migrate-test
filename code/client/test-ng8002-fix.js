#!/usr/bin/env node

/**
 * Test Script for NG8002 Fix
 * 
 * This script tests the fix on just a few components first
 * to ensure everything works correctly before running on all files
 */

const fs = require('fs');
const path = require('path');
const AdvancedNG8002Fixer = require('./fix-ng8002-advanced.js');

class TestNG8002Fixer extends AdvancedNG8002Fixer {
    constructor() {
        super();
        this.backupDir = './test-backup-ng8002-' + new Date().toISOString().replace(/[:.]/g, '-');
    }

    findStandaloneComponents() {
        this.log('Finding test components...');
        
        // Test with just a few specific components first
        const testComponents = [
            '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/app-shell/app-shell.component.ts',
            '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/accessControl/acAdministration/acGeneral/massDocReassignment/massDocReassignmentQuery/massDocReassignmentQuery.component.ts',
            '/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.component.ts'
        ];

        // Filter to only existing files that are standalone
        const existingStandaloneComponents = testComponents.filter(file => {
            if (!fs.existsSync(file)) {
                return false;
            }
            
            try {
                const content = fs.readFileSync(file, 'utf8');
                return /standalone\s*:\s*true/g.test(content);
            } catch (error) {
                this.log(`Error reading ${file}: ${error.message}`, 'error');
                return false;
            }
        });

        this.log(`Found ${existingStandaloneComponents.length} test components`);
        return existingStandaloneComponents;
    }

    async run() {
        console.log('\n🧪 TESTING NG8002 ERROR FIX');
        console.log('============================');
        console.log('Running on a small subset of components first...\n');

        await super.run();

        console.log('\n🔍 TEST RESULTS ANALYSIS:');
        console.log('========================');
        if (this.fixedFiles.length > 0) {
            console.log('✅ Test completed successfully!');
            console.log('\n📋 Files that were modified:');
            this.fixedFiles.forEach(file => {
                console.log(`   - ${path.relative(process.cwd(), file)}`);
            });
            
            console.log('\n🔍 VERIFICATION STEPS:');
            console.log('1. Check the modified files manually');
            console.log('2. Run: npm run build');  
            console.log('3. If satisfied, run the full script: node fix-ng8002-advanced.js');
            console.log('4. If there are issues, restore from:', this.backupDir);
        } else {
            console.log('ℹ️  No files needed modifications in this test');
        }
    }
}

// Run the test
const testFixer = new TestNG8002Fixer();
testFixer.run().catch(console.error);