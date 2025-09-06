const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get all TS2345 errors related to incorrect super() arguments
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS2345.*Argument of type.*NavigationService.*Router"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS2345'));

console.log(`Found ${errors.length} TS2345 NavigationService/Router super() errors to fix`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        // Parse error: src/path/file.ts(line,col): error TS2345...
        const match = error.match(/^(.+?)\((\d+),(\d+)\):/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1; // Convert to 0-based
        
        console.log(`\n${index + 1}/${errors.length}: Fixing ${path.basename(filePath)}:${lineNum + 1}`);
        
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
        
        // Look for the constructor to understand parameter injection
        let constructorMatch = content.match(/constructor\s*\(([^)]+)\)/s);
        if (constructorMatch) {
            const params = constructorMatch[1];
            
            // Check if router is injected in constructor
            if (params.includes('router: Router') || params.includes('protected router: Router') || params.includes('private router: Router')) {
                // Router is injected - use 'router' instead of 'this.router'
                const newLine = line.replace(/this\.router/g, 'router');
                lines[lineNum] = newLine;
                fs.writeFileSync(filePath, lines.join('\n'));
                fixedCount++;
                console.log(`  ✅ Fixed: Changed 'this.router' to 'router' in super call`);
            } else {
                // Router not injected - remove router parameter from super call
                const newLine = line.replace(/, this\.router\)/, ')').replace(/this\.router,\s*/, '');
                lines[lineNum] = newLine;
                fs.writeFileSync(filePath, lines.join('\n'));
                fixedCount++;
                console.log(`  ✅ Fixed: Removed router parameter from super call`);
            }
        } else {
            console.log(`  ❌ Could not find constructor`);
        }
        
    } catch (err) {
        console.log(`  ❌ Error fixing ${error}: ${err.message}`);
    }
});

console.log(`\n🚀 EMERGENCY FIX COMPLETE: Fixed ${fixedCount}/${errors.length} NavigationService/Router super() errors!`);