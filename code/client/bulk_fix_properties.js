const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Very conservative patterns to fix only clear cases
function fixFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Fix 1: Property declarations ending with comma - very specific pattern
        // Matches: "    propertyName: Type," (where Type doesn't contain = or ;)
        content = content.replace(/^(\s+)(\w+):\s*([A-Za-z\[\]<>_,\s]+[^=;]),\s*$/gm, '$1$2: $3;');
        
        // Fix 2: Boolean property declarations ending with comma
        // Matches: "    propertyName: boolean," 
        content = content.replace(/^(\s+)(\w+):\s*(boolean|string|number|any)\s*,\s*$/gm, '$1$2: $3;');
        
        if (content !== originalContent) {
            fs.writeFileSync(filePath, content);
            return true;
        }
        return false;
    } catch (err) {
        console.warn(`Error processing ${filePath}: ${err.message}`);
        return false;
    }
}

// Get all .ts files
glob('src/sm_client/**/*.ts', (err, files) => {
    if (err) {
        console.error('Error finding files:', err);
        return;
    }
    
    let fixedFiles = 0;
    let totalFiles = files.length;
    
    files.forEach(file => {
        if (fixFile(file)) {
            console.log(`Fixed: ${file}`);
            fixedFiles++;
        }
    });
    
    console.log(`\nFixed ${fixedFiles} out of ${totalFiles} files`);
});