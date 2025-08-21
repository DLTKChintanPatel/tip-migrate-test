const fs = require('fs');

// Get list of remaining files with comma errors from TypeScript compiler
const remainingFiles = [
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanSpecificInstructions/mdManufacturingPlanSpecificInstructions.module.ts',
  'src/sm_client/app/components/masterData/mdManufacturingPlan/mdManufacturingPlanSpecificInstructions/MdMfgSpecificInstructionQuery/mdMfgSpecificInstructionQuery.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RIInitiation/RIInitiation.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RISerialNumber/RISerialNumber.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RISkipLot/RISkipLot.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RITraceability/RITraceability.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.module.ts',
  'src/sm_client/app/components/riAdministration/riParameters/uiConfiguration/riSetupUiConfigIdentification/riSetupUiConfigIdentification.module.ts',
  'src/sm_client/app/components/riAdministration/riParameters/uiConfiguration/riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult.module.ts',
  'src/sm_client/app/components/riAdministration/riParameters/uiConfiguration/riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult.module.ts'
];

let fixedCount = 0;

remainingFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    // Fix pattern 1: RouterModule.forChild([]) followed by })
    content = content.replace(
      /(.*RouterModule\.forChild\(\[\]\))\s*\n\s*\}\)/g,
      '$1\n  \n  ],\n})'
    );
    
    // Fix pattern 2: missing comma after schemas: [CUSTOM_ELEMENTS_SCHEMA]
    content = content.replace(
      /(schemas:\s*\[CUSTOM_ELEMENTS_SCHEMA\])\s*\n(\s*exports:)/g,
      '$1,\n$2'
    );
    
    // Fix pattern 3: missing comma after ] before next property
    content = content.replace(
      /(\s*\])\s*\n(\s*declarations:)/g,
      '$1,\n$2'
    );
    
    content = content.replace(
      /(\s*\])\s*\n(\s*schemas:)/g,
      '$1,\n$2'
    );
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Fixed: ${file}`);
      fixedCount++;
    }
  } catch (error) {
    console.error(`Error fixing ${file}:`, error.message);
  }
});

console.log(`Remaining modules batch fix completed! Fixed ${fixedCount} files.`);