const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get all TS2554 errors related to constructor argument mismatches
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS2554.*Expected.*arguments"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS2554'));

console.log(`Found ${errors.length} TS2554 constructor argument mismatch errors to fix`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        // Parse error: src/path/file.ts(line,col): error TS2554: Expected X arguments, but got Y.
        const match = error.match(/^(.+?)\((\d+),(\d+)\):\s+error TS2554:\s+Expected (\d+) arguments, but got (\d+)/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1; // Convert to 0-based
        const expectedArgs = parseInt(match[4]);
        const actualArgs = parseInt(match[5]);
        
        console.log(`\n${index + 1}/${errors.length}: Fixing ${path.basename(filePath)}:${lineNum + 1}`);
        console.log(`  📍 Expected ${expectedArgs} args, got ${actualArgs}`);
        
        if (!fs.existsSync(filePath)) {
            console.log(`  ❌ File not found: ${filePath}`);
            return;
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        
        if (lineNum >= lines.length) {
            console.log(`  ❌ Line ${lineNum + 1} not found in file`);
            return;
        }
        
        let line = lines[lineNum];
        console.log(`  📍 Original: ${line.trim()}`);
        
        // Handle super calls - add missing router parameter
        if (line.includes('super(')) {
            const missing = expectedArgs - actualArgs;
            
            if (missing === 1 && !line.includes('this.router')) {
                // Add router parameter
                const newLine = line.replace(/super\((.*)\);?/, (match, args) => {
                    const trimmedArgs = args.trim();
                    const separator = trimmedArgs ? ', ' : '';
                    return `super(${trimmedArgs}${separator}this.router);`;
                });
                
                lines[lineNum] = newLine;
                fs.writeFileSync(filePath, lines.join('\n'));
                fixedCount++;
                console.log(`  ✅ Fixed: Added router parameter to super call`);
                return;
            }
        }
        
        // Handle regular constructor calls - try to identify the missing parameters
        if (line.includes('new ') || line.includes('(')) {
            // Try to understand the constructor signature by looking for class definition
            const classMatch = content.match(/class\s+\w+.*?constructor\s*\((.*?)\)/s);
            
            if (classMatch) {
                const constructorArgs = classMatch[1];
                console.log(`  📍 Constructor params: ${constructorArgs.replace(/\s+/g, ' ').trim()}`);
                
                // For common patterns, add typical missing parameters
                if (missing === 1) {
                    if (line.includes('FormView') || line.includes('Component')) {
                        // Try adding router
                        const newLine = line.replace(/\((.*)\)/, (match, args) => {
                            const trimmedArgs = args.trim();
                            const separator = trimmedArgs ? ', ' : '';
                            return `(${trimmedArgs}${separator}this.router)`;
                        });
                        
                        lines[lineNum] = newLine;
                        fs.writeFileSync(filePath, lines.join('\n'));
                        fixedCount++;
                        console.log(`  ✅ Fixed: Added router parameter`);
                        return;
                    }
                }
            }
        }
        
        console.log(`  ⚠️  Manual fix required for complex constructor mismatch`);
        
    } catch (err) {
        console.log(`  ❌ Error fixing ${error}: ${err.message}`);
    }
});

console.log(`\n🚀 BATCH 3 PROGRESS: Fixed ${fixedCount}/${errors.length} constructor argument errors!`);