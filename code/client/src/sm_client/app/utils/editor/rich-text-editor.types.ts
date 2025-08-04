import { Properties } from 'devextreme/ui/html_editor';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';

/**
 * Standard rich text editor usage patterns
 * 
 * These patterns define common configurations for different editor use cases throughout the application,
 * ensuring consistent behavior and appearance.
 */
export enum EditorUsagePattern {
  /** Read-only display with minimal features */
  READ_ONLY = 'read_only',
  
  /** Basic editing with essential formatting */
  BASIC_EDITING = 'basic_editing',
  
  /** Full editing with all features */
  FULL_EDITING = 'full_editing',
  
  /** Specialized configuration for comments */
  COMMENTS = 'comments',
  
  /** Custom configuration with specific requirements */
  CUSTOM = 'custom'
}

/**
 * Configuration options for rich text editors
 */
export interface RichTextEditorOptions {
  /** Height of the editor in pixels (default: based on usage pattern) */
  height?: number;
  
  /** Width of the editor (default: 100%) */
  width?: string | number;
  
  /** Whether the editor is read-only (default: based on usage pattern) */
  readOnly?: boolean;
  
  /** Custom onContentReady handler (will be combined with optimization handlers) */
  onContentReady?: (e: any) => void;
  
  /** Usage pattern to determine default configuration (default: BASIC_EDITING) */
  usagePattern?: EditorUsagePattern;
  
  /** Configure toolbar (default: based on usage pattern) */
  toolbar?: Properties['toolbar'];
  
  /** Time in ms to debounce content changes (default: 300) */
  debounceTime?: number;
  
  /** Callback function to handle debounced content changes */
  onContentChanged?: (content: string) => void;
  
  /** Enable lazy loading of editor features */
  enableLazyLoading?: boolean;
  
  /** Enable performance monitoring for the editor */
  enablePerformanceMonitoring?: boolean;
  
  /** Allow pasting of HTML content */
  allowHtmlPaste?: boolean;
  
  /** Initial content for the editor */
  initialContent?: string;
  
  /** Custom placeholder text */
  placeholder?: string;
  
  /** Additional CSS class names */
  customClass?: string;
  
  /** Whether the editor should be visible (default: true) */
  visible?: boolean;
  
  /** 
   * Skip sanitization during typing for better performance.
   * 
   * WARNING: Using this option can potentially expose the application to XSS vulnerabilities.
   * When enabled, raw HTML is passed to the content change callback without sanitization.
   * Components using this option MUST ensure content is properly sanitized before storage
   * or display elsewhere in the application.
   */
  skipSanitizationDuringTyping?: boolean;
}

/**
 * Global configuration for all rich text editors
 */
export interface RichTextEditorConfig {
  /** Default debounce time for all editors */
  defaultDebounceTime?: number;
  
  /** Default height for editors */
  defaultHeight?: number;
  
  /** Default width for editors */
  defaultWidth?: string | number;
  
  /** Default maximum character count */
  defaultMaxCharCount?: number;
  
  /** API endpoint for templates */
  templateApiEndpoint?: string;
  
  /** Default toolbar configuration by pattern */
  toolbarConfig?: {
    [key in EditorUsagePattern]?: Properties['toolbar']
  };
  
  /** Security policy for content sanitization */
  securityPolicy?: {
    allowedTags?: string[];
    allowedAttributes?: string[];
    allowedStyles?: string[];
  };
  
  /** Performance monitoring options */
  performance?: {
    enablePerformanceMonitoring?: boolean;
    collectMetrics?: boolean;
    reportThreshold?: number;
  };
}

/**
 * Editor initialization status
 * 
 * Used to track the current state of editor initialization, particularly
 * in relation to data availability.
 */
export enum EditorInitializationStatus {
  /** Editor is waiting for data before initialization */
  WAITING_FOR_DATA = 'waiting_for_data',
  
  /** Editor is being initialized with basic features */
  INITIALIZING = 'initializing',
  
  /** Editor has loaded basic features and is ready for use */
  READY = 'ready',
  
  /** Editor initialization failed */
  FAILED = 'failed'
}

/**
 * Editor initialization options with data loading context
 * 
 * This interface provides a structured way to initialize editors safely in relation
 * to data loading. It helps prevent "changed after checked" errors and other issues
 * that can occur when editors are initialized before their data is available.
 * 
 * USAGE EXAMPLE:
 * ```typescript
 * // In component class:
 * @ViewChild('editor') editor: DxHtmlEditorComponent;
 * private isRecordLoaded = false;
 * private commentText: string = '';
 * 
 * ngAfterViewInit() {
 *   // First initialization attempt - will be deferred if data isn't loaded
 *   this.richTextEditorService.initializeWhenDataReady({
 *     editor: this.editor,
 *     options: {
 *       usagePattern: EditorUsagePattern.COMMENTS,
 *       onContentChanged: (content) => this.commentText = content,
 *       skipSanitizationDuringTyping: true
 *     },
 *     isDataLoaded: this.isRecordLoaded
 *   });
 * }
 * 
 * // When data loading completes:
 * onDataLoaded() {
 *   this.isRecordLoaded = true;
 *   
 *   // Try initialization again now that data is available
 *   if (this.editor) {
 *     this.richTextEditorService.initializeWhenDataReady({
 *       editor: this.editor,
 *       options: {
 *         usagePattern: EditorUsagePattern.COMMENTS,
 *         onContentChanged: (content) => this.commentText = content,
 *         initialContent: this.record.comment,
 *         skipSanitizationDuringTyping: true
 *       },
 *       isDataLoaded: true,
 *       onInitialized: (editor) => console.log('Editor initialized successfully')
 *     });
 *   }
 * }
 * ```
 */
export interface EditorInitializationContext {
  /** The editor component to initialize */
  editor: DxHtmlEditorComponent;
  
  /** Configuration options for the editor */
  options: RichTextEditorOptions;
  
  /** Whether the required data is loaded and ready */
  isDataLoaded: boolean;
  
  /** Custom data context needed for initialization */
  dataContext?: Record<string, any>;
  
  /** Callback to execute after successful initialization */
  onInitialized?: (editor: DxHtmlEditorComponent) => void;
  
  /** Callback to execute if initialization fails */
  onError?: (error: any) => void;
}

/**
 * Interface for editor-related events
 */
export interface EditorEvent {
  /** The type of event that occurred */
  type: 'contentChanged' | 'selectionChanged' | 'focusIn' | 'focusOut' | 'initialized' | 'error';
  
  /** The editor component that triggered the event */
  source: any;
  
  /** Additional event data */
  data?: any;
  
  /** Timestamp when the event occurred */
  timestamp: number;
}