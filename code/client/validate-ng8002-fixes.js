#!/usr/bin/env node

/**
 * NG8002 Validation Script
 * 
 * Quick validation to check if there are likely remaining NG8002 issues
 * without doing a full build
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

class NG8002Validator {
    constructor() {
        this.potentialIssues = [];
        this.checkedFiles = 0;
    }

    log(message, type = 'info') {
        const icons = { info: 'ℹ️', error: '❌', success: '✅', warning: '⚠️' };
        console.log(`${icons[type] || 'ℹ️'} ${message}`);
    }

    findStandaloneComponents() {
        const componentFiles = glob.sync('src/**/*.component.ts', { 
            absolute: true,
            ignore: ['**/node_modules/**', '**/dist/**', '**/backup*/**']
        });
        
        return componentFiles.filter(file => {
            try {
                const content = fs.readFileSync(file, 'utf8');
                return /standalone\s*:\s*true/g.test(content);
            } catch (error) {
                return false;
            }
        });
    }

    findTemplateFile(componentFile) {
        const content = fs.readFileSync(componentFile, 'utf8');
        
        const templateUrlMatch = content.match(/templateUrl\s*:\s*['"`](.+?)['"`]/);
        if (templateUrlMatch) {
            const templatePath = templateUrlMatch[1];
            const componentDir = path.dirname(componentFile);
            const fullPath = path.resolve(componentDir, templatePath);
            if (fs.existsSync(fullPath)) {
                return fullPath;
            }
        }

        const inlineTemplateMatch = content.match(/template\s*:\s*['"`]([\s\S]*?)['"`]/);
        if (inlineTemplateMatch) {
            return { inline: inlineTemplateMatch[1] };
        }

        const backticksTemplateMatch = content.match(/template\s*:\s*`([\s\S]*?)`/);
        if (backticksTemplateMatch) {
            return { inline: backticksTemplateMatch[1] };
        }

        return null;
    }

    checkComponent(componentFile) {
        this.checkedFiles++;
        
        const content = fs.readFileSync(componentFile, 'utf8');
        const templatePath = this.findTemplateFile(componentFile);
        
        if (!templatePath) {
            return;
        }

        let templateContent = '';
        try {
            if (typeof templatePath === 'string') {
                templateContent = fs.readFileSync(templatePath, 'utf8');
            } else if (templatePath.inline) {
                templateContent = templatePath.inline;
            }
        } catch (error) {
            return;
        }

        const issues = [];

        // Check for FormsModule needs
        if (/\[\(ngModel\)\]|\bngModel\s*=|\(ngModelChange\)/.test(templateContent)) {
            if (!/FormsModule/.test(content)) {
                issues.push('FormsModule');
            }
        }

        // Check for CommonModule needs  
        if (/\*ngFor|\*ngIf|\[ngClass\]|\[ngStyle\]/.test(templateContent)) {
            if (!/CommonModule/.test(content)) {
                issues.push('CommonModule');
            }
        }

        // Check for RouterOutlet
        if (/<router-outlet/.test(templateContent)) {
            if (!/RouterOutlet/.test(content)) {
                issues.push('RouterOutlet');
            }
        }

        // Check for Router directives
        if (/\[routerLink\]|\brouterLink\s*=/.test(templateContent)) {
            if (!/RouterLink/.test(content)) {
                issues.push('RouterLink');
            }
        }

        // Check DevExtreme components
        const dxComponents = templateContent.match(/<dx-[\w-]+/g) || [];
        dxComponents.forEach(dxComp => {
            const compName = dxComp.replace('<dx-', '').replace(/-/g, '');
            const moduleName = `Dx${compName.charAt(0).toUpperCase()}${compName.slice(1)}Module`;
            if (!content.includes(moduleName)) {
                issues.push(moduleName);
            }
        });

        if (issues.length > 0) {
            this.potentialIssues.push({
                file: path.relative(process.cwd(), componentFile),
                issues: issues
            });
        }
    }

    async run() {
        console.log('\n🔍 NG8002 VALIDATION CHECK');
        console.log('===========================');
        console.log('Quickly scanning for potential remaining NG8002 issues...\n');

        const components = this.findStandaloneComponents();
        this.log(`Checking ${components.length} standalone components...`);

        for (const component of components) {
            this.checkComponent(component);
        }

        console.log('\n📊 VALIDATION RESULTS');
        console.log('======================');
        console.log(`Files checked: ${this.checkedFiles}`);
        console.log(`Potential issues found: ${this.potentialIssues.length}`);

        if (this.potentialIssues.length === 0) {
            this.log('🎉 No obvious NG8002 issues detected!', 'success');
            this.log('You can now run: npm run build', 'success');
        } else {
            this.log(`⚠️  Found ${this.potentialIssues.length} components with potential issues:`, 'warning');
            
            // Show first 10 issues
            const showCount = Math.min(10, this.potentialIssues.length);
            for (let i = 0; i < showCount; i++) {
                const issue = this.potentialIssues[i];
                console.log(`   ${i + 1}. ${issue.file}`);
                console.log(`      Missing: ${issue.issues.join(', ')}`);
            }

            if (this.potentialIssues.length > 10) {
                console.log(`   ... and ${this.potentialIssues.length - 10} more`);
            }

            console.log('\n💡 RECOMMENDATIONS:');
            console.log('1. Run the full fix script: node fix-ng8002-advanced.js');
            console.log('2. Or manually add the missing imports to the listed files');
            console.log('3. Then run: npm run build');
        }
    }
}

const validator = new NG8002Validator();
validator.run().catch(console.error);