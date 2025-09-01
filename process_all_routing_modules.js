#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Load the mapping data
const mappingsData = JSON.parse(fs.readFileSync('./angular_router_mappings.json', 'utf8'));
const mappings = mappingsData.mappings;

// Create mapping lookup
const componentToMapping = new Map();
const pathToMapping = new Map();

mappings.forEach(mapping => {
  if (mapping.component) {
    componentToMapping.set(mapping.component.toLowerCase(), mapping);
  }
  pathToMapping.set(mapping.angular_path.toLowerCase(), mapping);
  
  // Also add variations
  if (mapping.ui_router_state) {
    const stateParts = mapping.ui_router_state.split('.');
    const lastPart = stateParts[stateParts.length - 1];
    pathToMapping.set(lastPart.toLowerCase(), mapping);
  }
});

// Get all modules with empty routing
function getAllModulesWithEmptyRouting() {
  try {
    const result = execSync(`find ./code -name "*.module.ts" -exec grep -l "RouterModule\\.forChild(\\[\\])" {} \\;`, 
      { encoding: 'utf8' });
    return result.trim().split('\n').filter(line => line.trim());
  } catch (error) {
    console.error('Error finding modules:', error.message);
    return [];
  }
}

// Extract component from module
function extractComponentFromModule(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Look for component in imports array (most reliable for standalone)
    const importsMatch = content.match(/imports:\s*\[\s*([^\]]+)\]/s);
    if (importsMatch) {
      const imports = importsMatch[1];
      const lines = imports.split(',').map(line => line.trim()).filter(line => line);
      
      // Find standalone component (usually appears in imports after other modules)
      for (const line of lines) {
        const cleanLine = line.replace(/^\/\/.*/, '').trim();
        if (cleanLine && 
            !cleanLine.includes('Module') && 
            !cleanLine.includes('RouterModule') &&
            !cleanLine.includes('//') &&
            cleanLine.match(/^[A-Z][a-zA-Z]*$/)) {
          return cleanLine;
        }
      }
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

// Check if component is modal
function isModalComponent(moduleFilePath) {
  const pathLower = moduleFilePath.toLowerCase();
  return pathLower.includes('modal') || 
         pathLower.includes('popup') || 
         pathLower.includes('dialog') ||
         pathLower.includes('formview') ||
         pathLower.includes('wizard');
}

// Find mapping using multiple strategies
function findMappingForModule(moduleFilePath, componentName) {
  if (!componentName) return null;
  
  // Strategy 1: Exact component match
  let mapping = componentToMapping.get(componentName.toLowerCase());
  if (mapping) return mapping;
  
  // Strategy 2: Component with/without 'Component' suffix
  const variations = [
    componentName.toLowerCase(),
    (componentName + 'component').toLowerCase(),
    componentName.toLowerCase().replace('component', ''),
    componentName.toLowerCase().replace(/component$/, '')
  ];
  
  for (const variation of variations) {
    mapping = componentToMapping.get(variation);
    if (mapping) return mapping;
  }
  
  // Strategy 3: Path-based matching
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = relativePath.split('/').filter(part => part && part.endsWith('.module.ts') === false);
  
  // Try each path part
  for (const part of pathParts) {
    mapping = pathToMapping.get(part.toLowerCase());
    if (mapping) return mapping;
  }
  
  // Strategy 4: Directory name matching
  const moduleDir = pathParts[pathParts.length - 1];
  if (moduleDir) {
    mapping = pathToMapping.get(moduleDir.toLowerCase());
    if (mapping) return mapping;
  }
  
  return null;
}

// Generate proper route configuration
function generateRouteConfiguration(componentName, mapping, isModal, moduleFilePath) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!mapping || !componentName) {
    return 'RouterModule.forChild([])  // No mapping found - keeping empty for manual review';
  }
  
  if (mapping.is_abstract) {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    canActivate: [ModuleAccessGuard],
    children: []
  }
])`;
  } else {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    canActivate: [ModuleAccessGuard]
  }
])`;
  }
}

// Calculate correct import path for ModuleAccessGuard
function calculateGuardImportPath(moduleFilePath) {
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const depth = relativePath.split('/').length - 1; // -1 for the file itself
  const parentPath = '../'.repeat(depth);
  return `${parentPath}guards/module-access.guard`;
}

