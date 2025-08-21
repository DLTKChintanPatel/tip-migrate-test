const fs = require('fs');

// Files that need schemas: [CUSTOM_ELEMENTS_SCHEMA] comma fix
const riModuleFiles = [
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/riLabel/riLabel.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/RiNcHistory/RiNcHistory.module.ts',
  'src/sm_client/app/components/receivingInspection/receivingInspectionModals/riSelectSI/riSelectSI.module.ts'
];

riModuleFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Fix missing comma after schemas: [CUSTOM_ELEMENTS_SCHEMA]
    content = content.replace(
      /(schemas:\s*\[CUSTOM_ELEMENTS_SCHEMA\])\s*\n(\s*exports:)/g,
      '$1,\n$2'
    );
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed: ${file}`);
  } catch (error) {
    console.error(`Error fixing ${file}:`, error.message);
  }
});

console.log('RI modules batch fix completed!');