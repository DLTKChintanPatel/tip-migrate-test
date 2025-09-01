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
const pathToMapping = new Map();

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
  
  // Path mapping
  if (mapping.angular_path) {
    pathToMapping.set(mapping.angular_path.toLowerCase(), mapping);
  }
});

// Extract component name from module file
function extractComponentFromModule(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Look for explicit import statement with component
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
    
    // Look for component in imports array (standalone pattern)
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
    
    // Look in exports array
    const exportsMatch = content.match(/exports:\s*\[\s*([^\]]+)\]/s);
    if (exportsMatch) {
      const exports = exportsMatch[1];
      const componentMatch = exports.match(/([A-Z][a-zA-Z]*)/);
      if (componentMatch) {
        return componentMatch[1];
      }
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

// Find mapping using directory-based approach
function findMappingForModule(moduleFilePath, componentName) {
  // Extract directory-based state name
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = relativePath.split('/').filter(part => part && !part.endsWith('.module.ts'));
  
  // Try building state names from path
  const possibleStates = [
    'app.' + pathParts.join('.').toLowerCase(),
    'app.' + pathParts[pathParts.length - 1].toLowerCase(),
    pathParts.join('.').toLowerCase(),
    pathParts[pathParts.length - 1].toLowerCase()
  ];
  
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

// Generate route configuration
function generateRouteConfiguration(componentName, mapping, isModal) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!componentName) {
    return 'RouterModule.forChild([])  // No component found - keeping empty for manual review';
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

// Update module file
function updateModuleWithProperRouting(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    const component = extractComponentFromModule(moduleFilePath);
    const isModal = isModalComponent(moduleFilePath);
    const mapping = findMappingForModule(moduleFilePath, component);
    
    if (!component && !isModal) {
      // Skip files without identifiable components
      return { success: false, reason: 'No component found' };
    }
    
    const newRouterConfig = generateRouteConfiguration(component, mapping, isModal);
    
    // Replace empty routing with new configuration
    const updatedContent = content.replace(
      /RouterModule\.forChild\(\[\]\)\s*\/\/[^\n]*/,
      newRouterConfig
    );
    
    if (updatedContent !== content) {
      fs.writeFileSync(moduleFilePath, updatedContent);
      return { 
        success: true, 
        component, 
        mapping: mapping ? mapping.ui_router_state : 'none',
        isModal,
        configured: component ? true : false
      };
    }
    
    return { success: false, reason: 'No changes needed' };
  } catch (error) {
    return { success: false, reason: error.message };
  }
}

// Check if modal component
function isModalComponent(moduleFilePath) {
  const pathLower = moduleFilePath.toLowerCase();
  return pathLower.includes('modal') || 
         pathLower.includes('popup') || 
         pathLower.includes('dialog') ||
         pathLower.includes('formview') ||
         pathLower.includes('wizard');
}

// Process specific high-priority modules first
function processHighPriorityModules() {
  const highPriorityPatterns = [
    './code/client/src/sm_client/app/components/nonconformance/ncList/ncList.module.ts',
    './code/client/src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.module.ts',
    './code/client/src/sm_client/app/components/workOrderTraveller/workOrderTraveller.module.ts',
    './code/client/src/sm_client/app/components/temperatureControlledMaterial/inventoryMaster/inventoryMaster.module.ts'
  ];
  
  console.log('🎯 Processing high-priority modules...');
  
  const results = [];
  highPriorityPatterns.forEach(moduleFile => {
    if (fs.existsSync(moduleFile)) {
      console.log(`📋 Processing: ${moduleFile}`);
      const result = updateModuleWithProperRouting(moduleFile);
      results.push({ file: moduleFile, ...result });
      
      if (result.success && result.configured) {
        console.log(`   ✅ Configured: ${result.component} → ${result.mapping}`);
      } else {
        console.log(`   ⚠️  ${result.reason || 'Not configured'}`);
      }
    }
  });
  
  return results;
}

// Check for guard import path
function findGuardsDirectory() {
  try {
    const guardFiles = execSync(`find ./code -name "*guard*.ts" -type f`, { encoding: 'utf8' });
    if (guardFiles) {
      const firstGuard = guardFiles.trim().split('\n')[0];
      if (firstGuard) {
        const guardDir = path.dirname(firstGuard);
        console.log(`🔒 Found guards directory: ${guardDir}`);
        return guardDir;
      }
    }
  } catch (error) {
    console.log('⚠️  No guards directory found');
  }
  return null;
}

// Main execution
if (require.main === module) {
  console.log('🔧 Fixing Angular Router Configurations...');
  
  try {
    // Find guards directory
    const guardsDir = findGuardsDirectory();
    
    // Process high-priority modules
    const results = processHighPriorityModules();
    
    // Save results
    fs.writeFileSync('./high_priority_routing_fixes.json', JSON.stringify(results, null, 2));
    
    console.log('\n📊 High-Priority Results:');
    const configured = results.filter(r => r.configured).length;
    const total = results.length;
    console.log(`✅ Configured: ${configured}/${total}`);
    
    if (configured > 0) {
      console.log('\n🎯 Successfully configured modules:');
      results.filter(r => r.configured).forEach(r => {
        console.log(`   • ${r.component} (${r.mapping})`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { updateModuleWithProperRouting, processHighPriorityModules };