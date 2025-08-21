const fs = require('fs');
const path = require('path');

// List of files that need the RouterModule.forChild([]) pattern fixed
const filesToFix = [
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeDetails/mdManufaturingPlanOperationCodeDetails.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeQuery/mdManufacturingPlanOperationCodeQuery.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCodeSkillLevelRelation/mdManufacturingPlanOperationCodeSkillLevelRelation.module.ts'
];

filesToFix.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Pattern: RouterModule.forChild([]) followed by whitespace and })
    // Replace with: RouterModule.forChild([]) followed by proper closing
    content = content.replace(
      /(.*RouterModule\.forChild\(\[\]\))\s*\n\s*\}\)/g,
      '$1\n  \n  ],\n})'
    );
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed: ${file}`);
  } catch (error) {
    console.error(`Error fixing ${file}:`, error.message);
  }
});

console.log('Batch fix completed!');