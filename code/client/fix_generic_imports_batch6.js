const fs = require('fs');
const path = require('path');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// Final batch - remaining nonconformance and codeMaintenance components
const targetFiles = [
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplateList/ncTaskPlanTemplateList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/processToDefectRelation/processToDefectRelationList/processToDefectRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelationList/contractToLocationRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/factoryToOperationRelation/factoryToOperationRelationList/factoryToOperationRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelationList/factoryToDefectRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/projectToProgramRelation/projectToProgramRelationList/projectToProgramRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/locationToWorkCenterRelation/locationToWorkCenterRelationList/locationToWorkCenterRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/programToProjectRelation/programToProjectRelationQuery/programToProjectRelationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/industrialSecurityClassification/industrialSecurityClassificationList/industrialSecurityClassificationList.module.ts',
    'sm_client/app/components/codeMaintenance/chEscalation/chEscalationList/chEscalationList.module.ts',
    'sm_client/app/components/codeMaintenance/procedureCode/procedureCodeList/procedureCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/potentialAreasOfImpact/potentialAreasOfImpactList/potentialAreasOfImpactList.module.ts',
    'sm_client/app/components/codeMaintenance/skillClassification/skillClassificationList/skillClassificationList.module.ts',
    'sm_client/app/components/codeMaintenance/skillClassification/skillClassificationQuery/skillClassificationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/skillClassification/skillClassificationFormView/skillClassificationFormView.module.ts',
    'sm_client/app/components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.module.ts',
    'sm_client/app/components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.module.ts',
    'sm_client/app/components/codeMaintenance/sfeWorkOrderPriority/sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.module.ts',
    'sm_client/app/components/codeMaintenance/personnelType/personnelTypeList/personnelTypeList.module.ts',
    'sm_client/app/components/codeMaintenance/personnelType/personnelTypeQuery/personnelTypeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/personnelType/personnelTypeFormView/personnelTypeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/trainingMethod/trainingMethodList/trainingMethodList.module.ts',
    'sm_client/app/components/codeMaintenance/trainingMethod/trainingMethodQuery/trainingMethodQuery.module.ts',
    'sm_client/app/components/codeMaintenance/trainingMethod/trainingMethodFormView/trainingMethodFormView.module.ts',
    'sm_client/app/components/codeMaintenance/surveyFollowup/surveyFollowupList/surveyFollowupList.module.ts'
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

console.log('🚀 Starting batch 6 (FINAL) fix of GenericCodeMaintenance module imports...\n');

targetFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 Batch 6 (FINAL) processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n✅ GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in target files.');
}