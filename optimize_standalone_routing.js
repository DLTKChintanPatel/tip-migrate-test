const fs = require('fs');
const path = require('path');

/**
 * Angular 20 Standalone Component Router Optimization Script
 * 
 * This script converts loadChildren to loadComponent for standalone components
 * and optimizes routing configurations for Angular 20 best practices.
 */

const basePath = './code/client/src/sm_client/app/components';

// Track conversion results
const conversionResults = {
    totalFiles: 0,
    converted: 0,
    skipped: 0,
    errors: [],
    conversions: []
};

/**
 * Find all routing module files
 */
function findRoutingModules(dir) {
    const files = [];
    
    function traverse(currentDir) {
        try {
            const items = fs.readdirSync(currentDir);
            
            for (const item of items) {
                const fullPath = path.join(currentDir, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    traverse(fullPath);
                } else if (item.endsWith('-routing.module.ts')) {
                    files.push(fullPath);
                }
            }
        } catch (error) {
            console.error(`Error reading directory ${currentDir}:`, error.message);
        }
    }
    
    traverse(dir);
    return files;
}

/**
 * Check if a component is standalone
 */
function isStandaloneComponent(componentPath) {
    try {
        if (!fs.existsSync(componentPath)) {
            return false;
        }
        
        const content = fs.readFileSync(componentPath, 'utf8');
        return content.includes('standalone: true');
    } catch (error) {
        return false;
    }
}

/**
 * Convert loadChildren to loadComponent for standalone components
 */
function optimizeRoutingModule(filePath) {
    try {
        console.log(`\nProcessing: ${filePath}`);
        
        let content = fs.readFileSync(filePath, 'utf8');
        const originalContent = content;
        
        // Extract loadChildren patterns
        const loadChildrenPattern = /loadChildren:\s*\(\)\s*=>\s*import\(['"`]([^'"`]+)['"`]\)\.then\(m\s*=>\s*m\.(\w+)\)/g;
        
        let match;
        let hasChanges = false;
        
        while ((match = loadChildrenPattern.exec(content)) !== null) {
            const [fullMatch, modulePath, moduleClassName] = match;
            
            console.log(`  Found loadChildren: ${modulePath} -> ${moduleClassName}`);
            
            // Determine the component path from module path
            // Example: './ncList/ncList.module' -> './ncList/ncList.component'
            const componentPath = modulePath.replace(/\.module$/, '.component');
            const componentName = moduleClassName.replace(/Module$/, 'Component');
            
            // Check if the corresponding component file exists and is standalone
            const componentFilePath = path.resolve(path.dirname(filePath), componentPath + '.ts');
            
            if (isStandaloneComponent(componentFilePath)) {
                console.log(`    ✅ Converting to loadComponent: ${componentName}`);
                
                // Replace loadChildren with loadComponent
                const newLoadComponent = `loadComponent: () => import('${componentPath}').then(m => m.${componentName})`;
                content = content.replace(fullMatch, newLoadComponent);
                hasChanges = true;
                
                conversionResults.conversions.push({
                    file: filePath,
                    from: fullMatch,
                    to: newLoadComponent,
                    componentPath: componentFilePath
                });
            } else {
                console.log(`    ⏭️  Skipping (not standalone or not found): ${componentFilePath}`);
                conversionResults.skipped++;
            }
        }
        
        if (hasChanges) {
            // Write the updated content
            fs.writeFileSync(filePath, content);
            console.log(`  ✅ Updated: ${filePath}`);
            conversionResults.converted++;
        } else {
            console.log(`  ⏭️  No changes needed: ${filePath}`);
        }
        
    } catch (error) {
        console.error(`❌ Error processing ${filePath}:`, error.message);
        conversionResults.errors.push({
            file: filePath,
            error: error.message
        });
    }
}

/**
 * Main execution function
 */
function main() {
    console.log('🚀 Starting Angular 20 Standalone Component Router Optimization');
    console.log('====================================================================');
    
    if (!fs.existsSync(basePath)) {
        console.error(`❌ Base path not found: ${basePath}`);
        return;
    }
    
    // Find all routing module files
    const routingFiles = findRoutingModules(basePath);
    conversionResults.totalFiles = routingFiles.length;
    
    console.log(`\n📁 Found ${routingFiles.length} routing module files`);
    
    // Process each routing module
    for (const filePath of routingFiles) {
        optimizeRoutingModule(filePath);
    }
    
    // Generate summary report
    console.log('\n📊 OPTIMIZATION SUMMARY');
    console.log('====================================');
    console.log(`Total files processed: ${conversionResults.totalFiles}`);
    console.log(`Successfully converted: ${conversionResults.converted}`);
    console.log(`Skipped (not standalone): ${conversionResults.skipped}`);
    console.log(`Errors: ${conversionResults.errors.length}`);
    
    if (conversionResults.conversions.length > 0) {
        console.log('\n✅ SUCCESSFUL CONVERSIONS:');
        conversionResults.conversions.forEach((conv, index) => {
            console.log(`${index + 1}. ${path.basename(conv.file)}`);
            console.log(`   ${conv.from.substring(0, 80)}...`);
            console.log(`   -> ${conv.to.substring(0, 80)}...`);
        });
    }
    
    if (conversionResults.errors.length > 0) {
        console.log('\n❌ ERRORS:');
        conversionResults.errors.forEach((error, index) => {
            console.log(`${index + 1}. ${error.file}: ${error.error}`);
        });
    }
    
    // Save detailed results
    fs.writeFileSync('./angular_20_routing_optimization_results.json', JSON.stringify(conversionResults, null, 2));
    console.log('\n📄 Detailed results saved to: angular_20_routing_optimization_results.json');
    
    console.log('\n🎯 Angular 20 Router Optimization Complete!');
}

// Run the script
main();