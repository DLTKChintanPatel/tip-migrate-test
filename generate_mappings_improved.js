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

// Special word mappings to match existing patterns
const specialMappings = {
  'accesscontrol': 'access-control',
  'advproductquality': 'advanced-product-quality',
  'auditprocess': 'audit-process',
  'auditadministration': 'audit-administration',
  'changemanagement': 'change-management',
  'charmanagement': 'characteristic-management',
  'codemaintenance': 'code-maintenance',
  'complainthandling': 'complaint-handling',
  'configurationinterface': 'configuration-interface',
  'correctiveaction': 'corrective-action',
  'datasegmentexport': 'data-segment-export',
  'documentmanagement': 'document-management',
  'documentviewer': 'document-viewer',
  'unauthorizeddocumentviewer': 'unauthorized-document-viewer',
  'failuremodeeffects': 'failure-mode-effects',
  'gagetool': 'gage-tool',
  'gtprocess': 'gt-process',
  'ipinspect': 'ip-inspection',
  'ipinspectadministration': 'ip-inspection-administration',
  'ipcommoditytocommonrelation': 'ip-commodity-common-relation',
  'logevents': 'log-events',
  'masterdata': 'master-data',
  'nonconformance': 'nonconformance',
  'operationtocommonrelation': 'operation-common-relation',
  'partgrouptocommonrelation': 'part-group-common-relation',
  'processmonthlyresults': 'process-monthly-results',
  'processtocommonrelation': 'process-common-relation',
  'receivinginspection': 'receiving-inspection',
  'riadministration': 'ri-administration',
  'rimaintenance': 'ri-maintenance',
  'riskmanagement': 'risk-management',
  'serialassign': 'serial-assign',
  'serializedtestinspection': 'serialized-test-inspection',
  'sfedashboard': 'sfe-dashboard',
  'shopfloorexecution': 'shop-floor-execution',
  'snreports': 'sn-reports',
  'sourceinspection': 'source-inspection',
  'statisticalprocesscontrol': 'statistical-process-control',
  'suppliercategory': 'supplier-category',
  'suppliermanagement': 'supplier-management',
  'suppliermaster': 'supplier-master',
  'temperaturecontrolledmaterial': 'temperature-controlled-material',
  'traceableconfiguration': 'traceable-configuration',
  'trainingmanagement': 'training-management',
  'workinstruction': 'work-instruction',
  'workordertraveller': 'work-order-traveller',
  'inventorymaster': 'inventory-master'
};

// Function to convert camelCase to kebab-case, handling special compound words
function toKebabCase(str) {
  // Check if there's a special mapping first
  if (specialMappings[str]) {
    return specialMappings[str];
  }
  
  // Standard camelCase to kebab-case conversion
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

// Function to convert state name to route path following existing patterns
function stateToRoute(stateName) {
  // Handle special cases first
  if (stateName === 'app') return '/app';
  if (stateName === 'error') return '/error';
  
  // Remove 'app.' prefix if present
  if (!stateName.startsWith('app.')) {
    return `/${toKebabCase(stateName)}`;
  }
  
  // Split by dots and convert each segment
  const segments = stateName.substring(4).split('.'); // Remove 'app.' prefix
  const routeSegments = segments.map(segment => toKebabCase(segment));
  
  return `/app/${routeSegments.join('/')}`;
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
fs.writeFileSync('new_state_mappings_improved.json', JSON.stringify(sortedMappings, null, 2));

console.log(`Generated ${Object.keys(sortedMappings).length} new state mappings`);
console.log('Written to new_state_mappings_improved.json');

// Show first few examples
console.log('\nFirst 10 mappings:');
Object.keys(sortedMappings).slice(0, 10).forEach(state => {
  console.log(`    '${state}': '${sortedMappings[state]}',`);
});

// Generate the TypeScript code snippet for adding to NavigationService
let tsCode = '\n    // === GENERATED MAPPINGS FROM AGENT 2 ===\n';
Object.keys(sortedMappings).forEach(state => {
  tsCode += `    '${state}': '${sortedMappings[state]}',\n`;
});

fs.writeFileSync('navigation_service_additions.ts', tsCode);
console.log('\nGenerated TypeScript code snippet written to navigation_service_additions.ts');