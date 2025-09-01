#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Find modules with syntax errors in loadComponent
function findAndFixSyntaxErrors() {
  console.log('🔍 Finding and fixing loadComponent syntax errors...');
  
  try {
    // Find files with malformed loadComponent syntax
    const result = execSync(`grep -r "loadComponent.*\\.then(m => m\\., )" ./code --include="*.ts" -l`, 
      { encoding: 'utf8' });
    const errorFiles = result.trim().split('\n').filter(line => line.trim());
    
    console.log(`🚨 Found ${errorFiles.length} files with syntax errors`);
    
    const fixResults = [];
    
    errorFiles.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        
        // Fix the malformed loadComponent syntax
        const fixedContent = content.replace(
          /loadComponent:\s*\(\)\s*=>\s*import\('([^']+)'\)\.then\(m\s*=>\s*m\.,\s*\)/g,
          (match, importPath) => {
            // Extract component name from the file path
            const componentName = extractComponentNameFromPath(file);
            return `loadComponent: () => import('${importPath}').then(m => m.${componentName})`;
          }
        );
        
        if (fixedContent !== content) {
          fs.writeFileSync(file, fixedContent);
          fixResults.push({ file, fixed: true });
          console.log(`✅ Fixed: ${file}`);
        } else {
          fixResults.push({ file, fixed: false, reason: 'No changes needed' });
        }
        
      } catch (error) {
        fixResults.push({ file, fixed: false, reason: error.message });
        console.error(`❌ Error fixing ${file}:`, error.message);
      }
    });
    
    return fixResults;
    
  } catch (error) {
    console.log('ℹ️  No syntax errors found or error searching:', error.message);
    return [];
  }
}

// Extract component name from file path
function extractComponentNameFromPath(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Look for import from local component
    const importMatch = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\//);
    if (importMatch) {
      return importMatch[1].trim();
    }
    
    // Fallback: derive from directory name
    const dirName = path.basename(path.dirname(moduleFilePath));
    const componentName = dirName.charAt(0).toUpperCase() + dirName.slice(1) + 'Component';
    return componentName;
    
  } catch (error) {
    // Last fallback
    const dirName = path.basename(path.dirname(moduleFilePath));
    return dirName.charAt(0).toUpperCase() + dirName.slice(1) + 'Component';
  }
}

// Validate routing configurations
function validateRoutingConfigurations() {
  console.log('🔍 Validating routing configurations...');
  
  try {
    // Find modules with loadComponent
    const loadComponentResult = execSync(`grep -r "loadComponent" ./code --include="*.module.ts" -l`, 
      { encoding: 'utf8' });
    const loadComponentFiles = loadComponentResult.trim().split('\n').filter(line => line.trim());
    
    // Find modules with component-based routing
    const componentResult = execSync(`grep -r "component:" ./code --include="*.module.ts" -l`, 
      { encoding: 'utf8' });
    const componentFiles = componentResult.trim().split('\n').filter(line => line.trim());
    
    // Find modules still with empty routing
    const emptyResult = execSync(`grep -r "RouterModule\\.forChild(\\[\\])" ./code --include="*.ts" -l`, 
      { encoding: 'utf8' });
    const emptyFiles = emptyResult.trim().split('\n').filter(line => line.trim());
    
    const validation = {
      loadComponent_modules: loadComponentFiles.length,
      component_modules: componentFiles.length,
      empty_modules: emptyFiles.length,
      total_analyzed: loadComponentFiles.length + componentFiles.length + emptyFiles.length
    };
    
    console.log('\n📊 Routing Configuration Validation:');
    console.log(`⚡ loadComponent modules: ${validation.loadComponent_modules}`);
    console.log(`🔧 component modules: ${validation.component_modules}`);
    console.log(`📝 empty modules: ${validation.empty_modules}`);
    console.log(`📁 total analyzed: ${validation.total_analyzed}`);
    
    return validation;
    
  } catch (error) {
    console.error('Error during validation:', error.message);
    return null;
  }
}

// Main execution
if (require.main === module) {
  console.log('🔧 Fixing loadComponent Syntax and Validating...');
  
  try {
    // Fix syntax errors
    const fixResults = findAndFixSyntaxErrors();
    
    // Validate overall configuration
    const validation = validateRoutingConfigurations();
    
    // Save results
    const results = {
      syntax_fixes: fixResults,
      validation,
      timestamp: new Date().toISOString()
    };
    
    fs.writeFileSync('./routing_validation_results.json', JSON.stringify(results, null, 2));
    
    console.log('\n✅ Validation Complete');
    console.log('📁 Results saved to: routing_validation_results.json');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { findAndFixSyntaxErrors, validateRoutingConfigurations };