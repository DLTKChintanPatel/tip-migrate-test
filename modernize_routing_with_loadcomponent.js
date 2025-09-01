#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Load the mapping data
const mappingsData = JSON.parse(fs.readFileSync('./angular_router_mappings.json', 'utf8'));
const mappings = mappingsData.mappings;

// Create mapping lookup
const stateToMapping = new Map();
mappings.forEach(mapping => {
  if (mapping.ui_router_state) {
    stateToMapping.set(mapping.ui_router_state.toLowerCase(), mapping);
  }
});

// Check if component is standalone
function isStandaloneComponent(componentFilePath) {
  try {
    if (!fs.existsSync(componentFilePath)) return false;
    const content = fs.readFileSync(componentFilePath, 'utf8');
    return content.includes('standalone: true');
  } catch {
    return false;
  }
}

// Extract component info from module
function extractComponentInfo(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Find component import
    const importMatch = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\//);
    if (!importMatch) return null;
    
    const componentName = importMatch[1].trim();
    
    // Build component file path
    const moduleDir = path.dirname(moduleFilePath);
    const componentFileName = path.basename(moduleDir) + '.component.ts';
    const componentFilePath = path.join(moduleDir, componentFileName);
    
    // Check if component is standalone
    const isStandalone = isStandaloneComponent(componentFilePath);
    
    return {
      name: componentName,
      filePath: componentFilePath,
      isStandalone,
      relativePath: `./${componentFileName.replace('.ts', '')}`
    };
  } catch (error) {
    return null;
  }
}

// Find mapping for module
function findMappingForModule(moduleFilePath) {
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = relativePath.split('/').filter(part => part && !part.endsWith('.module.ts'));
  
  // Build possible state names
  const possibleStates = [
    'app.' + pathParts.join('.').toLowerCase(),
    'app.' + pathParts[pathParts.length - 1].toLowerCase()
  ];
  
  // Try parent + child combinations
  if (pathParts.length > 1) {
    const parent = pathParts[pathParts.length - 2];
    const child = pathParts[pathParts.length - 1];
    possibleStates.push(`app.${parent.toLowerCase()}.${child.toLowerCase()}`);
  }
  
  for (const stateName of possibleStates) {
    const mapping = stateToMapping.get(stateName);
    if (mapping) return mapping;
  }
  
  return null;
}

// Generate modern Angular Router configuration with loadComponent
function generateModernRouteConfig(componentInfo, mapping, isModal) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!componentInfo) {
    return 'RouterModule.forChild([])  // No component found';
  }
  
  const { name: componentName, isStandalone, relativePath } = componentInfo;
  
  if (isStandalone) {
    // Use loadComponent for standalone components (Angular 20 best practice)
    const loadComponentPath = relativePath.replace('./', './').replace('.component', '.component');
    
    if (mapping && mapping.is_abstract) {
      return `RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('${loadComponentPath}').then(m => m.${componentName}),
    children: []
  }
])`;
    } else {
      return `RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('${loadComponentPath}').then(m => m.${componentName})
  }
])`;
    }
  } else {
    // Fallback to component for non-standalone
    if (mapping && mapping.is_abstract) {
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
}

// Update module to use loadComponent
function updateModuleToLoadComponent(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Skip if already has loadComponent
    if (content.includes('loadComponent')) {
      return { success: true, action: 'already_modernized' };
    }
    
    // Skip if no RouterModule.forChild
    if (!content.includes('RouterModule.forChild')) {
      return { success: true, action: 'no_routing' };
    }
    
    const componentInfo = extractComponentInfo(moduleFilePath);
    const isModal = moduleFilePath.toLowerCase().includes('modal');
    const mapping = findMappingForModule(moduleFilePath);
    
    if (!componentInfo && !isModal) {
      return { success: true, action: 'no_component' };
    }
    
    const newRouterConfig = generateModernRouteConfig(componentInfo, mapping, isModal);
    
    // Replace existing RouterModule.forChild configuration
    let updatedContent = content;
    
    // Replace various patterns of RouterModule.forChild
    const routerPatterns = [
      /RouterModule\.forChild\(\[\s*{[^}]*}[^\]]*\]\)/s,
      /RouterModule\.forChild\(\[\]\)\s*\/\/[^\n,]*/g,
      /RouterModule\.forChild\(\[\]\)/g
    ];
    
    for (const pattern of routerPatterns) {
      if (pattern.test(updatedContent)) {
        updatedContent = updatedContent.replace(pattern, newRouterConfig);
        break;
      }
    }
    
    // Remove component from imports array if using loadComponent
    if (componentInfo && componentInfo.isStandalone && newRouterConfig.includes('loadComponent')) {
      // Remove component from imports array
      updatedContent = updatedContent.replace(
        new RegExp(`,?\\s*${componentInfo.name}\\s*(?=,|\\])`),
        ''
      );
      
      // Remove component from exports array
      updatedContent = updatedContent.replace(
        new RegExp(`,?\\s*${componentInfo.name}\\s*(?=,|\\])`),
        ''
      );
      
      // Remove component import statement
      updatedContent = updatedContent.replace(
        new RegExp(`import\\s*{\\s*${componentInfo.name}\\s*}\\s*from\\s*['"]\\.\/[^'";]+['"];?\\s*`, 'g'),
        ''
      );
    }
    
    if (updatedContent !== content) {
      fs.writeFileSync(moduleFilePath, updatedContent);
      return { 
        success: true, 
        action: 'modernized',
        component: componentInfo?.name,
        isStandalone: componentInfo?.isStandalone,
        mapping: mapping?.ui_router_state || 'none'
      };
    }
    
    return { success: true, action: 'no_changes' };
    
  } catch (error) {
    return { success: false, reason: error.message };
  }
}

// Process sample of modules to test
function processSampleModules() {
  const sampleModules = [
    './code/client/src/sm_client/app/components/nonconformance/ncList/ncList.module.ts',
    './code/client/src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.module.ts',
    './code/client/src/sm_client/app/components/workOrderTraveller/workOrderTraveller.module.ts',
    './code/client/src/sm_client/app/components/temperatureControlledMaterial/inventoryMaster/inventoryMaster.module.ts'
  ];
  
  console.log('🔄 Modernizing routing with loadComponent for standalone components...');
  
  const results = [];
  sampleModules.forEach(moduleFile => {
    if (fs.existsSync(moduleFile)) {
      console.log(`📋 Processing: ${path.basename(moduleFile)}`);
      const result = updateModuleToLoadComponent(moduleFile);
      results.push({ file: moduleFile, ...result });
      
      if (result.success && result.action === 'modernized') {
        console.log(`   ✅ Modernized: ${result.component} (standalone: ${result.isStandalone})`);
      } else {
        console.log(`   ℹ️  ${result.action || result.reason}`);
      }
    }
  });
  
  return results;
}

// Main execution
if (require.main === module) {
  console.log('⚡ Modernizing Angular Router with loadComponent...');
  
  try {
    const results = processSampleModules();
    
    fs.writeFileSync('./loadcomponent_modernization_results.json', JSON.stringify(results, null, 2));
    
    console.log('\n📊 Modernization Results:');
    const modernized = results.filter(r => r.action === 'modernized').length;
    console.log(`⚡ Modernized with loadComponent: ${modernized}`);
    console.log(`📋 Total processed: ${results.length}`);
    
    if (modernized > 0) {
      console.log('\n✨ Modernized modules now use lazy loading with loadComponent');
    }
    
    console.log('\n📁 Results saved to: loadcomponent_modernization_results.json');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { updateModuleToLoadComponent };