// Update module file with new routing configuration
function updateModuleFile(moduleFilePath, component, mapping, isModal) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    const newRouterConfig = generateRouteConfiguration(component, mapping, isModal, moduleFilePath);
    
    // Replace RouterModule.forChild([])
    let updatedContent = content.replace(
      /RouterModule\.forChild\(\[\]\)/,
      newRouterConfig
    );
    
    // Add ModuleAccessGuard import if needed and not already present
    const needsGuardImport = newRouterConfig.includes('ModuleAccessGuard') && 
                           !content.includes('ModuleAccessGuard');
    
    if (needsGuardImport) {
      const guardImportPath = calculateGuardImportPath(moduleFilePath);
      
      // Find RouterModule import line and add guard import after it
      const routerImportMatch = content.match(/import\s*{\s*[^}]*RouterModule[^}]*\}\s*from\s*["']@angular\/router["'];?/);
      if (routerImportMatch) {
        updatedContent = updatedContent.replace(
          routerImportMatch[0],
          `${routerImportMatch[0]}\nimport { ModuleAccessGuard } from '${guardImportPath}';`
        );
      }
    }
    
    fs.writeFileSync(moduleFilePath, updatedContent);
    return { success: true, needsGuardImport };
  } catch (error) {
    console.error(`Error updating ${moduleFilePath}:`, error.message);
    return { success: false, error: error.message };
  }
}

// Process modules in batches
function processAllModules() {
  const moduleFiles = getAllModulesWithEmptyRouting();
  console.log(`\n🚀 Processing ${moduleFiles.length} modules with empty routing...`);
  
  const results = {
    total: moduleFiles.length,
    processed: 0,
    updated: 0,
    skipped: 0,
    errors: 0,
    routable: 0,
    abstract: 0,
    modal: 0,
    unmatched: 0,
    details: []
  };
  
  moduleFiles.forEach((moduleFile, index) => {
    if (index % 100 === 0) {
      console.log(`📋 Processing module ${index + 1}/${moduleFiles.length}`);
    }
    
    try {
      const component = extractComponentFromModule(moduleFile);
      const isModal = isModalComponent(moduleFile);
      const mapping = findMappingForModule(moduleFile, component);
      
      // Classify component
      let category = 'unmatched';
      if (isModal) {
        category = 'modal';
        results.modal++;
      } else if (mapping && mapping.is_abstract) {
        category = 'abstract';
        results.abstract++;
      } else if (mapping) {
        category = 'routable';
        results.routable++;
      } else {
        results.unmatched++;
      }
      
      // Update the module file
      const updateResult = updateModuleFile(moduleFile, component, mapping, isModal);
      
      results.processed++;
      if (updateResult.success) {
        results.updated++;
      } else {
        results.errors++;
      }
      
      // Store details for first 20 modules (sample)
      if (index < 20) {
        results.details.push({
          file: moduleFile,
          component,
          mapping: mapping ? mapping.ui_router_state : 'none',
          category,
          success: updateResult.success
        });
      }
      
    } catch (error) {
      console.error(`❌ Error processing ${moduleFile}:`, error.message);
      results.errors++;
    }
  });
  
  return results;
}

// Main execution
if (require.main === module) {
  console.log('🎯 Angular Router Configuration: Processing ALL modules');
  
  try {
    const results = processAllModules();
    
    // Save results
    fs.writeFileSync('./routing_configuration_results.json', JSON.stringify(results, null, 2));
    
    console.log('\n📊 Final Results:');
    console.log(`📁 Total modules: ${results.total}`);
    console.log(`✅ Successfully updated: ${results.updated}`);
    console.log(`❌ Errors: ${results.errors}`);
    console.log(`\n📋 Classification:`);
    console.log(`   🔗 Routable components: ${results.routable}`);
    console.log(`   📂 Abstract parents: ${results.abstract}`);
    console.log(`   🗨️  Modal components: ${results.modal}`);
    console.log(`   ❓ Unmatched: ${results.unmatched}`);
    
    const successRate = ((results.updated / results.total) * 100).toFixed(1);
    console.log(`\n🎯 Success Rate: ${successRate}%`);
    
    console.log('\n📁 Results saved to: routing_configuration_results.json');
    
  } catch (error) {
    console.error('❌ Critical error:', error);
    process.exit(1);
  }
}

module.exports = { processAllModules };