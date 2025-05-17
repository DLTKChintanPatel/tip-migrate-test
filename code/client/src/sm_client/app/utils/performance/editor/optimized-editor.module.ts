import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';

import { OptimizedEditorService } from './optimized-editor.service';
import { EditorTemplateService } from './editor-template.service';

@NgModule({
    imports: [
        CommonModule,
        HttpClientModule,
        DxHtmlEditorModule
    ],
    providers: [
        OptimizedEditorService,
        EditorTemplateService
    ]
})
export class OptimizedEditorModule {
    /**
     * Use this method in AppModule for app-wide injection of services
     */
    static forRoot(): ModuleWithProviders<OptimizedEditorModule> {
        return {
            ngModule: OptimizedEditorModule,
            providers: [
                OptimizedEditorService,
                EditorTemplateService
            ]
        };
    }
    
    /**
     * Use this method in feature modules that need editor services
     * 
     * Note: This method intentionally returns an empty providers array
     * because all editor services are provided in the root module.
     * This method exists for consistency with Angular patterns and
     * possible future extensibility.
     */
    static forFeature(): ModuleWithProviders<OptimizedEditorModule> {
        return {
            ngModule: OptimizedEditorModule,
            providers: [] // Intentionally empty - services already provided in root
        };
    }
}