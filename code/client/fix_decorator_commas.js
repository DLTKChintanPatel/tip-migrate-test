#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function fixDecoratorCommas(content) {
    let fixed = content;
    let changes = 0;
    
    // Fix @Component decorator syntax - missing commas between properties
    // Pattern: `selector: '...'` followed by newline and another property
    const componentDecoratorRegex = /@Component\(\s*\{[^}]*\}\s*\)/gs;
    const componentMatches = content.match(componentDecoratorRegex);
    
    if (componentMatches) {
        componentMatches.forEach(decorator => {
            let fixedDecorator = decorator;
            
            // Fix missing comma after template property
            fixedDecorator = fixedDecorator.replace(
                /(\s+`[^`]*`)\s*(\r?\n\s*)(styleUrls|standalone|imports|templateUrl)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after selector property
            fixedDecorator = fixedDecorator.replace(
                /(selector:\s*['"'][^'"]*['"])\s*(\r?\n\s*)(template|templateUrl|styleUrls|standalone|imports)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after templateUrl property
            fixedDecorator = fixedDecorator.replace(
                /(templateUrl:\s*['"'][^'"]*['"])\s*(\r?\n\s*)(selector|template|styleUrls|standalone|imports)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after styleUrls property
            fixedDecorator = fixedDecorator.replace(
                /(styleUrls:\s*\[[^\]]*\])\s*(\r?\n\s*)(selector|template|templateUrl|standalone|imports)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after standalone property
            fixedDecorator = fixedDecorator.replace(
                /(standalone:\s*(?:true|false))\s*(\r?\n\s*)(selector|template|templateUrl|styleUrls|imports)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after imports array property
            fixedDecorator = fixedDecorator.replace(
                /(imports:\s*\[[^\]]*\])\s*(\r?\n\s*)(selector|template|templateUrl|styleUrls|standalone)/g,
                '$1,$2$3'
            );
            
            if (fixedDecorator !== decorator) {
                fixed = fixed.replace(decorator, fixedDecorator);
                changes++;
            }
        });
    }
    
    // Fix @NgModule decorator syntax - similar pattern
    const moduleDecoratorRegex = /@NgModule\(\s*\{[^}]*\}\s*\)/gs;
    const moduleMatches = content.match(moduleDecoratorRegex);
    
    if (moduleMatches) {
        moduleMatches.forEach(decorator => {
            let fixedDecorator = decorator;
            
            // Fix missing comma after imports array in @NgModule
            fixedDecorator = fixedDecorator.replace(
                /(imports:\s*\[[^\]]*\])\s*(\r?\n\s*)(exports|declarations|providers|bootstrap)/g,
                '$1,$2$3'
            );
            
            // Fix missing comma after exports array
            fixedDecorator = fixedDecorator.replace(
                /(exports:\s*\[[^\]]*\])\s*(\r?\n\s*)(imports|declarations|providers|bootstrap)/g,
                '$1,$2$3'
            );
            
            if (fixedDecorator !== decorator) {
                fixed = fixed.replace(decorator, fixedDecorator);
                changes++;
            }
        });
    }
    
    // Fix object literal commas in general
    const lines = fixed.split('\n');
    const fixedLines = [];
    let inObjectLiteral = false;
    let braceDepth = 0;
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        const trimmedLine = line.trim();
        const nextLine = i < lines.length - 1 ? lines[i + 1].trim() : '';
        
        // Track brace depth
        braceDepth += (line.match(/\{/g) || []).length;
        braceDepth -= (line.match(/\}/g) || []).length;
        
        if (braceDepth > 0) {
            // We're inside an object literal
            // Fix missing comma after property when next line is another property
            if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*[^,{}\[\]]+$/) && 
                nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
                line = line + ',';
                changes++;
            }
            // Fix missing comma after array property
            else if (trimmedLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:\s*\[[^\]]*\]$/) && 
                     nextLine && nextLine.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/)) {
                line = line + ',';
                changes++;
            }
        }
        
        fixedLines.push(line);
    }
    
    return { content: fixedLines.join('\n'), changes };
}

function getAllTsFiles(dir, filesList = []) {
    try {
        const files = fs.readdirSync(dir);
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            try {
                const stat = fs.statSync(filePath);
                
                if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
                    getAllTsFiles(filePath, filesList);
                } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
                    filesList.push(filePath);
                }
            } catch (statError) {
                // Skip files we can't stat
            }
        });
    } catch (readError) {
        // Skip directories we can't read
    }
    
    return filesList;
}

// Main execution
console.log('Starting decorator and object literal comma fixes...');

const sourceDir = path.join(__dirname, 'src');
const tsFiles = getAllTsFiles(sourceDir);

console.log(`Found ${tsFiles.length} TypeScript files to process`);

let totalChanges = 0;
let filesChanged = 0;
let processedCount = 0;

// Process in smaller batches
const batchSize = 100;
for (let i = 0; i < tsFiles.length; i += batchSize) {
    const batch = tsFiles.slice(i, i + batchSize);
    console.log(`Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(tsFiles.length/batchSize)}`);
    
    batch.forEach(filePath => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const result = fixDecoratorCommas(content);
            
            if (result.changes > 0) {
                fs.writeFileSync(filePath, result.content, 'utf8');
                totalChanges += result.changes;
                filesChanged++;
            }
            processedCount++;
        } catch (error) {
            // Skip files we can't process
        }
    });
}

console.log(`\nCompleted! Processed ${processedCount} files`);
console.log(`Fixed ${totalChanges} decorator/object comma issues in ${filesChanged} files`);

// Check error count
console.log('Running TypeScript check...');
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}