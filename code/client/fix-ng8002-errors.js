#!/usr/bin/env node

/**
 * NG8002 Error Fix Automation Script
 * 
 * This script systematically fixes NG8002 errors across Angular standalone components by:
 * 1. FormsModule Fixes: Adding FormsModule for ngModel usage
 * 2. RouterOutlet Fixes: Adding RouterOutlet for <router-outlet> usage
 * 3. CommonModule Fixes: Adding CommonModule for Angular directives
 * 4. DevExtreme Fixes: Adding appropriate DevExtreme imports
 * 5. Custom Component Fixes: Adding imports for tip-* components
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

class NG8002Fixer {
    constructor() {
        this.backupDir = './backup-' + new Date().toISOString().replace(/:/g, '-');
        this.fixedFiles = [];
        this.errors = [];
        this.stats = {
            formsModule: 0,
            commonModule: 0,
            routerOutlet: 0,
            devExtreme: 0,
            customComponents: 0,
            totalFilesProcessed: 0
        };

        // Import mappings
        this.importMappings = {
            // Angular Core
            FormsModule: { from: '@angular/forms', type: 'module' },
            ReactiveFormsModule: { from: '@angular/forms', type: 'module' },
            CommonModule: { from: '@angular/common', type: 'module' },
            RouterOutlet: { from: '@angular/router', type: 'component' },
            RouterLink: { from: '@angular/router', type: 'component' },
            RouterLinkActive: { from: '@angular/router', type: 'component' },
            
            // DevExtreme (common ones)
            DxDataGridModule: { from: 'devextreme-angular', type: 'module' },
            DxButtonModule: { from: 'devextreme-angular', type: 'module' },
            DxTextBoxModule: { from: 'devextreme-angular', type: 'module' },
            DxSelectBoxModule: { from: 'devextreme-angular', type: 'module' },
            DxCheckBoxModule: { from: 'devextreme-angular', type: 'module' },
            DxDateBoxModule: { from: 'devextreme-angular', type: 'module' },
            DxNumberBoxModule: { from: 'devextreme-angular', type: 'module' },
            DxTextAreaModule: { from: 'devextreme-angular', type: 'module' },
            DxTabsModule: { from: 'devextreme-angular', type: 'module' },
            DxPopupModule: { from: 'devextreme-angular', type: 'module' },
            DxFormModule: { from: 'devextreme-angular', type: 'module' },
            DxValidatorModule: { from: 'devextreme-angular', type: 'module' },
            DxGanttModule: { from: 'devextreme-angular', type: 'module' },
            DxTreeListModule: { from: 'devextreme-angular', type: 'module' },
            DxPivotGridModule: { from: 'devextreme-angular', type: 'module' }
        };

        // Template patterns to detect required imports
        this.templatePatterns = {
            formsModule: [
                /\[\(ngModel\)\]/g,
                /ngModel\s*=/g,
                /\(ngModelChange\)/g
            ],
            commonModule: [
                /\*ngFor/g,
                /\*ngIf/g,
                /\[ngClass\]/g,
                /\[ngStyle\]/g,
                /ngClass\s*=/g,
                /ngStyle\s*=/g
            ],
            routerOutlet: [
                /<router-outlet/g
            ],
            routerLink: [
                /\[routerLink\]/g,
                /routerLink\s*=/g,
                /routerLinkActive/g
            ],
            devExtreme: [
                /<dx-data-grid/g,
                /<dx-button/g,
                /<dx-text-box/g,
                /<dx-select-box/g,
                /<dx-check-box/g,
                /<dx-date-box/g,
                /<dx-number-box/g,
                /<dx-text-area/g,
                /<dx-tabs/g,
                /<dx-popup/g,
                /<dx-form/g,
                /<dx-validator/g,
                /<dx-gantt/g,
                /<dx-tree-list/g,
                /<dx-pivot-grid/g
            ]
        };
    }

    log(message, type = 'info') {
        const timestamp = new Date().toISOString();
        const prefix = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
        console.log(`${prefix} [${timestamp}] ${message}`);
    }

    async createBackup() {
        this.log('Creating backup directory...');
        if (!fs.existsSync(this.backupDir)) {
            fs.mkdirSync(this.backupDir, { recursive: true });
        }
    }

    backupFile(filePath) {
        try {
            const relativePath = path.relative(process.cwd(), filePath);
            const backupPath = path.join(this.backupDir, relativePath);
            const backupDir = path.dirname(backupPath);
            
            if (!fs.existsSync(backupDir)) {
                fs.mkdirSync(backupDir, { recursive: true });
            }
            
            fs.copyFileSync(filePath, backupPath);
        } catch (error) {
            this.log(`Failed to backup ${filePath}: ${error.message}`, 'error');
        }
    }

    findStandaloneComponents() {
        this.log('Scanning for standalone components...');
        const componentFiles = glob.sync('src/**/*.component.ts', { absolute: true });
        const standaloneComponents = [];

        for (const file of componentFiles) {
            try {
                const content = fs.readFileSync(file, 'utf8');
                if (/standalone\s*:\s*true/g.test(content)) {
                    standaloneComponents.push(file);
                }
            } catch (error) {
                this.log(`Error reading ${file}: ${error.message}`, 'error');
            }
        }

        this.log(`Found ${standaloneComponents.length} standalone components`);
        return standaloneComponents;
    }

    findTemplateFile(componentFile) {
        const content = fs.readFileSync(componentFile, 'utf8');
        const templateUrlMatch = content.match(/templateUrl\s*:\s*['"`](.+?)['"`]/);
        
        if (templateUrlMatch) {
            const templatePath = templateUrlMatch[1];
            const componentDir = path.dirname(componentFile);
            return path.resolve(componentDir, templatePath);
        }

        // Check for inline template
        const inlineTemplateMatch = content.match(/template\s*:\s*['"`]([\s\S]*?)['"`]/);
        if (inlineTemplateMatch) {
            return { inline: inlineTemplateMatch[1] };
        }

        return null;
    }

    analyzeTemplate(templatePath) {
        let templateContent = '';
        
        if (typeof templatePath === 'string') {
            if (!fs.existsSync(templatePath)) {
                return { required: [], content: '' };
            }
            templateContent = fs.readFileSync(templatePath, 'utf8');
        } else if (templatePath && templatePath.inline) {
            templateContent = templatePath.inline;
        }

        const required = [];

        // Check FormsModule patterns
        const needsFormsModule = this.templatePatterns.formsModule.some(pattern => 
            pattern.test(templateContent)
        );
        if (needsFormsModule) {
            required.push('FormsModule');
        }

        // Check CommonModule patterns
        const needsCommonModule = this.templatePatterns.commonModule.some(pattern => 
            pattern.test(templateContent)
        );
        if (needsCommonModule) {
            required.push('CommonModule');
        }

        // Check RouterOutlet patterns
        const needsRouterOutlet = this.templatePatterns.routerOutlet.some(pattern => 
            pattern.test(templateContent)
        );
        if (needsRouterOutlet) {
            required.push('RouterOutlet');
        }

        // Check RouterLink patterns
        const needsRouterLink = this.templatePatterns.routerLink.some(pattern => 
            pattern.test(templateContent)
        );
        if (needsRouterLink) {
            required.push('RouterLink', 'RouterLinkActive');
        }

        // Check DevExtreme patterns
        for (const pattern of this.templatePatterns.devExtreme) {
            if (pattern.test(templateContent)) {
                if (/<dx-data-grid/g.test(templateContent)) required.push('DxDataGridModule');
                if (/<dx-button/g.test(templateContent)) required.push('DxButtonModule');
                if (/<dx-text-box/g.test(templateContent)) required.push('DxTextBoxModule');
                if (/<dx-select-box/g.test(templateContent)) required.push('DxSelectBoxModule');
                if (/<dx-check-box/g.test(templateContent)) required.push('DxCheckBoxModule');
                if (/<dx-date-box/g.test(templateContent)) required.push('DxDateBoxModule');
                if (/<dx-number-box/g.test(templateContent)) required.push('DxNumberBoxModule');
                if (/<dx-text-area/g.test(templateContent)) required.push('DxTextAreaModule');
                if (/<dx-tabs/g.test(templateContent)) required.push('DxTabsModule');
                if (/<dx-popup/g.test(templateContent)) required.push('DxPopupModule');
                if (/<dx-form/g.test(templateContent)) required.push('DxFormModule');
                if (/<dx-validator/g.test(templateContent)) required.push('DxValidatorModule');
                if (/<dx-gantt/g.test(templateContent)) required.push('DxGanttModule');
                if (/<dx-tree-list/g.test(templateContent)) required.push('DxTreeListModule');
                if (/<dx-pivot-grid/g.test(templateContent)) required.push('DxPivotGridModule');
            }
        }

        // Find custom tip-* components
        const tipComponentMatches = templateContent.match(/<tip-[\w-]+/g) || [];
        const customComponents = [...new Set(tipComponentMatches.map(match => 
            match.replace('<', '').replace(/tip-/, '')
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join('') + 'Component'
        ))];

        required.push(...customComponents);

        return { required: [...new Set(required)], content: templateContent };
    }

    parseComponentFile(filePath) {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Extract existing imports
        const importMatches = content.match(/import\s*\{([^}]+)\}\s*from\s*['"`]([^'"`]+)['"`]/g) || [];
        const existingImports = new Map();
        
        importMatches.forEach(importStatement => {
            const match = importStatement.match(/import\s*\{([^}]+)\}\s*from\s*['"`]([^'"`]+)['"`]/);
            if (match) {
                const imports = match[1].split(',').map(imp => imp.trim());
                const from = match[2];
                existingImports.set(from, imports);
            }
        });

        // Extract current imports array
        const importsArrayMatch = content.match(/imports\s*:\s*\[([\s\S]*?)\]/);
        let currentImports = [];
        if (importsArrayMatch) {
            currentImports = importsArrayMatch[1]
                .split(',')
                .map(imp => imp.trim())
                .filter(imp => imp && !imp.startsWith('//'))
                .map(imp => imp.replace(/\s*\/\/.*$/, '').trim());
        }

        return { content, existingImports, currentImports };
    }

    updateComponentFile(filePath, requiredImports) {
        this.backupFile(filePath);
        
        const { content, existingImports, currentImports } = this.parseComponentFile(filePath);
        let updatedContent = content;
        let hasChanges = false;

        // Group required imports by module
        const importGroups = new Map();
        
        requiredImports.forEach(importName => {
            if (this.importMappings[importName]) {
                const { from } = this.importMappings[importName];
                if (!importGroups.has(from)) {
                    importGroups.set(from, []);
                }
                importGroups.get(from).push(importName);
            }
        });

        // Add missing import statements
        importGroups.forEach((imports, fromModule) => {
            const existingForModule = existingImports.get(fromModule) || [];
            const missingImports = imports.filter(imp => !existingForModule.includes(imp));
            
            if (missingImports.length > 0) {
                const existingImportLine = updatedContent.match(
                    new RegExp(`import\\s*\\{[^}]*\\}\\s*from\\s*['"\`]${fromModule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"\`]`)
                );
                
                if (existingImportLine) {
                    // Update existing import
                    const newImports = [...existingForModule, ...missingImports].join(', ');
                    updatedContent = updatedContent.replace(
                        existingImportLine[0],
                        `import { ${newImports} } from '${fromModule}';`
                    );
                } else {
                    // Add new import statement
                    const importStatement = `import { ${missingImports.join(', ')} } from '${fromModule}';\n`;
                    const lastImportMatch = updatedContent.match(/^import\s+.*?;$/gm);
                    if (lastImportMatch) {
                        const lastImport = lastImportMatch[lastImportMatch.length - 1];
                        updatedContent = updatedContent.replace(lastImport, lastImport + '\n' + importStatement);
                    } else {
                        // Add at the beginning
                        updatedContent = importStatement + updatedContent;
                    }
                }
                hasChanges = true;
            }
        });

        // Update imports array
        const missingFromImports = requiredImports.filter(imp => 
            this.importMappings[imp] && !currentImports.includes(imp)
        );
        
        if (missingFromImports.length > 0) {
            const importsArrayMatch = updatedContent.match(/(imports\s*:\s*\[)([\s\S]*?)(\])/);
            if (importsArrayMatch) {
                let importsContent = importsArrayMatch[2];
                const newImportsArray = [...currentImports, ...missingFromImports]
                    .filter(imp => imp.trim())
                    .map(imp => imp.trim());
                
                const formattedImports = newImportsArray.length > 3 
                    ? '\n    ' + newImportsArray.join(',\n    ') + '\n  '
                    : newImportsArray.join(', ');
                
                updatedContent = updatedContent.replace(
                    importsArrayMatch[0],
                    `imports: [${formattedImports}]`
                );
                hasChanges = true;
            } else {
                // Add imports array to @Component decorator
                const componentMatch = updatedContent.match(/(@Component\s*\(\s*\{[\s\S]*?)\}/);
                if (componentMatch) {
                    const formattedImports = missingFromImports.length > 3 
                        ? '\n    ' + missingFromImports.join(',\n    ') + '\n  '
                        : missingFromImports.join(', ');
                    
                    updatedContent = updatedContent.replace(
                        componentMatch[1] + '}',
                        componentMatch[1] + `,\n  imports: [${formattedImports}]\n}`
                    );
                    hasChanges = true;
                }
            }
        }

        if (hasChanges) {
            fs.writeFileSync(filePath, updatedContent);
            this.fixedFiles.push(filePath);
            
            // Update stats
            requiredImports.forEach(imp => {
                if (imp === 'FormsModule') this.stats.formsModule++;
                if (imp === 'CommonModule') this.stats.commonModule++;
                if (imp === 'RouterOutlet') this.stats.routerOutlet++;
                if (imp.includes('Dx')) this.stats.devExtreme++;
                if (imp.includes('Component')) this.stats.customComponents++;
            });
        }

        return hasChanges;
    }

    async processComponent(componentFile) {
        try {
            this.log(`Processing: ${path.relative(process.cwd(), componentFile)}`);
            this.stats.totalFilesProcessed++;

            const templatePath = this.findTemplateFile(componentFile);
            if (!templatePath) {
                this.log(`No template found for ${componentFile}`, 'error');
                return false;
            }

            const { required } = this.analyzeTemplate(templatePath);
            if (required.length === 0) {
                this.log(`No imports needed for ${path.basename(componentFile)}`);
                return false;
            }

            this.log(`Required imports: ${required.join(', ')}`);
            const updated = this.updateComponentFile(componentFile, required);
            
            if (updated) {
                this.log(`✅ Fixed ${path.basename(componentFile)}`, 'success');
            }
            
            return updated;

        } catch (error) {
            this.log(`Error processing ${componentFile}: ${error.message}`, 'error');
            this.errors.push({ file: componentFile, error: error.message });
            return false;
        }
    }

    printSummary() {
        this.log('\n📊 SUMMARY REPORT', 'success');
        this.log('='.repeat(50));
        this.log(`Total Files Processed: ${this.stats.totalFilesProcessed}`);
        this.log(`Files Fixed: ${this.fixedFiles.length}`);
        this.log(`Errors: ${this.errors.length}`);
        this.log('\n🔧 FIXES APPLIED:');
        this.log(`FormsModule fixes: ${this.stats.formsModule}`);
        this.log(`CommonModule fixes: ${this.stats.commonModule}`);
        this.log(`RouterOutlet fixes: ${this.stats.routerOutlet}`);
        this.log(`DevExtreme fixes: ${this.stats.devExtreme}`);
        this.log(`Custom Component fixes: ${this.stats.customComponents}`);
        
        if (this.fixedFiles.length > 0) {
            this.log('\n📁 FIXED FILES:');
            this.fixedFiles.forEach(file => {
                this.log(`  ✅ ${path.relative(process.cwd(), file)}`);
            });
        }

        if (this.errors.length > 0) {
            this.log('\n❌ ERRORS:', 'error');
            this.errors.forEach(error => {
                this.log(`  ${path.relative(process.cwd(), error.file)}: ${error.error}`, 'error');
            });
        }

        this.log(`\n💾 Backup created at: ${this.backupDir}`);
        this.log('\n🎯 Next Steps:');
        this.log('1. Run: npm run build (or ng build)');
        this.log('2. Check for remaining NG8002 errors');
        this.log('3. Run tests to ensure nothing broke');
        this.log('4. If issues occur, restore from backup');
    }

    async run() {
        console.log('\n🚀 NG8002 Error Fix Automation Script');
        console.log('=====================================\n');

        try {
            // Create backup
            await this.createBackup();

            // Find standalone components
            const components = this.findStandaloneComponents();
            
            if (components.length === 0) {
                this.log('No standalone components found!', 'error');
                return;
            }

            // Process each component
            this.log(`\n🔧 Processing ${components.length} components...\n`);
            
            for (const component of components) {
                await this.processComponent(component);
            }

            // Print summary
            this.printSummary();

        } catch (error) {
            this.log(`Fatal error: ${error.message}`, 'error');
            process.exit(1);
        }
    }
}

// Run the script
if (require.main === module) {
    const fixer = new NG8002Fixer();
    fixer.run().catch(console.error);
}

module.exports = NG8002Fixer;