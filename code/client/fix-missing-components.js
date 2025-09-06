const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get all TS2304 errors related to missing components
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS2304.*Cannot find name"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS2304'));

console.log(`Found ${errors.length} TS2304 missing component errors to fix`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        // Parse error: src/path/file.ts(line,col): error TS2304: Cannot find name 'ComponentName'.
        const match = error.match(/^(.+?)\((\d+),(\d+)\):\s+error TS2304:\s+Cannot find name '([^']+)'/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1; // Convert to 0-based
        const componentName = match[4];
        
        console.log(`\n${index + 1}/${errors.length}: Fixing ${componentName} in ${path.basename(filePath)}`);
        
        if (!fs.existsSync(filePath)) {
            console.log(`  ❌ File not found: ${filePath}`);
            return;
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        
        // Find the component file path
        const dir = path.dirname(filePath);
        let componentFile = null;
        
        // Look for component file in same directory or parent directories
        const possibleNames = [
            `${componentName.charAt(0).toLowerCase() + componentName.slice(1)}.component.ts`,
            `${componentName.toLowerCase()}.component.ts`,
            `${componentName.replace(/Component$/, '').toLowerCase()}.component.ts`,
            `${componentName.replace(/Component$/, '').charAt(0).toLowerCase() + componentName.replace(/Component$/, '').slice(1)}.component.ts`
        ];
        
        for (const possibleName of possibleNames) {
            const possiblePath = path.join(dir, possibleName);
            if (fs.existsSync(possiblePath)) {
                componentFile = possiblePath;
                break;
            }
        }
        
        // If not found in same dir, look in subdirectories
        if (!componentFile) {
            try {
                const files = fs.readdirSync(dir, { withFileTypes: true });
                for (const file of files) {
                    if (file.isDirectory()) {
                        for (const possibleName of possibleNames) {
                            const possiblePath = path.join(dir, file.name, possibleName);
                            if (fs.existsSync(possiblePath)) {
                                componentFile = possiblePath;
                                break;
                            }
                        }
                        if (componentFile) break;
                    }
                }
            } catch (e) {
                // Ignore directory read errors
            }
        }
        
        if (!componentFile) {
            console.log(`  ❌ Component file not found for ${componentName}`);
            return;
        }
        
        // Read component file to get the exported class name
        const componentContent = fs.readFileSync(componentFile, 'utf8');
        const classMatch = componentContent.match(/export\s+class\s+(\w+)/);
        
        if (!classMatch) {
            console.log(`  ❌ No exported class found in ${componentFile}`);
            return;
        }
        
        const actualClassName = classMatch[1];
        console.log(`  📍 Found class: ${actualClassName}`);
        
        // Create the import statement
        const relativePath = path.relative(dir, componentFile).replace(/\\/g, '/').replace(/\.ts$/, '');
        const importPath = relativePath.startsWith('./') ? relativePath : `./${relativePath}`;
        
        // Check if import already exists
        if (content.includes(`from '${importPath}'`) || content.includes(`from "${importPath}"`)) {
            console.log(`  ✅ Import already exists, just need to fix class name`);
            
            // Fix the class name in the file
            const updatedContent = content.replace(
                new RegExp(`\\b${componentName}\\b`, 'g'), 
                actualClassName
            );
            fs.writeFileSync(filePath, updatedContent);
            fixedCount++;
            console.log(`  ✅ Fixed: Updated ${componentName} to ${actualClassName}`);
            return;
        }
        
        // Add import statement
        const importStatement = `import { ${actualClassName} } from '${importPath}';`;
        
        // Find where to insert the import (after other imports)
        let insertIndex = 0;
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].trim().startsWith('import ')) {
                insertIndex = i + 1;
            } else if (lines[i].trim() === '' && insertIndex > 0) {
                break;
            } else if (!lines[i].trim().startsWith('import ') && insertIndex > 0) {
                break;
            }
        }
        
        lines.splice(insertIndex, 0, importStatement);
        
        // Update the component name if different
        const updatedLines = lines.map(line => 
            line.replace(new RegExp(`\\b${componentName}\\b`, 'g'), actualClassName)
        );
        
        // Write the updated content
        fs.writeFileSync(filePath, updatedLines.join('\n'));
        fixedCount++;
        console.log(`  ✅ Fixed: Added import and updated ${componentName} to ${actualClassName}`);
        
    } catch (err) {
        console.log(`  ❌ Error fixing ${error}: ${err.message}`);
    }
});

console.log(`\n🚀 BATCH 2 PROGRESS: Fixed ${fixedCount}/${errors.length} missing component errors!`);