#!/usr/bin/env node

/**
 * Advanced NG8002 Error Fix Automation Script
 * 
 * Enhanced version with:
 * - Better component discovery
 * - More comprehensive pattern matching
 * - Smart import resolution
 * - Custom TIP component mapping
 * - Safe operation with rollback capability
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

class AdvancedNG8002Fixer {
    constructor() {
        this.backupDir = './backup-ng8002-' + new Date().toISOString().replace(/[:.]/g, '-');
        this.fixedFiles = [];
        this.errors = [];
        this.stats = {
            formsModule: 0,
            commonModule: 0,
            routerComponents: 0,
            devExtreme: 0,
            customComponents: 0,
            totalFilesProcessed: 0,
            totalImportsAdded: 0
        };

        // Known TIP component mappings (discovered from your codebase)
        this.tipComponentMappings = {
            'tip-code-maintenance-query': 'GenericCodeMaintenanceComponent',
            'tip-code-maintenance-query-button-row': 'GenericCodeMaintenanceQueryComponent',
            'tip-login-id-find-form': 'LoginIdFindFormComponent',
            'tip-reassignee-find-form': 'ReassigneeFindFormComponent',
            'tip-gantt': 'TipGanttComponent',
            'tip-attachment-bar': 'TipAttachmentBarComponent',
            'tip-nav-bar': 'TipNavBarComponent',
            'tip-pivot-grid': 'TipPivotGridComponent',
            'tip-tree-list': 'TipTreeListComponent',
            'tip-node-view': 'TipNodeViewComponent',
            'tip-condition-format': 'TipConditionFormatComponent',
            'tip-qa-ui-check-box': 'TipQaUiCheckBoxComponent',
            'tip-qa-ui-drop-down': 'TipQaUiDropDownComponent',
            'tip-qa-ui-label': 'TipQaUiLabelComponent',
            'tip-admin-ui-drawer': 'TipAdminUiDrawerComponent',
            'tip-list-common-config': 'TipListCommonConfigComponent',
            'tip-ui-sortable': 'TipUiSortableComponent',
            'tip-validation-type-info': 'TipValidationTypeInfoComponent'
        };

        // Standard Angular and library imports
        this.standardImports = {
            // Angular Core & Common
            FormsModule: { from: '@angular/forms', type: 'module' },
            ReactiveFormsModule: { from: '@angular/forms', type: 'module' },
            CommonModule: { from: '@angular/common', type: 'module' },
            
            // Router
            RouterOutlet: { from: '@angular/router', type: 'component' },
            RouterLink: { from: '@angular/router', type: 'directive' },
            RouterLinkActive: { from: '@angular/router', type: 'directive' },
            
            // DevExtreme modules (comprehensive list)
            DxDataGridModule: { from: 'devextreme-angular/ui/data-grid', type: 'module' },
            DxButtonModule: { from: 'devextreme-angular/ui/button', type: 'module' },
            DxTextBoxModule: { from: 'devextreme-angular/ui/text-box', type: 'module' },
            DxSelectBoxModule: { from: 'devextreme-angular/ui/select-box', type: 'module' },
            DxCheckBoxModule: { from: 'devextreme-angular/ui/check-box', type: 'module' },
            DxDateBoxModule: { from: 'devextreme-angular/ui/date-box', type: 'module' },
            DxNumberBoxModule: { from: 'devextreme-angular/ui/number-box', type: 'module' },
            DxTextAreaModule: { from: 'devextreme-angular/ui/text-area', type: 'module' },
            DxTabsModule: { from: 'devextreme-angular/ui/tabs', type: 'module' },
            DxPopupModule: { from: 'devextreme-angular/ui/popup', type: 'module' },
            DxFormModule: { from: 'devextreme-angular/ui/form', type: 'module' },
            DxValidatorModule: { from: 'devextreme-angular/ui/validator', type: 'module' },
            DxGanttModule: { from: 'devextreme-angular/ui/gantt', type: 'module' },
            DxTreeListModule: { from: 'devextreme-angular/ui/tree-list', type: 'module' },
            DxPivotGridModule: { from: 'devextreme-angular/ui/pivot-grid', type: 'module' },
            DxScrollViewModule: { from: 'devextreme-angular/ui/scroll-view', type: 'module' },
            DxLoadPanelModule: { from: 'devextreme-angular/ui/load-panel', type: 'module' },
            DxTooltipModule: { from: 'devextreme-angular/ui/tooltip', type: 'module' }
        };

        // Comprehensive template analysis patterns
        this.templatePatterns = [
            // Forms Module patterns
            {
                name: 'FormsModule',
                patterns: [
                    /\[\(ngModel\)\]/g,
                    /\bngModel\s*=/g,
                    /\(ngModelChange\)/g,
                    /<form[\s\S]*?>/g
                ]
            },
            
            // Common Module patterns  
            {
                name: 'CommonModule',
                patterns: [
                    /\*ngFor/g,
                    /\*ngIf/g,
                    /\[ngClass\]/g,
                    /\[ngStyle\]/g,
                    /\bngClass\s*=/g,
                    /\bngStyle\s*=/g,
                    /\|[\s]*\w+/g  // pipes
                ]
            },
            
            // Router patterns
            {
                name: 'RouterOutlet',
                patterns: [/<router-outlet/g]
            },
            {
                name: 'RouterLink',
                patterns: [
                    /\[routerLink\]/g,
                    /\brouterLink\s*=/g
                ]
            },
            {
                name: 'RouterLinkActive',
                patterns: [
                    /\[routerLinkActive\]/g,
                    /\brouterLinkActive\s*=/g
                ]
            },
            
            // DevExtreme patterns
            {
                name: 'DxDataGridModule',
                patterns: [/<dx-data-grid/g, /<dxi-column/g]
            },
            {
                name: 'DxButtonModule', 
                patterns: [/<dx-button/g]
            },
            {
                name: 'DxTextBoxModule',
                patterns: [/<dx-text-box/g]
            },
            {
                name: 'DxSelectBoxModule',
                patterns: [/<dx-select-box/g]
            },
            {
                name: 'DxCheckBoxModule',
                patterns: [/<dx-check-box/g]
            },
            {
                name: 'DxDateBoxModule',
                patterns: [/<dx-date-box/g]
            },
            {
                name: 'DxNumberBoxModule', 
                patterns: [/<dx-number-box/g]
            },
            {
                name: 'DxTextAreaModule',
                patterns: [/<dx-text-area/g]
            },
            {
                name: 'DxTabsModule',
                patterns: [/<dx-tabs/g, /<dxi-item/g]
            },
            {
                name: 'DxPopupModule',
                patterns: [/<dx-popup/g]
            },
            {
                name: 'DxFormModule',
                patterns: [/<dx-form/g]
            },
            {
                name: 'DxGanttModule',
                patterns: [/<dx-gantt/g]
            },
            {
                name: 'DxTreeListModule',
                patterns: [/<dx-tree-list/g]
            },
            {
                name: 'DxPivotGridModule',
                patterns: [/<dx-pivot-grid/g]
            }
        ];
    }

    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const icons = { info: 'ℹ️', error: '❌', success: '✅', warning: '⚠️' };
        console.log(`${icons[type] || 'ℹ️'} [${timestamp}] ${message}`);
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
            return true;
        } catch (error) {
            this.log(`Failed to backup ${filePath}: ${error.message}`, 'error');
            return false;
        }
    }

    findStandaloneComponents() {
        this.log('Scanning for standalone components...');
        const componentFiles = glob.sync('src/**/*.component.ts', { 
            absolute: true,
            ignore: ['**/node_modules/**', '**/dist/**', '**/backup*/**']
        });
        
        const standaloneComponents = [];

        for (const file of componentFiles) {
            try {
                const content = fs.readFileSync(file, 'utf8');
                // Look for standalone: true in @Component decorator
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
        
        // Look for templateUrl
        const templateUrlMatch = content.match(/templateUrl\s*:\s*['"`](.+?)['"`]/);
        if (templateUrlMatch) {
            const templatePath = templateUrlMatch[1];
            const componentDir = path.dirname(componentFile);
            const fullTemplatePath = path.resolve(componentDir, templatePath);
            
            if (fs.existsSync(fullTemplatePath)) {
                return fullTemplatePath;
            } else {
                this.log(`Template file not found: ${fullTemplatePath}`, 'warning');
            }
        }

        // Look for inline template
        const inlineTemplateMatch = content.match(/template\s*:\s*['"`]([\s\S]*?)['"`]/);
        if (inlineTemplateMatch) {
            return { inline: inlineTemplateMatch[1] };
        }

        // Look for template with backticks (multi-line)
        const backticksTemplateMatch = content.match(/template\s*:\s*`([\s\S]*?)`/);
        if (backticksTemplateMatch) {
            return { inline: backticksTemplateMatch[1] };
        }

        return null;
    }

    analyzeTemplate(templatePath) {
        let templateContent = '';
        
        try {
            if (typeof templatePath === 'string') {
                templateContent = fs.readFileSync(templatePath, 'utf8');
            } else if (templatePath && templatePath.inline) {
                templateContent = templatePath.inline;
            }
        } catch (error) {
            this.log(`Error reading template: ${error.message}`, 'error');
            return { required: [], customComponents: [] };
        }

        const required = new Set();
        const customComponents = new Set();

        // Analyze against all patterns
        for (const patternGroup of this.templatePatterns) {
            const isRequired = patternGroup.patterns.some(pattern => pattern.test(templateContent));
            if (isRequired) {
                required.add(patternGroup.name);
            }
        }

        // Find custom tip-* components
        const tipComponentMatches = templateContent.match(/<tip-[\w-]+/g) || [];
        tipComponentMatches.forEach(match => {
            const tagName = match.replace('<', '').toLowerCase();
            if (this.tipComponentMappings[tagName]) {
                customComponents.add(this.tipComponentMappings[tagName]);
            } else {
                // Generate component name from tag
                const componentName = tagName.replace(/tip-/, '')
                    .split('-')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join('') + 'Component';
                customComponents.add(componentName);
            }
        });

        return { 
            required: Array.from(required), 
            customComponents: Array.from(customComponents),
            content: templateContent 
        };
    }

    parseExistingImports(content) {
        const importLines = content.match(/^import\s+.*?;$/gm) || [];
        const existingImports = new Map();
        
        importLines.forEach(line => {
            const match = line.match(/import\s*\{([^}]+)\}\s*from\s*['"`]([^'"`]+)['"`]/);
            if (match) {
                const imports = match[1].split(',').map(imp => imp.trim());
                const from = match[2];
                existingImports.set(from, imports);
            }
        });

        return existingImports;
    }

    parseImportsArray(content) {
        const importsMatch = content.match(/imports\s*:\s*\[([\s\S]*?)\]/);
        if (!importsMatch) return [];

        return importsMatch[1]
            .split(',')
            .map(imp => imp.trim())
            .filter(imp => imp && !imp.startsWith('//'))
            .map(imp => imp.replace(/\s*\/\/.*$/, '').trim());
    }

    generateUpdatedContent(content, requiredImports, customComponents) {
        let updatedContent = content;
        let hasChanges = false;

        const existingImports = this.parseExistingImports(content);
        const currentImports = this.parseImportsArray(content);

        // Group imports by module
        const importGroups = new Map();
        
        requiredImports.forEach(importName => {
            if (this.standardImports[importName]) {
                const { from } = this.standardImports[importName];
                if (!importGroups.has(from)) {
                    importGroups.set(from, new Set());
                }
                importGroups.get(from).add(importName);
            }
        });

        // Process standard imports
        importGroups.forEach((imports, fromModule) => {
            const existingForModule = existingImports.get(fromModule) || [];
            const missingImports = Array.from(imports).filter(imp => !existingForModule.includes(imp));
            
            if (missingImports.length > 0) {
                const existingImportRegex = new RegExp(
                    `import\\s*\\{([^}]*)\\}\\s*from\\s*['"\`]${fromModule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"\`];?`
                );
                const existingImportMatch = updatedContent.match(existingImportRegex);
                
                if (existingImportMatch) {
                    // Merge with existing import
                    const allImports = [...existingForModule, ...missingImports];
                    const newImportLine = `import { ${allImports.join(', ')} } from '${fromModule}';`;
                    updatedContent = updatedContent.replace(existingImportMatch[0], newImportLine);
                } else {
                    // Add new import statement
                    const newImportLine = `import { ${missingImports.join(', ')} } from '${fromModule}';\n`;
                    
                    // Find the best place to insert
                    const lastImportMatch = Array.from(updatedContent.matchAll(/^import\s+.*?;$/gm));
                    if (lastImportMatch.length > 0) {
                        const lastImport = lastImportMatch[lastImportMatch.length - 1];
                        const insertPosition = lastImport.index + lastImport[0].length;
                        updatedContent = updatedContent.slice(0, insertPosition) + '\n' + newImportLine + updatedContent.slice(insertPosition + 1);
                    } else {
                        updatedContent = newImportLine + updatedContent;
                    }
                }
                hasChanges = true;
                this.stats.totalImportsAdded += missingImports.length;
            }
        });

        // Update imports array in component decorator
        const allNewImports = [...requiredImports, ...customComponents];
        const missingFromImportsArray = allNewImports.filter(imp => !currentImports.includes(imp));
        
        if (missingFromImportsArray.length > 0) {
            const importsArrayRegex = /(imports\s*:\s*\[)([\s\S]*?)(\])/;
            const importsMatch = updatedContent.match(importsArrayRegex);
            
            if (importsMatch) {
                const allImports = [...currentImports, ...missingFromImportsArray]
                    .filter(imp => imp.trim())
                    .map(imp => imp.trim());
                
                const formattedImports = allImports.length > 4 
                    ? '\n    ' + allImports.join(',\n    ') + '\n  '
                    : allImports.join(', ');
                
                updatedContent = updatedContent.replace(
                    importsMatch[0],
                    `imports: [${formattedImports}]`
                );
                hasChanges = true;
            } else {
                // Need to add imports array to @Component
                const componentMatch = updatedContent.match(/(@Component\s*\(\s*\{)([\s\S]*?)(\}\s*\))/);
                if (componentMatch) {
                    const componentContent = componentMatch[2];
                    const formattedImports = missingFromImportsArray.length > 4
                        ? '\n    ' + missingFromImportsArray.join(',\n    ') + '\n  '
                        : missingFromImportsArray.join(', ');
                    
                    const newComponentContent = componentContent.endsWith(',') 
                        ? componentContent + `\n  imports: [${formattedImports}]`
                        : componentContent + `,\n  imports: [${formattedImports}]`;
                    
                    updatedContent = updatedContent.replace(
                        componentMatch[0],
                        componentMatch[1] + newComponentContent + componentMatch[3]
                    );
                    hasChanges = true;
                }
            }
        }

        return { updatedContent, hasChanges };
    }

    async processComponent(componentFile) {
        try {
            const relativePath = path.relative(process.cwd(), componentFile);
            this.log(`Processing: ${relativePath}`);
            this.stats.totalFilesProcessed++;

            // Find and analyze template
            const templatePath = this.findTemplateFile(componentFile);
            if (!templatePath) {
                this.log(`⚠️  No template found for ${path.basename(componentFile)}`, 'warning');
                return false;
            }

            const { required, customComponents } = this.analyzeTemplate(templatePath);
            if (required.length === 0 && customComponents.length === 0) {
                this.log(`✨ No imports needed for ${path.basename(componentFile)}`);
                return false;
            }

            this.log(`📦 Required imports: ${[...required, ...customComponents].join(', ')}`);

            // Backup original file
            if (!this.backupFile(componentFile)) {
                this.log(`Failed to backup ${componentFile}, skipping`, 'error');
                return false;
            }

            // Read and update component
            const content = fs.readFileSync(componentFile, 'utf8');
            const { updatedContent, hasChanges } = this.generateUpdatedContent(content, required, customComponents);

            if (hasChanges) {
                fs.writeFileSync(componentFile, updatedContent);
                this.fixedFiles.push(componentFile);
                
                // Update statistics
                if (required.includes('FormsModule')) this.stats.formsModule++;
                if (required.includes('CommonModule')) this.stats.commonModule++;
                if (required.some(imp => imp.startsWith('Router'))) this.stats.routerComponents++;
                if (required.some(imp => imp.startsWith('Dx'))) this.stats.devExtreme++;
                if (customComponents.length > 0) this.stats.customComponents += customComponents.length;

                this.log(`✅ Fixed ${path.basename(componentFile)} successfully`, 'success');
                return true;
            } else {
                this.log(`📋 No changes needed for ${path.basename(componentFile)}`);
                return false;
            }

        } catch (error) {
            this.log(`❌ Error processing ${componentFile}: ${error.message}`, 'error');
            this.errors.push({ file: componentFile, error: error.message });
            return false;
        }
    }

    printDetailedReport() {
        console.log('\n' + '='.repeat(60));
        console.log('🎯 NG8002 FIX AUTOMATION - DETAILED REPORT');
        console.log('='.repeat(60));
        
        console.log(`\n📊 STATISTICS:`);
        console.log(`   Total Files Processed: ${this.stats.totalFilesProcessed}`);
        console.log(`   Files Successfully Fixed: ${this.fixedFiles.length}`);
        console.log(`   Errors Encountered: ${this.errors.length}`);
        console.log(`   Total Imports Added: ${this.stats.totalImportsAdded}`);
        
        console.log(`\n🔧 BREAKDOWN BY CATEGORY:`);
        console.log(`   FormsModule Fixes: ${this.stats.formsModule}`);
        console.log(`   CommonModule Fixes: ${this.stats.commonModule}`);
        console.log(`   Router Component Fixes: ${this.stats.routerComponents}`);
        console.log(`   DevExtreme Fixes: ${this.stats.devExtreme}`);
        console.log(`   Custom Component Fixes: ${this.stats.customComponents}`);
        
        if (this.fixedFiles.length > 0) {
            console.log(`\n📁 SUCCESSFULLY FIXED FILES:`);
            this.fixedFiles.forEach((file, index) => {
                console.log(`   ${String(index + 1).padStart(3)}. ${path.relative(process.cwd(), file)}`);
            });
        }

        if (this.errors.length > 0) {
            console.log(`\n❌ ERRORS ENCOUNTERED:`);
            this.errors.forEach((error, index) => {
                console.log(`   ${String(index + 1).padStart(3)}. ${path.relative(process.cwd(), error.file)}`);
                console.log(`        Error: ${error.error}`);
            });
        }

        console.log(`\n💾 BACKUP & SAFETY:`);
        console.log(`   Backup Directory: ${this.backupDir}`);
        console.log(`   Restoration: Copy files from backup if issues occur`);
        
        console.log(`\n🚀 NEXT STEPS:`);
        console.log(`   1. Run: npm run build`);
        console.log(`   2. Check console for remaining NG8002 errors`);
        console.log(`   3. Run: npm test`);
        console.log(`   4. If issues occur: restore from backup directory`);
        console.log(`   5. Commit changes if everything works correctly`);
        
        console.log('\n' + '='.repeat(60) + '\n');
    }

    async run() {
        const startTime = Date.now();
        
        console.log('\n🚀 ADVANCED NG8002 ERROR FIX AUTOMATION');
        console.log('==========================================');
        console.log('This script will systematically fix NG8002 errors in Angular standalone components');
        console.log('by analyzing templates and adding required imports automatically.\n');

        try {
            // Create backup directory
            await this.createBackup();

            // Find all standalone components
            const components = this.findStandaloneComponents();
            if (components.length === 0) {
                this.log('No standalone components found. Nothing to process.', 'warning');
                return;
            }

            // Process all components
            this.log(`\n🔄 Starting to process ${components.length} components...\n`);
            
            let processedCount = 0;
            for (const component of components) {
                await this.processComponent(component);
                processedCount++;
                
                if (processedCount % 10 === 0) {
                    this.log(`Progress: ${processedCount}/${components.length} components processed`);
                }
            }

            // Generate final report
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);
            this.log(`\n⏱️  Processing completed in ${duration} seconds`);
            this.printDetailedReport();

            // Success indicator
            if (this.errors.length === 0) {
                this.log('🎉 All components processed successfully!', 'success');
            } else {
                this.log(`⚠️  Completed with ${this.errors.length} errors. Check the report above.`, 'warning');
            }

        } catch (error) {
            this.log(`💥 Fatal error occurred: ${error.message}`, 'error');
            console.error(error.stack);
            process.exit(1);
        }
    }
}

// CLI execution
if (require.main === module) {
    const fixer = new AdvancedNG8002Fixer();
    fixer.run().catch(error => {
        console.error('❌ Script failed:', error);
        process.exit(1);
    });
}

module.exports = AdvancedNG8002Fixer;