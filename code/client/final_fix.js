const fs = require('fs');

// List of files we know need fixing based on the error output
const filesToFix = [
  'src/sm_client/app/components/riskManagement/rskSubscription/rsk-subscription.module.ts',
  'src/sm_client/app/components/serializedTestInspection/snModuleSetup/snParams/snParamsTraceableConfig/snParamsTraceableConfigReport/snParamsTraceableConfigReport.module.ts',
  'src/sm_client/app/components/serializedTestInspection/snModuleSetup/snParams/snParamsUiConfig/uiConfigTcDetail/uiConfigTcDetail.module.ts',
  'src/sm_client/app/components/serializedTestInspection/TestInspect/testInspectNcCreate/testInspectNcCreate.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcActionHistory/sfeNcActionHistory.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcApprovals/sfeNcApprovals.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcCauseCorrectiveAction/sfeNcCauseCorrectiveAction.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcClosure/sfeNcClosure.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcDiscrepancy/sfeNcDiscrepancy.module.ts',
  'src/sm_client/app/components/shopFloorExecution/sfeNonconformance/sfeNcDisposition/sfeNcDisposition.module.ts'
];

let fixedCount = 0;

filesToFix.forEach(file => {
  try {
    if (!fs.existsSync(file)) {
      console.log(`Skipping ${file} (not found)`);
      return;
    }
    
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    // Fix the most common patterns
    // Pattern 1: RouterModule.forChild([]) at end without closing bracket
    content = content.replace(/(.*RouterModule\.forChild\(\[\]\))\s*\n\s*\}\)/g, '$1\n  \n  ],\n})');
    
    // Pattern 2: Missing comma after array declarations before next property
    content = content.replace(/(\s*\])\s*\n(\s*(declarations|schemas|exports|providers):)/g, '$1,\n$2');
    
    // Pattern 3: Missing comma after single-line declarations
    content = content.replace(/(declarations:\s*\[[^\]]+\])\s*\n(\s*(schemas|exports|providers):)/g, '$1,\n$2');
    content = content.replace(/(exports:\s*\[[^\]]+\])\s*\n(\s*(schemas|providers|declarations):)/g, '$1,\n$2');
    content = content.replace(/(providers:\s*\[[^\]]+\])\s*\n(\s*(declarations|schemas|exports):)/g, '$1,\n$2');
    content = content.replace(/(schemas:\s*\[CUSTOM_ELEMENTS_SCHEMA\])\s*\n(\s*(exports|providers|declarations):)/g, '$1,\n$2');
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`✓ Fixed: ${file}`);
      fixedCount++;
    } else {
      console.log(`- No changes needed: ${file}`);
    }
  } catch (error) {
    console.error(`✗ Error fixing ${file}:`, error.message);
  }
});

console.log(`\n🎯 Total files fixed: ${fixedCount}`);