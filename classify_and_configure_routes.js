#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Load the mapping data
const mappingsData = JSON.parse(fs.readFileSync('./angular_router_mappings.json', 'utf8'));
const mappings = mappingsData.mappings;

// Read the list of modules with empty routing
function getModulesWithEmptyRouting() {
  const { execSync } = require('child_process');
  const result = execSync(`grep -r "RouterModule\\.forChild\\(\\[\\]\\)" ./code --include="*.ts" -l`, { encoding: 'utf8' });
  return result.trim().split('\n').filter(line => line.trim());
}

// Extract component name from module file
function extractComponentFromModule(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Look for component import statements
    const importMatch = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\//);
    if (importMatch) {
      const importedItems = importMatch[1].split(',').map(item => item.trim());
      // Find the one that looks like a component (ends with Component or matches other patterns)
      const componentCandidate = importedItems.find(item => 
        item.includes('Component') || 
        item.match(/^[A-Z][a-zA-Z]+$/) // PascalCase without Component suffix
      );
      if (componentCandidate) {
        return componentCandidate;
      }
    }
    
    // Fallback: look for exports in the imports array
    const importsMatch = content.match(/imports:\s*\[\s*([^}]+)\]/s);
    if (importsMatch) {
      const imports = importsMatch[1];
      const componentMatch = imports.match(/([A-Z][a-zA-Z]+(?:Component)?)/);
      if (componentMatch) {
        return componentMatch[1];
      }
    }
    
    return null;
  } catch (error) {
    console.error(`Error reading module file ${moduleFilePath}:`, error.message);
    return null;
  }
}

// Check if component has a corresponding state file
function hasStateFile(moduleFilePath) {
  const dir = path.dirname(moduleFilePath);
  const stateFilePath = path.join(dir, path.basename(dir) + '.state.ts');
  return fs.existsSync(stateFilePath);
}

// Find matching mapping for component/module
function findMapping(moduleFilePath, componentName) {
  const modulePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = modulePath.split('/');
  
  // Try to find mapping by component name
  let mapping = mappings.find(m => m.component === componentName);
  if (mapping) return mapping;
  
  // Try to find by partial path matching
  const moduleDir = pathParts[pathParts.length - 2]; // parent directory name
  mapping = mappings.find(m => m.angular_path.includes(moduleDir.toLowerCase()));
  if (mapping) return mapping;
  
  // Try exact path matching
  const fullPath = pathParts.join('/').toLowerCase();
  mapping = mappings.find(m => 
    m.angular_path.toLowerCase().includes(moduleDir.toLowerCase()) ||
    fullPath.includes(m.angular_path.toLowerCase())
  );
  
  return mapping;
}

// Generate route configuration for different types
function generateRouteConfig(moduleInfo) {
  const { component, mapping, hasState, isModal } = moduleInfo;
  
  if (isModal) {
    return `RouterModule.forChild([])  // Modal component - no routing needed`;
  }
  
  if (!mapping) {
    return `RouterModule.forChild([])  // No mapping found - manual review needed`;
  }
  
  const componentName = component;
  const guards = ['ModuleAccessGuard'];
  
  if (mapping.is_abstract) {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    canActivate: [${guards.join(', ')}],
    children: [
      {
        path: '',
        redirectTo: '${mapping.angular_path}',
        pathMatch: 'full'
      }
    ]
  }
])`;
  } else {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    canActivate: [${guards.join(', ')}]
  }
])`;
  }
}

// Check if module is modal-like (has "modal" in path or no state file)
function isModalComponent(moduleFilePath) {
  return moduleFilePath.includes('modal') || 
         moduleFilePath.includes('Modal') ||
         moduleFilePath.includes('popup') ||
         moduleFilePath.includes('dialog');
}

// Main classification function
function classifyAndConfigureModules() {
  const moduleFiles = getModulesWithEmptyRouting();
  const classification = {
    routable: [],
    abstract: [],
    modal: [],
    unmatched: []
  };
  
  console.log(`\nProcessing ${moduleFiles.length} modules with empty routing...`);
  
  moduleFiles.forEach((moduleFile, index) => {
    if (index % 100 === 0) {
      console.log(`Processing module ${index + 1}/${moduleFiles.length}`);
    }
    
    const component = extractComponentFromModule(moduleFile);
    const hasState = hasStateFile(moduleFile);
    const isModal = isModalComponent(moduleFile);
    const mapping = findMapping(moduleFile, component);
    
    const moduleInfo = {
      path: moduleFile,
      component,
      mapping,
      hasState,
      isModal,
      routeConfig: generateRouteConfig({ component, mapping, hasState, isModal })
    };
    
    if (isModal) {
      classification.modal.push(moduleInfo);
    } else if (mapping && mapping.is_abstract) {
      classification.abstract.push(moduleInfo);
    } else if (mapping) {
      classification.routable.push(moduleInfo);
    } else {
      classification.unmatched.push(moduleInfo);
    }
  });
  
  return classification;
}

// Generate configuration files
function generateConfigurationFiles(classification) {
  const summary = {
    total_modules: Object.values(classification).reduce((sum, arr) => sum + arr.length, 0),
    routable: classification.routable.length,
    abstract: classification.abstract.length,
    modal: classification.modal.length,
    unmatched: classification.unmatched.length,
    timestamp: new Date().toISOString()
  };
  
  fs.writeFileSync('./module_classification.json', JSON.stringify(classification, null, 2));
  fs.writeFileSync('./routing_configuration_summary.json', JSON.stringify(summary, null, 2));
  
  console.log('\nClassification Summary:');
  console.log(`📁 Total modules: ${summary.total_modules}`);
  console.log(`✅ Routable components: ${summary.routable}`);
  console.log(`🔗 Abstract parent components: ${summary.abstract}`);
  console.log(`🗨️  Modal components: ${summary.modal}`);
  console.log(`❓ Unmatched components: ${summary.unmatched}`);
  
  return summary;
}

// Execute the classification
if (require.main === module) {
  try {
    const classification = classifyAndConfigureModules();
    const summary = generateConfigurationFiles(classification);
    
    console.log('\n📋 Configuration files generated:');
    console.log('- module_classification.json (detailed classification)');
    console.log('- routing_configuration_summary.json (summary stats)');
    
    // Show sample configurations
    console.log('\n📖 Sample Route Configurations:');
    if (classification.routable.length > 0) {
      console.log('\n✅ Routable Component Example:');
      console.log(classification.routable[0].routeConfig);
    }
    if (classification.abstract.length > 0) {
      console.log('\n🔗 Abstract Parent Component Example:');
      console.log(classification.abstract[0].routeConfig);
    }
    
  } catch (error) {
    console.error('Error during classification:', error);
    process.exit(1);
  }
}

module.exports = { classifyAndConfigureModules, generateConfigurationFiles };