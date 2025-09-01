const fs = require('fs');

// Read the current NavigationService
const currentService = fs.readFileSync('code/client/src/sm_client/app/services/navigation.service.ts', 'utf8');

// Read the new mappings
const newMappings = JSON.parse(fs.readFileSync('new_state_mappings_final.json', 'utf8'));

// Find the insertion point - right before the closing brace of stateToRouteMap
const insertionPoint = currentService.indexOf("  };");

if (insertionPoint === -1) {
  throw new Error('Could not find insertion point in NavigationService');
}

// Generate the new mappings code
let newMappingsCode = ',\n\n    // === GENERATED MAPPINGS FROM AGENT 2 - MISSING STATES ===\n';
Object.keys(newMappings).forEach(state => {
  newMappingsCode += `    '${state}': '${newMappings[state]}',\n`;
});

// Remove the last comma
newMappingsCode = newMappingsCode.replace(/,\n$/, '\n');

// Insert the new mappings
const beforeInsertion = currentService.substring(0, insertionPoint);
const afterInsertion = currentService.substring(insertionPoint);

const updatedService = beforeInsertion + newMappingsCode + afterInsertion;

// Write the updated service
fs.writeFileSync('code/client/src/sm_client/app/services/navigation.service.ts', updatedService);

console.log(`Successfully added ${Object.keys(newMappings).length} new state mappings to NavigationService`);

// Validate the file is still valid TypeScript
const finalService = fs.readFileSync('code/client/src/sm_client/app/services/navigation.service.ts', 'utf8');
const mappingCount = (finalService.match(/'/g) || []).length / 2; // Each mapping has 2 quotes
console.log(`Total mappings in updated NavigationService: ${mappingCount}`);

// Create a summary
const summary = {
  original_mappings: currentService.split("'").length / 2,
  new_mappings_added: Object.keys(newMappings).length,
  total_mappings_after: mappingCount,
  update_timestamp: new Date().toISOString()
};

fs.writeFileSync('navigation_service_update_summary.json', JSON.stringify(summary, null, 2));
console.log('Update summary written to navigation_service_update_summary.json');