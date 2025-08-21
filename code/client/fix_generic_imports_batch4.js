const fs = require('fs');
const path = require('path');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// Fourth batch - focusing on auditAdministration, receivingInspection, and other components
const targetFiles = [
    'sm_client/app/components/serializedTestInspection/snProcess/viewDpmResults/viewDpmResultsList/viewDpmResultsList.module.ts',
    'sm_client/app/components/serializedTestInspection/snProcess/viewDpmResults/viewDpmResultsFormView/viewDpmResultsFormView.module.ts',
    'sm_client/app/components/serializedTestInspection/snGeneral/traceElementStatus/traceElementStatusList/traceElementStatusList.module.ts',
    'sm_client/app/components/serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.module.ts',
    'sm_client/app/components/charManagement/charManagementQuery/charManagementQuery.module.ts',
    'sm_client/app/components/riAdministration/riMasterRelation/riMasterRelationSampling/riMasterRelationSampling.module.ts',
    'sm_client/app/components/riAdministration/riSpecificCriteria/riSpecificCriteriaList/riSpecificCriteriaList.module.ts',
    'sm_client/app/components/riAdministration/riSpecificCriteria/riSpecificCriteriaUsage/riSpecificCriteriaUsage.module.ts',
    'sm_client/app/components/riAdministration/riSpecificCriteria/riSpecificCriteriaReview/riSpecificCriteriaReview.module.ts',
    'sm_client/app/components/riAdministration/riClause/riClauseList/riClauseList.module.ts',
    'sm_client/app/components/riAdministration/riClause/riClauseQuery/riClauseQuery.module.ts',
    'sm_client/app/components/receivingInspection/clauseToCommonCrit/clauseToCommonCritQuery/clauseToCommonCritQuery.module.ts',
    'sm_client/app/components/receivingInspection/clauseToCommonCrit/riClauseIdList/riClauseIdList.module.ts',
    'sm_client/app/components/receivingInspection/commodityToCommonCrit/riCommodityCodeList/riCommodityCodeList.module.ts',
    'sm_client/app/components/receivingInspection/riProcess/riPriorityByInspection/riPriorityByInspectionList/riPriorityByInspectionList.module.ts',
    'sm_client/app/components/receivingInspection/riProcess/riPriorityByPoLineNumber/riPriorityByPoLineNumberList/riPriorityByPoLineNumberList.module.ts',
    'sm_client/app/components/receivingInspection/riProcess/riMaintainLocByInspection/riMaintainLocByInspectionList/riMaintainLocByInspectionList.module.ts',
    'sm_client/app/components/auditAdministration/amAuditTypeToCommonRelation/amAuditTypeQuery/amAuditTypeQuery.module.ts',
    'sm_client/app/components/auditAdministration/partGroupToCommonCrit/amPartGroupList/amPartGroupList.module.ts',
    'sm_client/app/components/auditAdministration/amSpecificCriteria/amSpecificCriteriaList/amSpecificCriteriaList.module.ts',
    'sm_client/app/components/auditAdministration/auditObjectiveComments/auditObjectiveCommentsList/auditObjectiveCommentsList.module.ts',
    'sm_client/app/components/auditAdministration/auditObjectiveComments/auditObjectiveCommentsQuery/auditObjectiveCommentsQuery.module.ts',
    'sm_client/app/components/auditAdministration/amPassFailCode/amPassFailCodeList/amPassFailCodeList.module.ts',
    'sm_client/app/components/auditAdministration/amPassFailCode/amPassFailCodeQuery/amPassFailCodeQuery.module.ts',
    'sm_client/app/components/auditAdministration/amPassFailCode/amPassFailCodeFormView/amPassFailCodeFormView.module.ts'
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

console.log('🚀 Starting batch 4 fix of GenericCodeMaintenance module imports...\n');

targetFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 Batch 4 processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n✅ GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in target files.');
}