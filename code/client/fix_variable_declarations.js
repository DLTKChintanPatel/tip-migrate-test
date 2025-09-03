const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to recursively find all .ts files
function findTSFiles(dir) {
    const pattern = path.join(dir, '**/*.ts');
    return new Promise((resolve, reject) => {
        glob(pattern, (err, files) => {
            if (err) reject(err);
            else resolve(files);
        });
    });
}

// Function to fix variable declaration syntax errors
function fixVariableDeclarations(content) {
    // Fix patterns like: let/var/const variable = value, (new line) let variable2
    content = content.replace(/(let|var|const)\s+([^=]+)=([^,;]*),\s*\n\s*(let|var|const)\s+/g, '$1 $2=$3;\n    $4 ');
    
    // Fix for loop syntax: for (let i = 0, condition && ...; i++)
    content = content.replace(/for\s*\(\s*(let|var|const)\s+([^=]+)=([^,]+),\s*([^;]+);\s*([^)]+)\)/g, 'for ($1 $2=$3; $4; $5)');
    
    // Fix CSS property syntax errors like: 'property'!: 'value';
    content = content.replace(/('[^']*')!\s*:\s*('[^']*');/g, "$1: $2");
    
    return content;
}

// Main function
async function main() {
    try {
        const files = await findTSFiles('src/sm_client');
        
        let fixedFiles = 0;
        for (const file of files) {
            try {
                const content = fs.readFileSync(file, 'utf8');
                const fixedContent = fixVariableDeclarations(content);
                
                if (content !== fixedContent) {
                    fs.writeFileSync(file, fixedContent);
                    fixedFiles++;
                    console.log(`Fixed: ${file}`);
                }
            } catch (err) {
                console.warn(`Skipping file ${file}: ${err.message}`);
            }
        }
        
        console.log(`\nFixed ${fixedFiles} files total`);
    } catch (err) {
        console.error('Error:', err);
    }
}

main();