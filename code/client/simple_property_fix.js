const fs = require('fs');

function fixFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Very conservative pattern: Only fix clear property declarations that end with comma
        // Pattern: whitespace + word + colon + space + type + comma + optional whitespace + newline
        content = content.replace(/^(\s+)(\w+):\s*([^,;=\n]+),\s*$/gm, '$1$2: $3;');
        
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

// Process app.component.ts specifically
const filePath = 'src/sm_client/app/app.component.ts';
const fixed = fixFile(filePath);
if (fixed) {
    console.log(`Fixed: ${filePath}`);
} else {
    console.log(`No changes needed in: ${filePath}`);
}