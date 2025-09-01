#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Load the mapping data
const mappingsData = JSON.parse(fs.readFileSync('./angular_router_mappings.json', 'utf8'));
const mappings = mappingsData.mappings;

// Create comprehensive mapping lookup
const stateToMapping = new Map();
const componentToMapping = new Map();

mappings.forEach(mapping => {
  // State name mapping
  if (mapping.ui_router_state) {
    stateToMapping.set(mapping.ui_router_state.toLowerCase(), mapping);
    
    // Also map just the last part of the state
    const stateParts = mapping.ui_router_state.split('.');
    const lastPart = stateParts[stateParts.length - 1];
    stateToMapping.set(lastPart.toLowerCase(), mapping);
  }
  
  // Component name mapping with variations
  if (mapping.component) {
    const comp = mapping.component.toLowerCase();
    componentToMapping.set(comp, mapping);
    componentToMapping.set(comp.replace('component', ''), mapping);
    componentToMapping.set(comp + 'component', mapping);
  }
});

// Extract component name from module file
function extractComponentFromModule(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Strategy 1: Look for explicit import from local component file
    const importMatches = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\//g);
    if (importMatches) {
      for (const match of importMatches) {
        const componentMatch = match.match(/import\s*{\s*([^}]+)\s*}/);
        if (componentMatch) {
          const imported = componentMatch[1].trim();
          if (imported && !imported.includes('Module') && imported.match(/^[A-Z]/)) {
            return imported;
          }
        }
      }
    }
    
    // Strategy 2: Look for component in exports array
    const exportsMatch = content.match(/exports:\s*\[\s*([^\]]+)\]/s);
    if (exportsMatch) {
      const exports = exportsMatch[1].trim();
      const lines = exports.split(',').map(line => line.trim()).filter(line => line);
      const componentLine = lines.find(line => 
        line && !line.includes('Module') && line.match(/^[A-Z][a-zA-Z]*$/)
      );
      if (componentLine) {
        return componentLine;
      }
    }
    
    // Strategy 3: Look for component in imports array (standalone)
    const importsMatch = content.match(/imports:\s*\[\s*([^\]]+)\]/s);
    if (importsMatch) {
      const imports = importsMatch[1];
      const lines = imports.split(',').map(line => line.trim()).filter(line => line);
      
      // Find component - usually the last non-module import
      for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i].replace(/^\/\/.*/, '').trim();
        if (line && 
            !line.includes('Module') && 
            !line.includes('RouterModule') &&
            !line.includes('//') &&
            line.match(/^[A-Z][a-zA-Z]*$/)) {
          return line;
        }
      }
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

// Find mapping for module
function findMappingForModule(moduleFilePath, componentName) {
  // Extract path-based state name
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = relativePath.split('/').filter(part => part && !part.endsWith('.module.ts'));
  
  // Build possible state names from directory structure
  const possibleStates = [];
  
  // Full path
  possibleStates.push('app.' + pathParts.join('.').toLowerCase());
  
  // Last directory
  if (pathParts.length > 0) {
    possibleStates.push('app.' + pathParts[pathParts.length - 1].toLowerCase());
  }
  
  // Try parent + child combinations
  if (pathParts.length > 1) {
    const parent = pathParts[pathParts.length - 2];
    const child = pathParts[pathParts.length - 1];
    possibleStates.push(`app.${parent.toLowerCase()}.${child.toLowerCase()}`);
  }
  
  // Try each possible state name
  for (const stateName of possibleStates) {
    const mapping = stateToMapping.get(stateName);
    if (mapping) return mapping;
  }
  
  // Try component name if provided
  if (componentName) {
    const mapping = componentToMapping.get(componentName.toLowerCase());
    if (mapping) return mapping;
  }
  
  return null;
}

// Check if module is modal
function isModalComponent(moduleFilePath) {
  const pathLower = moduleFilePath.toLowerCase();
  return pathLower.includes('modal') || 
         pathLower.includes('popup') || 
         pathLower.includes('dialog') ||
         pathLower.includes('formview') ||
         pathLower.includes('wizard');
}

