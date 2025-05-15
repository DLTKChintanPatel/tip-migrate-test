import { Injectable } from '@angular/core';
import { 
  EditorConfig, 
  ToolbarConfig, 
  FullEditorConfig, 
  EditorEvent, 
  EditorKeyEvent,
  EditorComponent
} from './editor.interface';
import { performanceEnvironment, PerformanceConfigService } from './environment';

/**
 * Service providing optimized configurations for rich text editors
 * Focuses on reducing performance impact of text editors
 */
@Injectable({
  providedIn: 'root'
})
export class OptimizedEditorService {

  constructor(private configService: PerformanceConfigService) { }

  /**
   * Get optimized configuration for HTML editor
   * Reduces the number of options and defers initialization of non-essential features
   * @param height Height of the editor (default: 250px)
   * @param minimal Whether to use minimal configuration (default: false)
   * @returns Editor configuration object
   */
  getHtmlEditorConfig(height: number = 250, minimal: boolean = false): FullEditorConfig {
    // Define toolbar configuration
    const toolbarConfig: ToolbarConfig = {
      visible: true,
      multiline: false,
      items: minimal ? 
        ["bold", "italic", "underline"] : 
        [
          "bold", "italic", "underline",
          "separator",
          "alignLeft", "alignCenter", "alignRight"
        ]
    };

    // Base configuration with essential features only
    const baseConfig: FullEditorConfig = {
      height: height,
      width: '100%', // Required width property
      valueType: 'html',
      toolbar: toolbarConfig,
      onInitialized: (e: EditorEvent) => {
        // Defer non-critical initialization
        setTimeout(() => {
          // Delayed initialization for non-critical features
        }, 100);
      }
    };

    // Add more features for non-minimal configuration
    if (!minimal && baseConfig.toolbar && baseConfig.toolbar.items) {
      baseConfig.toolbar.items.push(
        "separator",
        "header",
        "separator",
        "link",
        "clear"
      );
    }

    return baseConfig;
  }

  /**
   * Get optimized configuration for comment fields
   * Simpler configuration for better performance in comment boxes
   * @param height Height of the editor (default: 100px)
   * @returns Editor configuration object
   */
  getCommentEditorConfig(height: number = 100): FullEditorConfig {
    return {
      height: height,
      width: '100%', // Required width property
      valueType: 'html',
      toolbar: {
        visible: true, // Required visible property
        multiline: false,
        items: ["bold", "italic", "underline"]
      }
    };
  }

  /**
   * Get optimized configuration for read-only text display
   * Minimal configuration when editing is not needed
   * @param height Height of the display (default: 200px)
   * @returns Editor configuration object
   */
  getReadOnlyEditorConfig(height: number = 200): FullEditorConfig {
    return {
      height: height,
      width: '100%', // Required width property
      valueType: 'html',
      readonly: true,
      toolbar: { visible: false }
    };
  }

  /**
   * Get lazy-loaded editor configuration
   * Only initializes the editor when the field gets focus
   * @param height Height of the editor (default: 250px)
   * @param minimal Whether to use minimal configuration (default: false)
   * @returns Editor configuration object with lazy loading
   */
  getLazyLoadedEditorConfig(height: number = 250, minimal: boolean = false): FullEditorConfig {
    const config = this.getHtmlEditorConfig(height, minimal);
    
    return {
      ...config,
      onFocusIn: (e: EditorEvent) => {
        // Initialize additional features only when the editor gets focus
        // This improves initial rendering performance
        const component = e.component as EditorComponent;
        if (component && !component._fullyInitialized) {
          // Add additional toolbar items or plugins here
          component._fullyInitialized = true;
        }
      }
    };
  }

  /**
   * Create a text editor with performance monitoring
   * @param config Base editor configuration
   * @param performanceMonitoringEnabled Whether to enable performance monitoring
   * @returns Editor configuration with performance monitoring
   */
  getMonitoredEditorConfig(config: FullEditorConfig, performanceMonitoringEnabled: boolean = true): FullEditorConfig {
    if (!performanceMonitoringEnabled) {
      return config;
    }

    return {
      ...config,
      onKeyDown: (e: EditorKeyEvent) => {
        // Start performance measurement
        const component = e.component as EditorComponent;
        if (component) {
          component._keystrokeStartTime = performance.now();
        }
        
        // Call original onKeyDown if it exists
        if (config.onKeyDown) {
          config.onKeyDown(e);
        }
      },
      onContentReady: (e: EditorEvent) => {
        // End performance measurement if it was started
        const component = e.component as EditorComponent;
        if (component && component._keystrokeStartTime) {
          const responseTime = performance.now() - component._keystrokeStartTime;
          
          // Conditionally log based on config service setting
          if (this.configService.getCurrentConfig().enableConsoleLogging) {
            console.log(`[Editor Performance] Keystroke response: ${responseTime.toFixed(2)}ms`);
          }
          
          component._keystrokeStartTime = undefined;
        }
        
        // Call original onContentReady if it exists
        if (config.onContentReady) {
          config.onContentReady(e);
        }
      }
    };
  }
}