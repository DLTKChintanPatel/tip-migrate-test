import { NgModule, ModuleWithProviders, APP_INITIALIZER } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Import services
import { PerformanceMonitorService } from './performance-monitor.service';
import { ChangeDetectionService } from './change-detection.service';
import { DataOptimizationService } from './data-optimization.service';
import { PerformanceConfigService } from './environment';

// Import editor services to break circular dependency
import { EditorTemplateService } from '../editor/editor-template.service';
import { RichTextEditorService } from '../editor/rich-text-editor.service';

// Import validation module
import { ValidationModule } from './validation';

// Import directives
import { KeystrokeMeasureDirective } from './keystroke-measure.directive';
import { DebouncedInputDirective } from './debounced-input.directive';

// Import components
import { PerformanceBaselineComponent } from './baseline/performance-baseline.component';

// Factory function to initialize the config service
export function initializePerformanceConfig(configService: PerformanceConfigService) {
  return (): Promise<any> => {
    // Return the actual promise from loadConfig so Angular waits for it
    return new Promise<void>((resolve, reject) => {
      try {
        // Call loadConfig and wait for it to complete with proper error handling
        configService.loadConfig().subscribe(
          () => resolve(),
          (error) => {
            console.warn('Failed to load performance configuration, using defaults:', error);
            resolve(); // Resolve anyway to not block the app loading
          }
        );
      } catch (err) {
        console.warn('Error initializing performance configuration:', err);
        resolve(); // Resolve anyway to not block the app loading
      }
    });
  };
}

/**
 * Module containing performance optimization utilities and directives
 * Import this module to access performance optimization tools
 * 
 * For feature modules: Import PerformanceModule directly 
 * For root AppModule: Import PerformanceModule.forRoot()
 */
@NgModule({
  declarations: [
    KeystrokeMeasureDirective,
    DebouncedInputDirective,
    PerformanceBaselineComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  exports: [
    KeystrokeMeasureDirective,
    DebouncedInputDirective,
    PerformanceBaselineComponent
  ],
  // No services in the main module configuration - only provided in forRoot()
})
export class PerformanceModule {
  // Static flag to prevent importing forRoot() multiple times
  private static isRootModuleImported = false;
  
  /**
   * Use this method when importing PerformanceModule in the root AppModule
   * Ensures services are created as singletons with protection against duplicate imports
   * @returns Module with providers for root injection
   */
  static forRoot(): ModuleWithProviders<PerformanceModule> {
    // Throw error if forRoot is called more than once
    if (PerformanceModule.isRootModuleImported) {
      throw new Error(
        'PerformanceModule.forRoot() was called more than once. The module should only be imported ' +
        'once in the AppModule using forRoot(). In other modules, use forFeature() instead.'
      );
    }
    
    // Mark as imported to prevent multiple imports
    PerformanceModule.isRootModuleImported = true;
    
    return {
      ngModule: PerformanceModule,
      providers: [
        PerformanceMonitorService,
        ChangeDetectionService,
        DataOptimizationService,
        PerformanceConfigService,
        // Include editor services to break circular dependency
        { provide: EditorTemplateService, useClass: EditorTemplateService },
        { provide: RichTextEditorService, useClass: RichTextEditorService },
        {
          provide: APP_INITIALIZER,
          useFactory: initializePerformanceConfig,
          deps: [PerformanceConfigService],
          multi: true
        }
      ]
    };
  }
  
  /**
   * Use this method when importing PerformanceModule in a feature module
   * This ensures we don't create duplicate service instances
   * @returns Module with no providers
   */
  static forFeature(): ModuleWithProviders<PerformanceModule> {
    return {
      ngModule: PerformanceModule,
      providers: [] // No providers to ensure singleton pattern
      // Services from forRoot() will be available through root injector
    };
  }
}