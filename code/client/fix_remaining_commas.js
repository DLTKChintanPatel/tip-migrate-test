const fs = require('fs');
const glob = require('glob');

// Fix specific remaining patterns
function fixFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        
        // Fix 1: Object properties ending with semicolon instead of comma
        // Pattern: "    propertyName: [something];" -> "    propertyName: [something],"
        content = content.replace(/^(\s+)(\w+):\s*(\[[^\]]+\]);$/gm, '$1$2: $3,');
        
        // Fix 2: Component decorator properties with semicolons  
        // Pattern: "  standalone: true;" -> "  standalone: true,"
        content = content.replace(/^(\s+)(standalone|selector|templateUrl|styleUrls):\s*([^,;]+);$/gm, '$1$2: $3,');
        
        // Fix 3: Route properties with semicolons
        // Pattern: "    canActivate: [something];" -> "    canActivate: [something],"
        content = content.replace(/^(\s+)(canActivate|canActivateChild|path|redirectTo|pathMatch|loadComponent):\s*([^,;]+);$/gm, '$1$2: $3,');
        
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

// Get all .ts files and process them
glob('src/sm_client/**/*.ts', (err, files) => {
    if (err) {
        console.error('Error finding files:', err);
        return;
    }
    
    let fixedFiles = 0;
    
    files.forEach(file => {
        if (fixFile(file)) {
            console.log(`Fixed: ${file}`);
            fixedFiles++;
        }
    });
    
    console.log(`\nFixed ${fixedFiles} files total`);
});