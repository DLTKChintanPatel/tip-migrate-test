const fs = require('fs');
const { execSync } = require('child_process');

// Get all TS17009 errors
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS17009"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS17009'));

console.log(`Found ${errors.length} TS17009 super constructor call errors to fix`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        // Parse error: src/path/file.ts(line,col): error TS17009: message
        const match = error.match(/^(.+?)\((\d+),(\d+)\):/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1; // Convert to 0-based
        const colNum = parseInt(match[3]) - 1;
        
        console.log(`\n${index + 1}/${errors.length}: Fixing ${filePath}:${lineNum + 1}`);
        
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
        
        // Find constructor and fix super call order
        let constructorStart = -1;
        let superCallLine = -1;
        let thisAccessLine = lineNum;
        
        // Find the constructor
        for (let i = lineNum; i >= Math.max(0, lineNum - 50); i--) {
            if (lines[i].includes('constructor(') || lines[i].match(/constructor\s*\(/)) {
                constructorStart = i;
                break;
            }
        }
        
        if (constructorStart === -1) {
            console.log(`  ❌ Constructor not found near line ${lineNum + 1}`);
            return;
        }
        
        // Find super call in constructor
        for (let i = constructorStart; i < Math.min(lines.length, constructorStart + 30); i++) {
            if (lines[i].includes('super(')) {
                superCallLine = i;
                break;
            }
        }
        
        if (superCallLine === -1) {
            console.log(`  ❌ Super call not found in constructor`);
            return;
        }
        
        // If super is already before this access, skip
        if (superCallLine < thisAccessLine) {
            console.log(`  ✅ Super already before this access, skipping`);
            return;
        }
        
        // Move super call to be first in constructor body
        const superLine = lines[superCallLine].trim();
        const constructorLine = lines[constructorStart];
        
        // Remove the super call from its current position
        lines.splice(superCallLine, 1);
        
        // Find the opening brace of constructor
        let braceIndex = constructorStart;
        for (let i = constructorStart; i < Math.min(lines.length, constructorStart + 10); i++) {
            if (lines[i].includes('{')) {
                braceIndex = i;
                break;
            }
        }
        
        // Insert super call right after opening brace
        const indent = constructorLine.match(/^\s*/)[0] + '    '; // Add extra indentation
        lines.splice(braceIndex + 1, 0, indent + superLine + (superLine.endsWith(';') ? '' : ';'));
        
        // Write the fixed content
        fs.writeFileSync(filePath, lines.join('\n'));
        fixedCount++;
        console.log(`  ✅ Fixed: Moved super() to beginning of constructor`);
        
    } catch (err) {
        console.log(`  ❌ Error fixing ${error}: ${err.message}`);
    }
});

console.log(`\n🚀 BATCH 1 COMPLETE: Fixed ${fixedCount}/${errors.length} super constructor call errors!`);