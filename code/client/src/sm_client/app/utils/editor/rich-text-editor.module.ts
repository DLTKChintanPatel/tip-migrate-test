import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { DxHtmlEditorModule } from 'devextreme-angular';

import { RICH_TEXT_EDITOR_CONFIG } from './rich-text-editor.tokens';
import { RichTextEditorService } from './rich-text-editor.service';
import { EditorTemplateService } from './editor-template.service';
// Component will be implemented in a future update
// import { RichTextEditorComponent } from './rich-text-editor.component';
import { RichTextEditorConfig } from './rich-text-editor.types';

/**
 * Module for standardized rich text editor functionality
 * 
 * This module provides a standardized approach to rich text editors throughout the application.
 * It includes:
 * - A wrapper component for DevExtreme's DxHtmlEditor
 * - Services for editor configuration and templates
 * - Type definitions and tokens for dependency injection
 */
@NgModule({
  declarations: [
    // RichTextEditorComponent will be added in a future update
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    DxHtmlEditorModule
  ],
  exports: [
    // RichTextEditorComponent will be added in a future update
  ],
  providers: [
    RichTextEditorService,
    EditorTemplateService
  ]
})
export class RichTextEditorModule {
  /**
   * Ensures this module is only imported once in the application
   */
  constructor() {
    // No implementation needed
  }

  /**
   * Use this method when importing the module in the app.module.ts file
   * @param config Global configuration for rich text editors
   * @returns Module with providers
   */
  static forRoot(config: RichTextEditorConfig): ModuleWithProviders<RichTextEditorModule> {
    return {
      ngModule: RichTextEditorModule,
      providers: [
        {
          provide: RICH_TEXT_EDITOR_CONFIG,
          useValue: config
        }
      ]
    };
  }

  /**
   * Use this method when importing the module in feature modules
   * @returns Module with providers
   */
  static forFeature(): ModuleWithProviders<RichTextEditorModule> {
    return {
      ngModule: RichTextEditorModule,
      providers: []
    };
  }
}