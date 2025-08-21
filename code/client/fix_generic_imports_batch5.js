const fs = require('fs');
const path = require('path');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// Fifth batch - more components
const targetFiles = [
    'sm_client/app/components/auditAdministration/processToCommonCrit/amProcessCodeList/amProcessToCommonRelationList.module.ts',
    'sm_client/app/components/auditAdministration/processToCommonCrit/amProcessQuery/amProcessToCommonRelationQuery.module.ts',
    'sm_client/app/components/riskManagement/rskAdministration/rskGeneral/rskEscalation/rskEscalationList/rskEscalationList.module.ts',
    'sm_client/app/components/gageAndTool/process/gageRR/gageRRList/gageRRList.module.ts',
    'sm_client/app/components/gageAndTool/gtConsumable/viewConsumableTransactions/viewConsumableTransactionsList/viewConsumableTransactionsList.module.ts',
    'sm_client/app/components/gageAndTool/gtConsumable/consumableItem/consumableItemList/consumableItemList.module.ts',
    'sm_client/app/components/gageAndTool/gtConsumable/consumableInventory/consumableInventoryList/consumableInventoryList.module.ts',
    'sm_client/app/components/changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalationList/cmEscalationList.module.ts',
    'sm_client/app/components/correctiveAction/caAdministration/caGeneral/caEscalation/caEscalationList/caEscalationList.module.ts',
    'sm_client/app/components/correctiveAction/caAdministration/caGeneral/caTaskPlanTemplate/caTaskPlanTemplateList/caTaskPlanTemplateList.module.ts',
    'sm_client/app/components/ipInspectAdministration/ipMasterRelation/ipMasterRelationList/ipMasterRelationList.module.ts',
    'sm_client/app/components/complaintHandling/chAdministration/chGeneral/chVoidComplaint/chVoidComplaintList/chVoidComplaintList.module.ts',
    'sm_client/app/components/complaintHandling/chPersonOrApprovalGroup/chPersonOrApprovalGroupList/chPersonOrApprovalGroupList.module.ts',
    'sm_client/app/components/ncVoid/ncVoidList/ncVoidList.module.ts',
    'sm_client/app/components/caVoid/caVoidList/caVoidList.module.ts',
    'sm_client/app/components/trainingManagement/tmProcess/tmSkillLevel/tmSkillLevelList/tmSkillLevelList.module.ts',
    'sm_client/app/components/trainingManagement/tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkillQuery/tmJobToSkillQuery.module.ts',
    'sm_client/app/components/trainingManagement/tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkillList/tmJobToSkillList.module.ts',
    'sm_client/app/components/partGroupToCommonRelation/partGroupToCommonCriteria/partGroupToCommonCriteria.module.ts',
    'sm_client/app/components/partGroupToCommonRelation/partGroupToCommonList/partGroupToCommonList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/locationToFactoryRelation/locationToFactoryRelationList/locationToFactoryRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/programToNcrApprovalRelation/programToNcrApprovalRelationList/programToNcrApprovalRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalationList/ncEscalationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/defectLocationToDefectRelation/defectLocationToDefectRelationList/defectLocationToDefectRelationList.module.ts',
    'sm_client/app/components/nonconformance/ncAdministration/ncGeneral/factoryToDispositionRelation/factoryToDispositionRelationList/factoryToDispositionRelationList.module.ts'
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

console.log('🚀 Starting batch 5 fix of GenericCodeMaintenance module imports...\n');

targetFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 Batch 5 processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n✅ GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in target files.');
}