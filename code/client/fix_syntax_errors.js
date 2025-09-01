#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Function to fix common syntax patterns
function fixSyntaxErrors(content, filePath) {
    let fixed = content;
    let changes = 0;
    
    // Fix trailing commas in function signatures like "function(): void {,"
    const trailingCommaInFunction = /(\): \w+\s*\{)\s*,/g;
    fixed = fixed.replace(trailingCommaInFunction, '$1');
    if (trailingCommaInFunction.test(content)) changes++;
    
    // Fix trailing commas at end of statements like "statement;,"
    const trailingCommaAfterSemicolon = /;,/g;
    fixed = fixed.replace(trailingCommaAfterSemicolon, ';');
    if (trailingCommaAfterSemicolon.test(content)) changes++;
    
    // Fix missing commas in imports arrays - look for patterns like "Module,        OtherModule"
    const missingCommaInImports = /(\w+),(\s+)(\w+)/g;
    let importMatches = content.match(/imports:\s*\[([\s\S]*?)\]/);
    if (importMatches) {
        let importsContent = importMatches[1];
        // Fix missing comma between modules in imports
        let fixedImports = importsContent.replace(/(\w+)(\s+)(\w+)/g, '$1,$2$3');
        if (fixedImports !== importsContent) {
            fixed = fixed.replace(importMatches[0], `imports: [${fixedImports}]`);
            changes++;
        }
    }
    
    // Fix object syntax issues - trailing commas in object literals
    const trailingCommaInObject = /,(\s*)\}/g;
    const objectMatches = content.match(trailingCommaInObject);
    if (objectMatches) {
        fixed = fixed.replace(trailingCommaInObject, '$1}');
        changes++;
    }
    
    // Fix router navigate syntax issues - extra braces and commas
    const routerNavigateIssue = /router\.navigate\(\[.*?\],\s*\{\s*queryParams:\s*params\s*,\s*\{reload:/g;
    if (routerNavigateIssue.test(content)) {
        fixed = fixed.replace(/router\.navigate\(\[(.*?)\],\s*\{\s*queryParams:\s*(params)\s*,\s*\{reload:(.*?)\}\s*\}\s*\);/g, 
                             'router.navigate([$1], { queryParams: $2, reload: $3 });');
        changes++;
    }
    
    // Fix extra commas at end of lines like "statement;,"
    const extraCommaAtEnd = /,\s*$/gm;
    fixed = fixed.replace(extraCommaAtEnd, '');
    if (extraCommaAtEnd.test(content)) changes++;
    
    return { content: fixed, changes };
}

// Function to get all TypeScript files
function getAllTsFiles(dir, filesList = []) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
            getAllTsFiles(filePath, filesList);
        } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
            filesList.push(filePath);
        }
    });
    
    return filesList;
}

// Main execution
console.log('Starting syntax error fixes...');

const sourceDir = path.join(__dirname, 'src');
const tsFiles = getAllTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} TypeScript files to process`);

let totalChanges = 0;
let filesChanged = 0;

tsFiles.forEach((filePath, index) => {
    try {
        if (index % 100 === 0) {
            console.log(`Processing file ${index + 1}/${tsFiles.length}: ${filePath.replace(__dirname, '.')}`);
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const result = fixSyntaxErrors(content, filePath);
        
        if (result.changes > 0) {
            fs.writeFileSync(filePath, result.content, 'utf8');
            totalChanges += result.changes;
            filesChanged++;
        }
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
    }
});

console.log(`\nCompleted! Fixed ${totalChanges} issues in ${filesChanged} files`);
console.log('Running TypeScript check...');

try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}