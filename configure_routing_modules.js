#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Load the mapping data
const mappingsData = JSON.parse(fs.readFileSync('./angular_router_mappings.json', 'utf8'));
const mappings = mappingsData.mappings;

// Create mapping lookup by component name and path
const componentToMapping = new Map();
const pathToMapping = new Map();

mappings.forEach(mapping => {
  if (mapping.component) {
    componentToMapping.set(mapping.component.toLowerCase(), mapping);
  }
  pathToMapping.set(mapping.angular_path.toLowerCase(), mapping);
});

// Extract component name from module file
function extractComponentFromModule(moduleFilePath) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Look for component in imports array (standalone components)
    const importsMatch = content.match(/imports:\s*\[\s*([^\]]+)\]/s);
    if (importsMatch) {
      const imports = importsMatch[1];
      // Find standalone component (usually last import before RouterModule)
      const lines = imports.split(',').map(line => line.trim()).filter(line => line);
      // Component is usually just before RouterModule.forChild
      for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i].replace(/^\/\/.*/, '').trim();
        if (line && !line.includes('Module') && !line.includes('RouterModule') && !line.includes('//')) {
          return line;
        }
      }
    }
    
    // Fallback: look for import statements
    const importMatch = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\//);
    if (importMatch) {
      const importedItems = importMatch[1].split(',').map(item => item.trim());
      const componentCandidate = importedItems.find(item => 
        !item.includes('Module') && item.match(/^[A-Z][a-zA-Z]*$/)
      );
      if (componentCandidate) {
        return componentCandidate;
      }
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

// Check if component is a modal (no routing needed)
function isModalComponent(moduleFilePath) {
  const pathLower = moduleFilePath.toLowerCase();
  return pathLower.includes('modal') || 
         pathLower.includes('popup') || 
         pathLower.includes('dialog') ||
         pathLower.includes('formview');
}

// Find mapping for a module
function findMappingForModule(moduleFilePath, componentName) {
  if (!componentName) return null;
  
  // Try exact component match first
  let mapping = componentToMapping.get(componentName.toLowerCase());
  if (mapping) return mapping;
  
  // Try with Component suffix
  mapping = componentToMapping.get((componentName + 'component').toLowerCase());
  if (mapping) return mapping;
  
  // Try without Component suffix if it has one
  if (componentName.toLowerCase().endsWith('component')) {
    const baseName = componentName.slice(0, -9); // remove 'Component'
    mapping = componentToMapping.get(baseName.toLowerCase());
    if (mapping) return mapping;
  }
  
  // Extract path parts for fuzzy matching
  const relativePath = moduleFilePath.replace('./code/client/src/sm_client/app/components/', '');
  const pathParts = relativePath.split('/').filter(part => part && part !== componentName.toLowerCase());
  
  // Try to find by path parts
  for (const part of pathParts) {
    mapping = pathToMapping.get(part.toLowerCase());
    if (mapping) return mapping;
  }
  
  return null;
}

// Generate route configuration
function generateRouteConfiguration(componentName, mapping, isModal) {
  if (isModal) {
    return 'RouterModule.forChild([])  // Modal component - no routing needed';
  }
  
  if (!mapping || !componentName) {
    return 'RouterModule.forChild([])  // No mapping found - manual review needed';
  }
  
  const guards = ['ModuleAccessGuard'];
  
  if (mapping.is_abstract) {
    return `RouterModule.forChild([
  {
    path: '',
    component: ${componentName},
    canActivate: [${guards.join(', ')}],
    children: []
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

// Update a single module file
function updateModuleFile(moduleFilePath, newRouterConfig) {
  try {
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    
    // Replace the empty RouterModule.forChild([]) with the new configuration
    const updatedContent = content.replace(
      /RouterModule\.forChild\(\[\]\)/,
      newRouterConfig
    );
    
    // Check if ModuleAccessGuard import is needed
    const needsGuardImport = newRouterConfig.includes('ModuleAccessGuard') && 
                           !content.includes('ModuleAccessGuard');
    
    let finalContent = updatedContent;
    if (needsGuardImport) {
      // Add import for ModuleAccessGuard
      const importMatch = content.match(/import\s*{\s*Router.*?\}\s*from\s*["']@angular\/router["'];?/);
      if (importMatch) {
        finalContent = finalContent.replace(
          importMatch[0],
          `${importMatch[0]}\nimport { ModuleAccessGuard } from '../../guards/module-access.guard';`
        );
      }
    }
    
    fs.writeFileSync(moduleFilePath, finalContent);
    return true;
  } catch (error) {
    console.error(`Error updating ${moduleFilePath}:`, error.message);
    return false;
  }
}

// Process first batch of modules (testing with smaller set)
function processModulesBatch(startIndex = 0, batchSize = 50) {
  const { execSync } = require('child_process');
  
  // Get all module files
  const result = execSync(`find ./code -name "*.module.ts" -exec grep -l "RouterModule\\.forChild(\\[\\])" {} \\;`, 
    { encoding: 'utf8' });
  const moduleFiles = result.trim().split('\n').filter(line => line.trim());
  
  const batch = moduleFiles.slice(startIndex, startIndex + batchSize);
  const results = {
    processed: 0,
    updated: 0,
    skipped: 0,
    errors: 0,
    details: []
  };
  
  console.log(`\nProcessing batch: ${startIndex} to ${startIndex + batchSize} (${batch.length} modules)`);
  
  batch.forEach((moduleFile, index) => {
    try {
      const component = extractComponentFromModule(moduleFile);
      const isModal = isModalComponent(moduleFile);
      const mapping = findMappingForModule(moduleFile, component);
      
      const config = generateRouteConfiguration(component, mapping, isModal);
      
      const detail = {
        file: moduleFile,
        component,
        mapping: mapping ? mapping.ui_router_state : 'none',
        isModal,
        config: config.split('\n')[0] + '...' // first line only for summary
      };
      
      results.details.push(detail);
      results.processed++;
      
      // Update the file
      if (updateModuleFile(moduleFile, config)) {
        results.updated++;
      } else {
        results.errors++;
      }
      
    } catch (error) {
      console.error(`Error processing ${moduleFile}:`, error.message);
      results.errors++;
    }
  });
  
  return results;
}

// Main execution
if (require.main === module) {
  console.log('🚀 Starting Angular Router Configuration Process...');
  
  try {
    // Process in batches to handle the large number of files
    const batchSize = 50;
    let startIndex = 0;
    const allResults = [];
    
    // Process first batch
    const results = processModulesBatch(startIndex, batchSize);
    allResults.push(results);
    
    // Save batch results
    fs.writeFileSync('./routing_batch_results.json', JSON.stringify(allResults, null, 2));
    
    console.log('\n📊 Batch Results:');
    console.log(`✅ Processed: ${results.processed}`);
    console.log(`🔄 Updated: ${results.updated}`);
    console.log(`⏭️  Skipped: ${results.skipped}`);
    console.log(`❌ Errors: ${results.errors}`);
    
    console.log('\n📁 Files generated:');
    console.log('- routing_batch_results.json');
    
  } catch (error) {
    console.error('❌ Error during processing:', error);
    process.exit(1);
  }
}

module.exports = { processModulesBatch, generateRouteConfiguration };