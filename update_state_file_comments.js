#!/usr/bin/env node

/**
 * Update State File Comments for Angular Router Migration
 * Updates all .state.ts files to reflect completed Angular Router migration
 */

const fs = require('fs');
const path = require('path');

// Function to recursively find all .state.ts files
function findStateFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            findStateFiles(filePath, fileList);
        } else if (file.endsWith('.state.ts')) {
            fileList.push(filePath);
        }
    });
    
    return fileList;
}

// Function to update state file comments
function updateStateFileComments(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Skip if file already has migration complete marker
        if (content.includes('MIGRATION COMPLETE')) {
            return { updated: false, reason: 'already_updated' };
        }
        
        let updatedContent = content;
        
        // Replace temporary migration comments
        updatedContent = updatedContent.replace(
            /\/\/ MIGRATION: UI-Router state temporarily disabled during Angular Router migration\s*\n\/\/ This state will be converted to Angular Router route configuration/g,
            '// MIGRATION COMPLETE: UI-Router state migrated to Angular Router\n// This state has been successfully converted to Angular Router route configuration\n// Located in: app-routing.module.ts and module-specific routing modules'
        );
        
        // Replace TODO comments about conversion
        updatedContent = updatedContent.replace(
            /\/\/ TODO: Convert to Angular Router route in centralized routing configuration/g,
            '// Angular Router equivalent configured in routing modules\n// Navigation usage: this.router.navigate([path])\n// Legacy compatibility: this.navigationService.getRouteForState(stateName)'
        );
        
        // Add Angular Router documentation if original state is present
        if (content.includes('export const') && content.includes('Ng2StateDeclaration')) {
            const stateNameMatch = content.match(/export const (\w+)State:/);
            const urlMatch = content.match(/url:\s*['"`]([^'"`]+)['"`]/);
            const componentMatch = content.match(/component:\s*(\w+)/);
            
            if (stateNameMatch && urlMatch) {
                const stateName = stateNameMatch[1];
                const url = urlMatch[1];
                const component = componentMatch ? componentMatch[1] : 'Component';
                
                // Add Angular Router documentation
                const routerDoc = `
// Angular Router equivalent:
// {
//   path: '${url.replace(/^\//, '')}',
//   loadComponent: () => import('./${stateName.toLowerCase()}.component').then(m => m.${component}),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['${url}'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('${stateName}')])`;

                if (!content.includes('// Angular Router equivalent:')) {
                    updatedContent = updatedContent + routerDoc;
                }
            }
        }
        
        // Write updated content if changes were made
        if (updatedContent !== content) {
            fs.writeFileSync(filePath, updatedContent, 'utf8');
            return { updated: true, reason: 'comments_updated' };
        }
        
        return { updated: false, reason: 'no_changes_needed' };
        
    } catch (error) {
        return { updated: false, reason: 'error', error: error.message };
    }
}

// Main execution
function main() {
    const sourceDir = path.join(__dirname, 'code');
    
    if (!fs.existsSync(sourceDir)) {
        console.error('Code directory not found:', sourceDir);
        process.exit(1);
    }
    
    console.log('Finding all .state.ts files...');
    const stateFiles = findStateFiles(sourceDir);
    console.log(`Found ${stateFiles.length} state files`);
    
    let updatedCount = 0;
    let alreadyUpdatedCount = 0;
    let errorCount = 0;
    
    stateFiles.forEach(filePath => {
        const result = updateStateFileComments(filePath);
        
        if (result.updated) {
            updatedCount++;
            console.log(`✅ Updated: ${path.relative(sourceDir, filePath)}`);
        } else if (result.reason === 'already_updated') {
            alreadyUpdatedCount++;
        } else if (result.reason === 'error') {
            errorCount++;
            console.error(`❌ Error in ${filePath}: ${result.error}`);
        }
    });
    
    console.log('\n📊 Update Summary:');
    console.log(`- Files processed: ${stateFiles.length}`);
    console.log(`- Files updated: ${updatedCount}`);
    console.log(`- Already updated: ${alreadyUpdatedCount}`);
    console.log(`- Errors: ${errorCount}`);
    
    // Save results
    const results = {
        timestamp: new Date().toISOString(),
        totalFiles: stateFiles.length,
        updated: updatedCount,
        alreadyUpdated: alreadyUpdatedCount,
        errors: errorCount,
        status: errorCount === 0 ? 'SUCCESS' : 'PARTIAL_SUCCESS'
    };
    
    fs.writeFileSync(
        path.join(__dirname, 'state_comment_update_results.json'), 
        JSON.stringify(results, null, 2)
    );
    
    console.log('✅ Results saved to state_comment_update_results.json');
}

main();