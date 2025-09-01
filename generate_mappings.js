const fs = require('fs');

// Read all extracted states
const uiRouterData = JSON.parse(fs.readFileSync('ui_router_states_complete.json', 'utf8'));
const allStates = uiRouterData.extracted_states.map(state => state.name);

// Read current navigation states
const currentStates = fs.readFileSync('current_navigation_states_sorted.txt', 'utf8')
  .split('\n')
  .filter(line => line.trim());

// Find missing states
const missingStates = allStates.filter(state => !currentStates.includes(state));

console.log(`Total states from Agent 1: ${allStates.length}`);
console.log(`Current NavigationService mappings: ${currentStates.length}`);
console.log(`Missing states to add: ${missingStates.length}`);

// Function to convert state name to route path following existing patterns
function stateToRoute(stateName) {
  // Remove 'app.' prefix if present
  let route = stateName.startsWith('app.') ? stateName.substring(4) : stateName;
  
  // Handle special cases first
  if (stateName === 'app') return '/app';
  if (stateName === 'error') return '/error';
  
  // Convert camelCase segments to kebab-case
  route = route
    .split('.')
    .map(segment => {
      // Convert camelCase to kebab-case
      return segment
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .toLowerCase();
    })
    .join('/');
  
  // Add leading slash and app prefix
  return `/app/${route}`;
}

// Generate mappings for missing states
const newMappings = {};
missingStates.forEach(stateName => {
  newMappings[stateName] = stateToRoute(stateName);
});

// Sort the mappings alphabetically for better organization
const sortedMappings = Object.keys(newMappings)
  .sort()
  .reduce((acc, key) => {
    acc[key] = newMappings[key];
    return acc;
  }, {});

// Write the new mappings to a file
fs.writeFileSync('new_state_mappings.json', JSON.stringify(sortedMappings, null, 2));

console.log(`Generated ${Object.keys(sortedMappings).length} new state mappings`);
console.log('Written to new_state_mappings.json');

// Show first few examples
console.log('\nFirst 10 mappings:');
Object.keys(sortedMappings).slice(0, 10).forEach(state => {
  console.log(`  '${state}': '${sortedMappings[state]}',`);
});