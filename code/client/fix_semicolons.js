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

// Function to fix semicolons in component decorators
function fixComponentSemicolons(content) {
    // Fix patterns like: selector: 'value'; -> selector: 'value',
    content = content.replace(/(\s+selector:\s*['"`][^'"`]*['"`]);/g, '$1,');
    
    // Fix patterns like: templateUrl: 'value'; -> templateUrl: 'value',  
    content = content.replace(/(\s+templateUrl:\s*['"`][^'"`]*['"`]);/g, '$1,');
    
    // Fix patterns like: styleUrls: [...]; -> styleUrls: [...],
    content = content.replace(/(\s+styleUrls:\s*\[[^\]]*\]);/g, '$1,');
    
    // Fix patterns like: standalone: true; -> standalone: true,
    content = content.replace(/(\s+standalone:\s*true);/g, '$1,');
    content = content.replace(/(\s+standalone:\s*false);/g, '$1,');
    
    // Fix malformed patterns like: selector: 'value';, -> selector: 'value',
    content = content.replace(/(\s+selector:\s*['"`][^'"`]*['"`]);,/g, '$1,');
    content = content.replace(/(\s+templateUrl:\s*['"`][^'"`]*['"`]);,/g, '$1,');
    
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
                const fixedContent = fixComponentSemicolons(content);
                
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