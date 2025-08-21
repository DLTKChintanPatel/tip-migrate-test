const fs = require('fs');
const { execSync } = require('child_process');

function fixCommaErrors() {
  try {
    // Get all unique files with TS1005 comma errors
    const output = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | grep "TS1005" | awk -F"\\(" "{print $1}" | sort | uniq', { encoding: 'utf8' });
    
    const filesToFix = output.trim().split('\n').filter(line => line.length > 0);
    
    console.log(`Found ${filesToFix.length} files with comma errors to fix.`);
    
    let fixedCount = 0;
    
    filesToFix.forEach(file => {
      try {
        if (!fs.existsSync(file)) {
          console.log(`File not found: ${file}`);
          return;
        }
        
        let content = fs.readFileSync(file, 'utf8');
        let originalContent = content;
        
        // Pattern 1: Missing comma after ] and before declarations/schemas/exports/providers
        content = content.replace(/(\s*\])\s*\n(\s*(declarations|schemas|exports|providers):)/g, '$1,\n$2');
        
        // Pattern 2: RouterModule.forChild([]) at end of imports without proper closing
        content = content.replace(/(.*RouterModule\.forChild\(\[\]\))\s*\n\s*\}\)/g, '$1\n  \n  ],\n})');
        
        // Pattern 3: Missing comma after schemas: [CUSTOM_ELEMENTS_SCHEMA]
        content = content.replace(/(schemas:\s*\[CUSTOM_ELEMENTS_SCHEMA\])\s*\n(\s*(exports|providers|declarations):)/g, '$1,\n$2');
        
        // Pattern 4: Missing comma after various array declarations
        content = content.replace(/(providers:\s*\[[^\]]+\])\s*\n(\s*(declarations|schemas|exports):)/g, '$1,\n$2');
        content = content.replace(/(declarations:\s*\[[^\]]+\])\s*\n(\s*(schemas|exports|providers):)/g, '$1,\n$2');
        content = content.replace(/(exports:\s*\[[^\]]+\])\s*\n(\s*(schemas|providers|declarations):)/g, '$1,\n$2');
        
        if (content !== originalContent) {
          fs.writeFileSync(file, content, 'utf8');
          console.log(`✓ Fixed: ${file}`);
          fixedCount++;
        }
      } catch (error) {
        console.error(`✗ Error fixing ${file}:`, error.message);
      }
    });
    
    console.log(`\n🎯 Fixed ${fixedCount} files with comma errors!`);
    return fixedCount;
    
  } catch (error) {
    console.error('Error getting comma error list:', error.message);
    return 0;
  }
}

// Run the fix
console.log('🔧 Starting comprehensive comma error fix...\n');
const fixed = fixCommaErrors();

if (fixed > 0) {
  console.log('\n🔍 Checking remaining errors...');
  try {
    const remainingErrors = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' }).trim();
    console.log(`📊 Remaining TypeScript errors: ${remainingErrors}`);
  } catch (error) {
    console.log('Error checking remaining errors:', error.message);
  }
}