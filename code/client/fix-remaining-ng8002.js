#!/usr/bin/env node

/**
 * Fix Remaining NG8002 Errors
 * 
 * Enhanced script to handle the remaining DevExtreme modules and other edge cases
 */

const fs = require('fs');
const path = require('path');
const AdvancedNG8002Fixer = require('./fix-ng8002-advanced.js');

class RemainingNG8002Fixer extends AdvancedNG8002Fixer {
    constructor() {
        super();
        this.backupDir = './backup-remaining-ng8002-' + new Date().toISOString().replace(/[:.]/g, '-');
        
        // Add missing DevExtreme modules to our mapping
        Object.assign(this.standardImports, {
            // DevExtreme modules that were missing
            DxRadioGroupModule: { from: 'devextreme-angular/ui/radio-group', type: 'module' },
            DxChartModule: { from: 'devextreme-angular/ui/chart', type: 'module' },
            DxHtmlEditorModule: { from: 'devextreme-angular/ui/html-editor', type: 'module' },
            DxProgressBarModule: { from: 'devextreme-angular/ui/progress-bar', type: 'module' },
            DxListModule: { from: 'devextreme-angular/ui/list', type: 'module' },
            DxTagBoxModule: { from: 'devextreme-angular/ui/tag-box', type: 'module' },
            DxColorBoxModule: { from: 'devextreme-angular/ui/color-box', type: 'module' },
            DxSliderModule: { from: 'devextreme-angular/ui/slider', type: 'module' },
            DxRangeSelectorModule: { from: 'devextreme-angular/ui/range-selector', type: 'module' },
            DxSparklineModule: { from: 'devextreme-angular/ui/sparkline', type: 'module' },
            DxBulletModule: { from: 'devextreme-angular/ui/bullet', type: 'module' },
            DxFileUploaderModule: { from: 'devextreme-angular/ui/file-uploader', type: 'module' },
            DxCalendarModule: { from: 'devextreme-angular/ui/calendar', type: 'module' },
            DxSchedulerModule: { from: 'devextreme-angular/ui/scheduler', type: 'module' },
            DxMenuModule: { from: 'devextreme-angular/ui/menu', type: 'module' },
            DxContextMenuModule: { from: 'devextreme-angular/ui/context-menu', type: 'module' },
            DxTreeViewModule: { from: 'devextreme-angular/ui/tree-view', type: 'module' },
            DxAccordionModule: { from: 'devextreme-angular/ui/accordion', type: 'module' },
            DxTabPanelModule: { from: 'devextreme-angular/ui/tab-panel', type: 'module' },
            DxMultiViewModule: { from: 'devextreme-angular/ui/multi-view', type: 'module' },
            DxDrawerModule: { from: 'devextreme-angular/ui/drawer', type: 'module' }
        });

        // Enhanced template patterns for the missing modules
        this.templatePatterns.push(
            {
                name: 'DxRadioGroupModule',
                patterns: [/<dx-radio-group/g]
            },
            {
                name: 'DxChartModule',
                patterns: [/<dx-chart/g, /<dxi-series/g, /<dxo-legend/g]
            },
            {
                name: 'DxHtmlEditorModule', 
                patterns: [/<dx-html-editor/g]
            },
            {
                name: 'DxProgressBarModule',
                patterns: [/<dx-progress-bar/g]
            },
            {
                name: 'DxListModule',
                patterns: [/<dx-list/g]
            },
            {
                name: 'DxTagBoxModule',
                patterns: [/<dx-tag-box/g]
            },
            {
                name: 'DxColorBoxModule',
                patterns: [/<dx-color-box/g]
            },
            {
                name: 'DxSliderModule',
                patterns: [/<dx-slider/g, /<dx-range-slider/g]
            },
            {
                name: 'DxCalendarModule',
                patterns: [/<dx-calendar/g]
            },
            {
                name: 'DxSchedulerModule',
                patterns: [/<dx-scheduler/g]
            },
            {
                name: 'DxMenuModule',
                patterns: [/<dx-menu/g]
            },
            {
                name: 'DxContextMenuModule',
                patterns: [/<dx-context-menu/g]
            },
            {
                name: 'DxTreeViewModule',
                patterns: [/<dx-tree-view/g]
            },
            {
                name: 'DxAccordionModule',
                patterns: [/<dx-accordion/g]
            },
            {
                name: 'DxTabPanelModule',
                patterns: [/<dx-tab-panel/g]
            },
            {
                name: 'DxDrawerModule',
                patterns: [/<dx-drawer/g]
            },
            {
                name: 'DxFileUploaderModule',
                patterns: [/<dx-file-uploader/g]
            }
        );
    }

    findStandaloneComponents() {
        // Only focus on components that still have issues
        this.log('Finding components with remaining NG8002 issues...');
        
        const allComponents = super.findStandaloneComponents();
        const problematicComponents = [];
        
        for (const component of allComponents) {
            const templatePath = this.findTemplateFile(component);
            if (!templatePath) continue;
            
            const { required } = this.analyzeTemplate(templatePath);
            
            // Check if this component still needs fixes
            const content = fs.readFileSync(component, 'utf8');
            const missingImports = required.filter(imp => !content.includes(imp));
            
            if (missingImports.length > 0) {
                problematicComponents.push(component);
            }
        }
        
        this.log(`Found ${problematicComponents.length} components still needing fixes`);
        return problematicComponents;
    }
}

const fixer = new RemainingNG8002Fixer();
fixer.run().catch(console.error);