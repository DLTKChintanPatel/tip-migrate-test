const fs = require('fs');
const { execSync } = require('child_process');

console.log('🚀 FINAL TARGETED FIX - Adding router parameters to super() calls that need them');

// Get super call errors that need router
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS2554.*Expected 6 arguments, but got 5"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS2554'));

console.log(`Found ${errors.length} super() calls missing router parameter`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        const match = error.match(/^(.+?)\((\d+),(\d+)\):/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1;
        
        console.log(`${index + 1}/${errors.length}: Fixing ${filePath.split('/').pop()}:${lineNum + 1}`);
        
        if (!fs.existsSync(filePath)) return;
        
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        
        if (lineNum >= lines.length) return;
        
        const line = lines[lineNum];
        console.log(`  Before: ${line.trim()}`);
        
        // Add router parameter to super call
        const newLine = line.replace(/super\((.*)\);?/, (match, args) => {
            const trimmedArgs = args.trim();
            return `super(${trimmedArgs}, router);`;
        });
        
        lines[lineNum] = newLine;
        fs.writeFileSync(filePath, lines.join('\n'));
        fixedCount++;
        console.log(`  After:  ${newLine.trim()}`);
        
    } catch (err) {
        console.log(`  ❌ Error: ${err.message}`);
    }
});

console.log(`\n✅ Fixed ${fixedCount}/${errors.length} super() calls with missing router parameter!`);

// Now check total error count
try {
    const finalResult = execSync('npx tsc --noEmit 2>&1 | grep "error TS" | wc -l', { encoding: 'utf8', cwd: process.cwd() });
    console.log(`\n📊 Current total errors: ${finalResult.trim()}`);
} catch (e) {
    console.log('\n📊 Error count check failed');
}