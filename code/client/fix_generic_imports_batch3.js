const fs = require('fs');
const path = require('path');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// Second batch of target files
const targetFiles = [
    'sm_client/app/components/codeMaintenance/tmRoomSetup/tmRoomSetupFormView/tmRoomSetupFormView.module.ts',
    'sm_client/app/components/codeMaintenance/tmRoomSetup/tmRoomSetupList/tmRoomSetupList.module.ts',
    'sm_client/app/components/codeMaintenance/tmRoomSetup/tmRoomSetupQuery/tmRoomSetupQuery.module.ts',
    'sm_client/app/components/codeMaintenance/manufacturerSite/manufacturerSiteFormView/manufacturerSiteFormView.module.ts',
    'sm_client/app/components/codeMaintenance/manufacturerSite/manufacturerSiteList/manufacturerSiteList.module.ts',
    'sm_client/app/components/codeMaintenance/manufacturerSite/manufacturerSiteQuery/manufacturerSiteQuery.module.ts',
    'sm_client/app/components/codeMaintenance/standardClosure/standardClosureList/standardClosureList.module.ts',
    'sm_client/app/components/codeMaintenance/changeClassification/changeClassificationQuery/changeClassificationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/changeClassification/changeClassificationFormView/changeClassificationFormView.module.ts',
    'sm_client/app/components/codeMaintenance/changeClassification/changeClassificationList/changeClassificationList.module.ts',
    'sm_client/app/components/codeMaintenance/stockRoom/stockRoomFormView/stockroomFormView.module.ts',
    'sm_client/app/components/codeMaintenance/stockRoom/stockRoomList/stockroomList.module.ts',
    'sm_client/app/components/codeMaintenance/stockRoom/stockRoomQuery/stockroomQuery.module.ts',
    'sm_client/app/components/codeMaintenance/fmeVoid/fmeVoidList/fmeVoidList.module.ts',
    'sm_client/app/components/codeMaintenance/detectionControl/detectionControlFormView/detectionControlFormView.module.ts',
    'sm_client/app/components/codeMaintenance/detectionControl/detectionControlQuery/detectionControlQuery.module.ts',
    'sm_client/app/components/codeMaintenance/detectionControl/detectionControlList/detectionControlList.module.ts',
    'sm_client/app/components/codeMaintenance/partGroup/partGroupQuery/partGroupQuery.module.ts',
    'sm_client/app/components/codeMaintenance/partGroup/partGroupList/partGroupList.module.ts',
    'sm_client/app/components/codeMaintenance/assetLimitation/assetLimitationList/assetLimitationList.module.ts',
    'sm_client/app/components/codeMaintenance/assetLimitation/assetLimitationQuery/assetLimitationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/dispositionCode/dispositionCodeList/dispositionCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/riPriorityByProject/riPriorityByProjectList/riPriorityByProjectList.module.ts',
    'sm_client/app/components/codeMaintenance/rskVoid/rskVoidList/rskVoidList.module.ts',
    'sm_client/app/components/codeMaintenance/assetCriticalitycode/assetCriticalitycodeList/assetCriticalityCodeList.module.ts'
];

function fixImportsInFile(filePath) {
    try {
        const fullPath = path.join('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src', filePath);
        
        if (!fs.existsSync(fullPath)) {
            console.log(`⚠️  File not found: ${fullPath}`);
            return false;
        }

        let content = fs.readFileSync(fullPath, 'utf8');
        let hasChanges = false;

        // Fix each GenericCodeMaintenance module import
        Object.entries(moduleImportMap).forEach(([moduleName, correctPath]) => {
            // Pattern to match incorrect imports from './component.component'
            const incorrectImportPattern = new RegExp(
                `import\\s*{\\s*${moduleName}\\s*}\\s*from\\s*['"]\\./[^'"]*\\.component['"];?`,
                'g'
            );

            const replacement = `import { ${moduleName} } from '${correctPath}';`;

            if (incorrectImportPattern.test(content)) {
                content = content.replace(incorrectImportPattern, replacement);
                hasChanges = true;
                console.log(`✅ Fixed ${moduleName} import in ${filePath}`);
            }
        });

        if (hasChanges) {
            fs.writeFileSync(fullPath, content, 'utf8');
            return true;
        } else {
            console.log(`ℹ️  No GenericCodeMaintenance imports to fix in ${filePath}`);
            return false;
        }

    } catch (error) {
        console.error(`❌ Error processing ${filePath}:`, error.message);
        return false;
    }
}

// Process all target files
let totalFixed = 0;
let totalProcessed = 0;

console.log('🚀 Starting batch 3 fix of GenericCodeMaintenance module imports...\n');

targetFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 Batch 3 processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n✅ GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in target files.');
}