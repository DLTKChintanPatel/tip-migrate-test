const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// Target files from grep results
const targetFiles = [
    'sm_client/app/components/codeMaintenance/surveyApproval/surveyApprovalQuery/surveyApprovalQuery.module.ts',
    'sm_client/app/components/codeMaintenance/surveyApproval/surveyApprovalFormView/surveyApprovalFormView.module.ts',
    'sm_client/app/components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.module.ts',
    'sm_client/app/components/codeMaintenance/caHumanFactoryCategory/caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.module.ts',
    'sm_client/app/components/codeMaintenance/commodityCode/commodityCodeFormView/commodityCodeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/inventoryStatus/inventoryStatusFormView/inventoryStatusFormView.module.ts',
    'sm_client/app/components/codeMaintenance/eventLocation/eventLocationQuery/eventLocationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/eventLocation/eventLocationFormView/eventLocationFormView.module.ts',
    'sm_client/app/components/codeMaintenance/gtEscalation/gtEscalationList/gtEscalationList.module.ts',
    'sm_client/app/components/codeMaintenance/countryCode/countryCodeList/countryCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/countryCode/countryCodeFormView/countryCodeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/qualitativeIndicator/qualitativeIndicatorQuery/qualitativeIndicatorQuery.module.ts',
    'sm_client/app/components/codeMaintenance/qualitativeIndicator/qualitativeIndicatorFormView/qualitativeIndicatorFormView.module.ts',
    'sm_client/app/components/codeMaintenance/qualitativeIndicator/qualitativeIndicatorList/qualitativeIndicatorList.module.ts',
    'sm_client/app/components/codeMaintenance/riPriorityByPartNumber/riPriorityByPartNumberList/riPriorityByPartNumberList.module.ts',
    'sm_client/app/components/codeMaintenance/changeDisposition/changeDispositionList/changeDispositionList.module.ts',
    'sm_client/app/components/codeMaintenance/riSkipLotGeneral/riSkipLotGeneralList/riSkipLotGeneralList.module.ts',
    'sm_client/app/components/codeMaintenance/allocationStatus/allocationStatusList/allocationStatusList.module.ts',
    'sm_client/app/components/codeMaintenance/assetRepair/assetRepairList/assetRepairList.module.ts',
    'sm_client/app/components/codeMaintenance/supplierType/supplierTypeFormView/supplierTypeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/supplierType/supplierTypeQuery/supplierTypeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/supplierType/supplierTypeList/supplierTypeList.module.ts',
    'sm_client/app/components/codeMaintenance/changePriority/changePriorityFormView/changePriorityFormView.module.ts',
    'sm_client/app/components/codeMaintenance/changePriority/changePriorityQuery/changePriorityQuery.module.ts',
    'sm_client/app/components/codeMaintenance/changePriority/changePriorityList/changePriorityList.module.ts'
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

console.log('🚀 Starting batch fix of GenericCodeMaintenance module imports...\n');

targetFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 Batch processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n✅ GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in target files.');
}