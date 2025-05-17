import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';

import { OptimizedEditorService } from './optimized-editor.service';
import { EditorTemplateService } from './editor-template.service';

/**
 * Module for optimized HTML editor functionality
 * Import this module to access optimized editor services
 * 
 * For feature modules: Import OptimizedEditorModule.forFeature()
 * For root AppModule: Import OptimizedEditorModule.forRoot()
 */
@NgModule({
    imports: [
        CommonModule,
        HttpClientModule,
        DxHtmlEditorModule
    ],
    // No providers here - only provided through forRoot() to ensure singletons
    providers: []
})
export class OptimizedEditorModule {
    // Static flag to prevent importing forRoot() multiple times
    private static isRootModuleImported = false;
    
    /**
     * Use this method when importing OptimizedEditorModule in the root AppModule
     * Ensures services are created as singletons with protection against duplicate imports
     * @returns Module with providers for root injection
     */
    static forRoot(): ModuleWithProviders<OptimizedEditorModule> {
        // Throw error if forRoot is called more than once
        if (OptimizedEditorModule.isRootModuleImported) {
            throw new Error(
                'OptimizedEditorModule.forRoot() was called more than once. The module should only be imported ' +
                'once in the AppModule using forRoot(). In other modules, use forFeature() instead. ' +
                'Add OptimizedEditorModule.forRoot() only to AppModule imports array and use ' +
                'OptimizedEditorModule.forFeature() in all feature modules to ensure proper singleton service instances.'
            );
        }
        
        // Mark as imported to prevent multiple imports
        OptimizedEditorModule.isRootModuleImported = true;
        
        return {
            ngModule: OptimizedEditorModule,
            providers: [
                OptimizedEditorService,
                EditorTemplateService
            ]
        };
    }
    
    /**
     * Use this method when importing OptimizedEditorModule in a feature module
     * This ensures we don't create duplicate service instances
     * @returns Module with no providers to ensure singleton pattern
     */
    static forFeature(): ModuleWithProviders<OptimizedEditorModule> {
        return {
            ngModule: OptimizedEditorModule,
            providers: [] // No providers to ensure singleton pattern
        };
    }
}