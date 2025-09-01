const fs = require('fs');

// Read the original NavigationService file
const originalService = fs.readFileSync('code/client/src/sm_client/app/services/navigation.service.ts', 'utf8');

// Read the new mappings
const newMappings = JSON.parse(fs.readFileSync('new_state_mappings_final.json', 'utf8'));

// Find the beginning and end of the stateToRouteMap object
const mapStartPattern = 'private readonly stateToRouteMap: { [key: string]: string } = {';
const mapStart = originalService.indexOf(mapStartPattern);
const mapEnd = originalService.indexOf('  };', mapStart);

if (mapStart === -1 || mapEnd === -1) {
  throw new Error('Could not find stateToRouteMap bounds in NavigationService');
}

// Extract the existing mappings section
const beforeMap = originalService.substring(0, mapStart + mapStartPattern.length);
const afterMap = originalService.substring(mapEnd);

// Extract current mappings from the original file to preserve them
const currentMapSection = originalService.substring(mapStart + mapStartPattern.length, mapEnd);
const currentMappingsMatch = currentMapSection.match(/'([^']+)':\s*'([^']+)'/g);
const currentMappings = {};

if (currentMappingsMatch) {
  currentMappingsMatch.forEach(match => {
    const [, key, value] = match.match(/'([^']+)':\s*'([^']+)'/);
    currentMappings[key] = value;
  });
}

console.log(`Found ${Object.keys(currentMappings).length} existing mappings`);

// Combine current and new mappings
const allMappings = { ...currentMappings, ...newMappings };
const sortedStates = Object.keys(allMappings).sort();

// Generate the new mappings section
let newMapSection = '\n';

// Group mappings by module for better organization
const moduleGroups = {};
sortedStates.forEach(state => {
  const parts = state.split('.');
  const moduleKey = parts.length > 1 ? parts[1] : 'core';
  if (!moduleGroups[moduleKey]) {
    moduleGroups[moduleKey] = [];
  }
  moduleGroups[moduleKey].push(state);
});

// Generate organized mapping code
Object.keys(moduleGroups).sort().forEach(moduleKey => {
  const states = moduleGroups[moduleKey];
  
  // Add module comment
  if (moduleKey === 'core') {
    newMapSection += '    // Core application states\n';
  } else {
    const moduleName = moduleKey.charAt(0).toUpperCase() + moduleKey.slice(1);
    newMapSection += `    \n    // ${moduleName} module\n`;
  }
  
  // Add all states for this module
  states.forEach(state => {
    newMapSection += `    '${state}': '${allMappings[state]}',\n`;
  });
});

// Remove the last comma and add closing
newMapSection = newMapSection.replace(/,\n$/, '\n');

// Rebuild the complete file
const rebuiltService = beforeMap + newMapSection + afterMap;

// Write the rebuilt service
fs.writeFileSync('code/client/src/sm_client/app/services/navigation.service.ts', rebuiltService);

console.log(`Successfully rebuilt NavigationService with ${Object.keys(allMappings).length} total mappings`);

// Create final summary
const finalSummary = {
  original_mappings: Object.keys(currentMappings).length,
  new_mappings_added: Object.keys(newMappings).length,
  total_final_mappings: Object.keys(allMappings).length,
  modules_covered: Object.keys(moduleGroups).length,
  rebuild_timestamp: new Date().toISOString()
};

fs.writeFileSync('navigation_service_rebuild_summary.json', JSON.stringify(finalSummary, null, 2));
console.log('Rebuild summary written to navigation_service_rebuild_summary.json');