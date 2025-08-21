const fs = require('fs');
const path = require('path');

// Define the correct import paths for GenericCodeMaintenance modules
const moduleImportMap = {
    'GenericCodeMaintenanceListModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module',
    'GenericCodeMaintenanceQueryButtonRowModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module',
    'GenericCodeMaintenanceFormViewModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module',
    'GenericCodeMaintenanceQueryModule': 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module'
};

// All remaining files that need fixing (from grep results)
const remainingFiles = [
    'sm_client/app/components/supplierManagement/letterDistribution/letterDistributionList/letterDistributionList.module.ts',
    'sm_client/app/components/codeMaintenance/dmVoidDocument/dmVoidDocumentList/dmVoidDocumentList.module.ts',
    'sm_client/app/components/codeMaintenance/intervalType/intervalTypeList/intervalTypeList.module.ts',
    'sm_client/app/components/codeMaintenance/tmTrainingType/tmTrainingTypeQuery/tmTrainingTypeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/sourceCode/sourceCodeFormView/sourceCodeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/sourceCode/sourceCodeList/sourceCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/sourceCode/sourceCode.module.ts',
    'sm_client/app/components/codeMaintenance/fmeEscalation/fmeEscalationList/fmeEscalationList.module.ts',
    'sm_client/app/components/codeMaintenance/fmeEscalation/fmeEscalation.module.ts',
    'sm_client/app/components/codeMaintenance/exportLicense/exportLicenseList/exportLicenseList.module.ts',
    'sm_client/app/components/codeMaintenance/exportLicense/exportLicensePartNumberRel/exportLicensePartNumberRel.module.ts',
    'sm_client/app/components/codeMaintenance/exportLicense/exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.module.ts',
    'sm_client/app/components/codeMaintenance/exportLicense/exportLicenseLoginIdRel/exportLicenseLoginIdRel.module.ts',
    'sm_client/app/components/codeMaintenance/supplierStatus/supplierStatusList/supplierStatusList.module.ts',
    'sm_client/app/components/codeMaintenance/supplierStatus/supplierStatus.module.ts',
    'sm_client/app/components/partGroupToCommonRelation/partGroupToCommonCriteria/partGroupToCommonCriteria.module.ts',
    'sm_client/app/components/codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/cmVoid/cmVoidList/cmVoidList.module.ts',
    'sm_client/app/components/codeMaintenance/repair/repairQuery/repairQuery.module.ts',
    'sm_client/app/components/codeMaintenance/repair/repairList/repairList.module.ts',
    'sm_client/app/components/codeMaintenance/costWorkType/costWorkTypeFormView/costWorkTypeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/costWorkType/costWorkTypeList/costWorkTypeList.module.ts',
    'sm_client/app/components/codeMaintenance/costWorkType/costWorkTypeQuery/costWorkTypeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/specificCalibration/specificCalibrationQuery/specificCalibrationQuery.module.ts',
    'sm_client/app/components/codeMaintenance/inspectionLevel/inspectionLevelFormView/inspectionLevelFormView.module.ts',
    'sm_client/app/components/codeMaintenance/inspectionLevel/inspectionLevelList/inspectionLevelList.module.ts',
    'sm_client/app/components/codeMaintenance/stockRoomLocation/stockRoomLocationList/stockRoomLocationList.module.ts',
    'sm_client/app/components/codeMaintenance/assetFamily/assetFamilyList/assetFamilyList.module.ts',
    'sm_client/app/components/codeMaintenance/assetFamily/assetFamilyQuery/assetFamilyQuery.module.ts',
    'sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.module.ts',
    'sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.module.ts',
    'sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.module.ts',
    'sm_client/app/components/codeMaintenance/keyWord/keyWordList/keyWordList.module.ts',
    'sm_client/app/components/codeMaintenance/keyWord/keyWordQuery/keyWordQuery.module.ts',
    'sm_client/app/components/codeMaintenance/events/eventsList/eventsList.module.ts',
    'sm_client/app/components/codeMaintenance/events/eventsQuery/eventsQuery.module.ts',
    'sm_client/app/components/codeMaintenance/federalSupplyClassification/federalSupplyClassificationList/federalSupplyClassificationList.module.ts',
    'sm_client/app/components/codeMaintenance/federalSupplyClassification/federalSupplyClassificationQuery/federalSupplyClassificationQuery.module.ts',
    'sm_client/app/components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelationList/projectToPlanApprovalRelationList.module.ts',
    'sm_client/app/components/masterData/General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module.ts',
    'sm_client/app/components/masterData/General/programToPlanApprovalRelation/programToPlanApprovalRelationList/programToPlanApprovalRelationList.module.ts',
    'sm_client/app/components/codeMaintenance/assetStatus/assetStatusList/assetStatusList.module.ts',
    'sm_client/app/components/codeMaintenance/preventionControl/preventionControlFormView/preventionControlFormView.module.ts',
    'sm_client/app/components/codeMaintenance/preventionControl/preventionControlQuery/preventionControlQuery.module.ts',
    'sm_client/app/components/codeMaintenance/preventionControl/preventionControlList/preventionControlList.module.ts',
    'sm_client/app/components/codeMaintenance/federalSupplyCode/federalSupplyCodeList/federalSupplyCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/tmEscalation/tmEscalationList/tmEscalationList.module.ts',
    'sm_client/app/components/codeMaintenance/apqEscalation/apqEscalationList/apqEscalationList.module.ts',
    'sm_client/app/components/codeMaintenance/amCommonCriteria/amCommonCriteriaQuery/amCommonCriteriaQuery.module.ts',
    'sm_client/app/components/codeMaintenance/amCommonCriteria/amCommonCriteriaList/amCommonCriteriaList.module.ts',
    'sm_client/app/components/codeMaintenance/standardText/standardTextList/standardTextList.module.ts',
    'sm_client/app/components/codeMaintenance/customerMaster/customerMasterList/customerMasterList.module.ts',
    'sm_client/app/components/codeMaintenance/potentialAreasOfImpact/potentialAreasOfImpactFormView/potentialAreasOfImpactFormView.module.ts',
    'sm_client/app/components/codeMaintenance/potentialAreasOfImpact/potentialAreasOfImpactQuery/potentialAreasOfImpactQuery.module.ts',
    'sm_client/app/components/codeMaintenance/sampleMethod/sampleMethodList/sampleMethodList.module.ts',
    'sm_client/app/components/codeMaintenance/capabilityCode/capabilityCodeList/capabilityCodeList.module.ts',
    'sm_client/app/components/codeMaintenance/environment/environmentQuery/environmentQuery.module.ts',
    'sm_client/app/components/codeMaintenance/environment/environmentFormView/environmentFormView.module.ts',
    'sm_client/app/components/codeMaintenance/environment/environmentList/environmentList.module.ts',
    'sm_client/app/components/codeMaintenance/capabilityCode/capabilityCodeFormView/capabilityCodeFormView.module.ts',
    'sm_client/app/components/codeMaintenance/capabilityCode/capabilityCodeQuery/capabilityCodeQuery.module.ts',
    'sm_client/app/components/codeMaintenance/repairOrder/repairOrderList/repairOrderList.module.ts'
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

// Process all remaining files
let totalFixed = 0;
let totalProcessed = 0;

console.log('🚀 Starting FINAL comprehensive fix of ALL remaining GenericCodeMaintenance module imports...\n');

remainingFiles.forEach(filePath => {
    totalProcessed++;
    const fixed = fixImportsInFile(filePath);
    if (fixed) {
        totalFixed++;
    }
});

console.log(`\n📊 FINAL comprehensive processing complete:`);
console.log(`   Files processed: ${totalProcessed}`);
console.log(`   Files fixed: ${totalFixed}`);
console.log(`   Files unchanged: ${totalProcessed - totalFixed}`);

if (totalFixed > 0) {
    console.log('\n🎉 ALL remaining GenericCodeMaintenance import fixes applied successfully!');
} else {
    console.log('\n❌ No GenericCodeMaintenance import issues found in remaining files.');
}