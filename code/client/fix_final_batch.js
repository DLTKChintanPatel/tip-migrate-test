const fs = require('fs');

// Get the remaining files with comma errors
const { execSync } = require('child_process');

try {
  // Get files with TS1005 comma errors
  const output = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | grep "TS1005.*\',\' expected"', { encoding: 'utf8' });
  
  const fileLines = output.trim().split('\n').filter(line => line.length > 0);
  const filesToFix = [];
  
  fileLines.forEach(line => {
    const match = line.match(/^([^:]+):/);
    if (match) {
      const filePath = match[1];
      if (!filesToFix.includes(filePath)) {
        filesToFix.push(filePath);
      }
    }
  });
  
  console.log(`Found ${filesToFix.length} files to fix:`);
  
  let fixedCount = 0;
  
  filesToFix.forEach(file => {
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

      content = content.replace(
        /(\s*\])\s*\n(\s*providers:)/g,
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
  
  console.log(`Final batch fix completed! Fixed ${fixedCount} files.`);
  
} catch (error) {
  console.error('Error running TypeScript compiler:', error.message);
}