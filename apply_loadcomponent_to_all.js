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
    
    // Also map just the last part of the state
    const stateParts = mapping.ui_router_state.split('.');
    const lastPart = stateParts[stateParts.length - 1];
    stateToMapping.set(lastPart.toLowerCase(), mapping);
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

// Check if module is modal
function isModalComponent(moduleFilePath) {
  const pathLower = moduleFilePath.toLowerCase();
  return pathLower.includes('modal') || 
         pathLower.includes('popup') || 
         pathLower.includes('dialog') ||
         pathLower.includes('formview') ||
         pathLower.includes('wizard');
}

// Generate modern route configuration
function generateModernRouteConfig(componentInfo, mapping, isModal) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!componentInfo) {
    return 'RouterModule.forChild([])  // No component found';
  }
  
  const { name: componentName, isStandalone } = componentInfo;
  
  if (isStandalone) {
    // Use loadComponent for standalone components
    const componentPath = `./${componentName.charAt(0).toLowerCase() + componentName.slice(1).replace('Component', '.component')}`;
    
    if (mapping && mapping.is_abstract) {
      return `RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('${componentPath}').then(m => m.${componentName}),
    children: []
  }
])`;
    } else {
      return `RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('${componentPath}').then(m => m.${componentName})
  }
])`;
    }
  } else {
    // Keep component-based routing for non-standalone
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName}
  }
])`;
  }
}

// Update module file
function updateModuleFile(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Skip if doesn't have RouterModule.forChild
    if (!content.includes('RouterModule.forChild')) {
      return { success: true, action: 'no_routing' };
    }
    
    // Skip if already modernized
    if (content.includes('loadComponent')) {
      return { success: true, action: 'already_modern' };
    }
    
    const componentInfo = extractComponentInfo(moduleFilePath);
    const isModal = isModalComponent(moduleFilePath);
    const mapping = findMappingForModule(moduleFilePath);
    
    const newRouterConfig = generateModernRouteConfig(componentInfo, mapping, isModal);
    
    // Replace RouterModule.forChild configuration
    let updatedContent = content;
    
    // Pattern matching for various RouterModule.forChild formats
    const patterns = [
      /RouterModule\.forChild\(\[\s*{\s*path:\s*'',\s*component:\s*[^}]+}\s*\]\)/s,
      /RouterModule\.forChild\(\[\s*{\s*path:\s*'',\s*component:\s*[^}]+,\s*children:\s*\[\]\s*}\s*\]\)/s,
      /RouterModule\.forChild\(\[\]\)\s*\/\/[^\n,]*/g,
      /RouterModule\.forChild\(\[\]\)/g
    ];
    
    let replaced = false;
    for (const pattern of patterns) {
      if (pattern.test(updatedContent)) {
        updatedContent = updatedContent.replace(pattern, newRouterConfig);
        replaced = true;
        break;
      }
    }
    
    // If using loadComponent, clean up imports and exports
    if (replaced && componentInfo && componentInfo.isStandalone && newRouterConfig.includes('loadComponent')) {
      // Remove component from imports array
      const importsRegex = new RegExp(`(imports:\\s*\\[[^\\]]*),?\\s*${componentInfo.name}\\s*([^\\]]*)\\]`, 's');
      updatedContent = updatedContent.replace(importsRegex, (match, before, after) => {
        const cleanAfter = after.replace(/^,\s*/, '');
        return before + (cleanAfter ? ', ' + cleanAfter : '') + ']';
      });
      
      // Remove component from exports array  
      const exportsRegex = new RegExp(`(exports:\\s*\\[[^\\]]*),?\\s*${componentInfo.name}\\s*([^\\]]*)\\]`, 's');
      updatedContent = updatedContent.replace(exportsRegex, (match, before, after) => {
        const cleanAfter = after.replace(/^,\s*/, '');
        return before + (cleanAfter ? ', ' + cleanAfter : '') + ']';
      });
      
      // Remove import statement for component
      const importRegex = new RegExp(`import\\s*{\\s*${componentInfo.name}\\s*}\\s*from\\s*['"]\\.\/[^'";]+['"];?\\s*\n?`, 'g');
      updatedContent = updatedContent.replace(importRegex, '');
    }
    
    if (updatedContent !== content) {
      fs.writeFileSync(moduleFilePath, updatedContent);
      return { 
        success: true, 
        action: 'updated',
        component: componentInfo?.name,
        isStandalone: componentInfo?.isStandalone,
        usesLoadComponent: newRouterConfig.includes('loadComponent')
      };
    }
    
    return { success: true, action: 'no_changes' };
    
  } catch (error) {
    return { success: false, reason: error.message };
  }
}

// Process all modules with routing configurations
function processAllModulesWithRouting() {
  console.log('🔍 Finding modules with routing configurations...');
  
  let moduleFiles;
  try {
    // Find modules that have RouterModule.forChild (not empty)
    const result = execSync(`find ./code -name "*.module.ts" -exec grep -l "RouterModule\\.forChild" {} \\;`, 
      { encoding: 'utf8' });
    moduleFiles = result.trim().split('\n').filter(line => line.trim());
  } catch (error) {
    console.error('Error finding modules:', error.message);
    return null;
  }
  
  console.log(`📋 Found ${moduleFiles.length} modules with routing`);
  
  const results = {
    total: moduleFiles.length,
    processed: 0,
    updated: 0,
    already_modern: 0,
    no_changes: 0,
    errors: 0,
    standalone_converted: 0,
    details: []
  };
  
  moduleFiles.forEach((moduleFile, index) => {
    if (index % 150 === 0) {
      console.log(`📈 Progress: ${index}/${moduleFiles.length} (${((index/moduleFiles.length)*100).toFixed(1)}%)`);
    }
    
    const result = updateModuleFile(moduleFile);
    results.processed++;
    
    if (result.success) {
      switch (result.action) {
        case 'updated':
          results.updated++;
          if (result.usesLoadComponent) {
            results.standalone_converted++;
          }
          break;
        case 'already_modern':
          results.already_modern++;
          break;
        case 'no_changes':
          results.no_changes++;
          break;
      }
    } else {
      results.errors++;
    }
    
    // Store sample details
    if (index < 20 || result.action === 'updated') {
      results.details.push({
        file: moduleFile,
        component: result.component,
        action: result.action,
        isStandalone: result.isStandalone,
        usesLoadComponent: result.usesLoadComponent
      });
    }
  });
  
  return results;
}

// Main execution for full processing
if (process.argv.includes('--all')) {
  console.log('⚡ Applying loadComponent to ALL modules...');
  
  try {
    const results = processAllModulesWithRouting();
    
    if (results) {
      fs.writeFileSync('./complete_loadcomponent_results.json', JSON.stringify(results, null, 2));
      
      console.log('\n📊 COMPLETE RESULTS:');
      console.log(`📁 Total modules: ${results.total}`);
      console.log(`✅ Updated with modern routing: ${results.updated}`);
      console.log(`⚡ Converted to loadComponent: ${results.standalone_converted}`);
      console.log(`📋 Already modern: ${results.already_modern}`);
      console.log(`⏭️  No changes needed: ${results.no_changes}`);
      console.log(`❌ Errors: ${results.errors}`);
      
      const modernizationRate = ((results.standalone_converted / results.total) * 100).toFixed(1);
      console.log(`\n🎯 Modernization Rate: ${modernizationRate}%`);
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}