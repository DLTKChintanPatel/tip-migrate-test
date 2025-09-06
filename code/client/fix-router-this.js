const fs = require('fs');
const { execSync } = require('child_process');

console.log('🚀 FIXING ROUTER REFERENCES - Converting router to this.router');

// Get all TS2663 errors for router
const result = execSync('npx tsc --noEmit 2>&1 | grep "TS2663.*Cannot find name .router"', { encoding: 'utf8', cwd: process.cwd() });
const errors = result.trim().split('\n').filter(line => line.includes('TS2663'));

console.log(`Found ${errors.length} router reference errors to fix`);

let fixedCount = 0;

errors.forEach((error, index) => {
    try {
        const match = error.match(/^(.+?)\((\d+),(\d+)\):/);
        if (!match) return;
        
        const filePath = match[1];
        const lineNum = parseInt(match[2]) - 1;
        
        if (index < 10) {
            console.log(`${index + 1}/${errors.length}: Fixing ${filePath.split('/').pop()}:${lineNum + 1}`);
        }
        
        if (!fs.existsSync(filePath)) return;
        
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        
        if (lineNum >= lines.length) return;
        
        const line = lines[lineNum];
        
        // Check if constructor has router parameter injected
        const constructorMatch = content.match(/constructor\s*\(([^)]+)\)/s);
        let hasRouterParam = false;
        
        if (constructorMatch) {
            const params = constructorMatch[1];
            hasRouterParam = params.includes('router: Router') || 
                           params.includes('protected router: Router') || 
                           params.includes('private router: Router') ||
                           params.includes('public router: Router');
        }
        
        if (hasRouterParam) {
            // Use 'router' (parameter)
            const newLine = line.replace(/this\.router/g, 'router');
            lines[lineNum] = newLine;
        } else {
            // Use 'this.router' (property)
            const newLine = line.replace(/([^.])\brouter\b/g, '$1this.router');
            lines[lineNum] = newLine;
        }
        
        fs.writeFileSync(filePath, lines.join('\n'));
        fixedCount++;
        
    } catch (err) {
        if (index < 10) {
            console.log(`  ❌ Error: ${err.message}`);
        }
    }
});

console.log(`\n✅ Fixed ${fixedCount}/${errors.length} router reference errors!`);

// Check final error count
try {
    const finalResult = execSync('npx tsc --noEmit 2>&1 | grep "error TS" | wc -l', { encoding: 'utf8', cwd: process.cwd() });
    console.log(`📊 Current total errors: ${finalResult.trim()}`);
} catch (e) {
    console.log('📊 Error count check failed');
}