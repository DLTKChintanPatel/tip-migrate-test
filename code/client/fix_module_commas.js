#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Function to fix missing commas in module files
function fixModuleCommas(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;
        
        // Pattern 1: Missing comma after RouterModule.forChild([]) before closing ]
        const pattern1 = /(\s+RouterModule\.forChild\(\[\]\))\s*$/gm;
        if (pattern1.test(content)) {
            content = content.replace(pattern1, '$1\n  \n  ],');
            modified = true;
        }
        
        // Pattern 2: Missing comma after ] before schemas: [CUSTOM_ELEMENTS_SCHEMA]
        const pattern2 = /(\s*\])\s*(\s+schemas:\s*\[CUSTOM_ELEMENTS_SCHEMA\])/gm;
        if (pattern2.test(content)) {
            content = content.replace(pattern2, '$1,$2');
            modified = true;
        }
        
        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Fixed: ${filePath}`);
            return true;
        }
        return false;
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
        return false;
    }
}

// Get files from command line arguments or use predefined list
const filesToFix = [
    'src/sm_client/app/components/ipInspectAdministration/ipTypeParams/ipTypeParamsUiConfig/ipTypeParamsUiConfigIdent/ipTypeParamsUiConfigIdent.module.ts',
    'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCode.module.ts',
    'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeApprovals/mdManufacturingPlanOperationCodeApprovals.module.ts',
    'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture.module.ts',
    'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation.module.ts'
];

let fixedCount = 0;
filesToFix.forEach(file => {
    if (fixModuleCommas(file)) {
        fixedCount++;
    }
});

console.log(`Fixed ${fixedCount} files`);