// Generate route configuration
function generateRouteConfiguration(componentName, mapping, isModal) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!componentName) {
    return 'RouterModule.forChild([])  // No component found - keeping empty';
  }
  
  if (!mapping) {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName}
  }
])`;
  }
  
  if (mapping.is_abstract) {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    children: []
  }
])`;
  } else {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName}
  }
])`;
  }
}

// Update single module file
function updateModuleFile(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    const component = extractComponentFromModule(moduleFilePath);
    const isModal = isModalComponent(moduleFilePath);
    const mapping = findMappingForModule(moduleFilePath, component);
    
    if (!component && !isModal) {
      return { success: true, reason: 'No component found - keeping empty', action: 'skipped' };
    }
    
    const newRouterConfig = generateRouteConfiguration(component, mapping, isModal);
    
    // Replace the existing RouterModule.forChild configuration
    let updatedContent = content;
    
    // Pattern 1: RouterModule.forChild([]) with comment
    updatedContent = updatedContent.replace(
      /RouterModule\.forChild\(\[\]\)\s*\/\/[^\n,]*/g,
      newRouterConfig
    );
    
    // Pattern 2: Just RouterModule.forChild([])
    updatedContent = updatedContent.replace(
      /RouterModule\.forChild\(\[\]\)/g,
      newRouterConfig
    );
    
    if (updatedContent !== content) {
      fs.writeFileSync(moduleFilePath, updatedContent);
      return { 
        success: true, 
        component, 
        mapping: mapping ? mapping.ui_router_state : 'none',
        isModal,
        action: component ? 'configured' : 'left_empty'
      };
    }
    
    return { success: true, reason: 'No changes needed', action: 'skipped' };
  } catch (error) {
    return { success: false, reason: error.message, action: 'error' };
  }
}

// Process all modules
function processAllModules() {
  console.log('🔍 Finding all modules with empty routing...');
  
  let moduleFiles;
  try {
    const result = execSync(`find ./code -name "*.module.ts" -exec grep -l "RouterModule\\.forChild" {} \\;`, 
      { encoding: 'utf8' });
    moduleFiles = result.trim().split('\n').filter(line => line.trim());
  } catch (error) {
    console.error('Error finding modules:', error.message);
    return null;
  }
  
  console.log(`📋 Found ${moduleFiles.length} modules to process`);
  
  const results = {
    total: moduleFiles.length,
    processed: 0,
    configured: 0,
    modal: 0,
    left_empty: 0,
    skipped: 0,
    errors: 0,
    details: []
  };
  
  // Process each module
  moduleFiles.forEach((moduleFile, index) => {
    if (index % 200 === 0) {
      console.log(`📈 Progress: ${index}/${moduleFiles.length} (${((index/moduleFiles.length)*100).toFixed(1)}%)`);
    }
    
    const result = updateModuleFile(moduleFile);
    results.processed++;
    
    switch (result.action) {
      case 'configured':
        results.configured++;
        break;
      case 'skipped':
        results.skipped++;
        break;
      case 'error':
        results.errors++;
        break;
      default:
        if (result.isModal) {
          results.modal++;
        } else {
          results.left_empty++;
        }
    }
    
    // Store sample details
    if (index < 50 || result.action === 'configured') {
      results.details.push({
        file: moduleFile,
        component: result.component,
        mapping: result.mapping,
        action: result.action,
        isModal: result.isModal
      });
    }
  });
  
  return results;
}

// Main execution
if (require.main === module) {
  console.log('🚀 Configuring ALL Angular Router Modules...');
  
  try {
    const results = processAllModules();
    
    if (!results) {
      console.error('❌ Failed to process modules');
      process.exit(1);
    }
    
    // Save detailed results
    fs.writeFileSync('./final_routing_configuration_results.json', JSON.stringify(results, null, 2));
    
    console.log('\n📊 FINAL RESULTS:');
    console.log(`📁 Total modules processed: ${results.total}`);
    console.log(`✅ Routing configured: ${results.configured}`);
    console.log(`🗨️  Modal components (kept empty): ${results.modal}`);
    console.log(`📝 Left empty (no component): ${results.left_empty}`);
    console.log(`⏭️  Skipped (no changes): ${results.skipped}`);
    console.log(`❌ Errors: ${results.errors}`);
    
    const configurationRate = ((results.configured / results.total) * 100).toFixed(1);
    console.log(`\n🎯 Configuration Rate: ${configurationRate}%`);
    
    // Show sample configured modules
    const configuredModules = results.details.filter(d => d.action === 'configured');
    if (configuredModules.length > 0) {
      console.log('\n✨ Sample configured modules:');
      configuredModules.slice(0, 10).forEach(m => {
        console.log(`   • ${m.component} → ${m.mapping}`);
      });
    }
    
    console.log('\n📁 Results saved to: final_routing_configuration_results.json');
    
  } catch (error) {
    console.error('❌ Critical error:', error);
    process.exit(1);
  }
}

module.exports = { processAllModules };