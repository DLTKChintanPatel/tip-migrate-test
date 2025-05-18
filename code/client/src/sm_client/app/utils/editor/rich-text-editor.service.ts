import { Injectable, OnDestroy, Inject, Optional, NgZone } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { 
  EditorInitializationStatus, 
  EditorUsagePattern, 
  RichTextEditorOptions,
  RichTextEditorConfig,
  EditorEvent,
  EditorInitializationContext
} from './rich-text-editor.types';
import { RICH_TEXT_EDITOR_CONFIG } from './rich-text-editor.tokens';
import { EditorTemplateService } from './editor-template.service';
import { LoggingService } from '../performance/logging/logging.service';
import { LogCategory } from '../performance/logging/logging.types';

/**
 * Service for standardized rich text editor functionality
 * 
 * This service provides a centralized way to configure and manage 
 * rich text editors throughout the application with consistent behavior.
 */
@Injectable({
  providedIn: 'root'
})
export class RichTextEditorService implements OnDestroy {
  /** Subject that emits when the service is being destroyed */
  private readonly destroy$ = new Subject<void>();
  
  /** Observable stream of editor events */
  private readonly editorEvents$ = new Subject<EditorEvent>();
  
  /** Map to track editor initialization status */
  private editorRegistry = new Map<DxHtmlEditorComponent, EditorInitializationStatus>();
  
  /** Map to store debounced input timers */
  private debouncedInputTimers = new Map<any, number | null>();
  
  /** Set to track registered timers */
  private registeredTimers = new Set<number>();
  
  /** Map to track event listeners for proper cleanup */
  private editorEventListeners = new Map<any, Array<{
    element: any,
    eventType: string,
    handler: EventListener,
    options?: boolean | AddEventListenerOptions
  }>>();
  
  /** Default configuration */
  private defaultConfig: RichTextEditorConfig = {
    defaultDebounceTime: 300,
    defaultHeight: 200,
    defaultWidth: '100%',
    defaultMaxCharCount: 10000,
    templateApiEndpoint: '/api/editor-templates',
    toolbarConfig: {
      [EditorUsagePattern.READ_ONLY]: {
        items: []
      },
      [EditorUsagePattern.BASIC_EDITING]: {
        items: [
          'bold', 'italic', 'underline', 'separator',
          'alignLeft', 'alignCenter', 'alignRight', 'separator',
          'orderedList', 'bulletList'
        ]
      },
      [EditorUsagePattern.COMMENTS]: {
        items: [
          'bold', 'italic', 'underline'
        ]
      },
      [EditorUsagePattern.FULL_EDITING]: {
        items: [
          'undo', 'redo', 'separator',
          'bold', 'italic', 'underline', 'strike', 'separator',
          'alignLeft', 'alignCenter', 'alignRight', 'separator',
          'orderedList', 'bulletList', 'separator',
          'color', 'background', 'separator',
          'link', 'image'
        ]
      },
      [EditorUsagePattern.CUSTOM]: {
        items: []
      }
    },
    securityPolicy: {
      allowedTags: [
        'p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 
        'br', 'strong', 'em', 'u', 'strike', 'span', 'a', 'img'
      ],
      allowedAttributes: ['href', 'src', 'alt', 'width', 'height', 'style'],
      allowedStyles: ['text-align', 'color', 'background-color', 'font-weight', 'font-style']
    }
  };
  
  constructor(
    private domSanitizer: DomSanitizer,
    private editorTemplateService: EditorTemplateService,
    private loggingService: LoggingService,
    private ngZone: NgZone,
    @Optional() @Inject(RICH_TEXT_EDITOR_CONFIG) private config: RichTextEditorConfig
  ) {
    // Merge provided config with default config
    this.config = { ...this.defaultConfig, ...this.config };
    
    this.loggingService.debug(
      'RichTextEditorService initialized', 
      { config: this.config }, 
      LogCategory.EDITOR
    );
  }
  
  /**
   * Get editor events as an observable
   * @returns Observable of editor events
   */
  getEditorEvents(): Observable<EditorEvent> {
    return this.editorEvents$.pipe(takeUntil(this.destroy$));
  }
  
  /**
   * Configure an editor instance with standardized settings based on usage pattern
   * 
   * @param editor The editor component to configure
   * @param options Configuration options for the editor
   * @returns True if the configuration was successful, false otherwise
   */
  configureEditor(editor: DxHtmlEditorComponent, options: RichTextEditorOptions = {}): boolean {
    try {
      if (!editor) {
        this.loggingService.error('Cannot configure null or undefined editor instance', {}, LogCategory.EDITOR);
        return false;
      }

      // Set initialization status as initializing
      this.editorRegistry.set(editor, EditorInitializationStatus.INITIALIZING);
      
      // Create optimized configuration based on usage pattern
      const editorConfig = this.createEditorConfig(options);
      
      this.loggingService.debug('Configuring editor', { 
        usagePattern: options.usagePattern,
        editorConfig 
      }, LogCategory.EDITOR);
      
      // Apply the configuration through DevExtreme API if available
      // This is safer than direct property assignment after component initialization
      if (editor.instance) {
        // Use DevExtreme's option method for existing instances
        for (const [key, value] of Object.entries(editorConfig)) {
          editor.instance.option(key, value);
        }
      } else {
        // For properties before initialization
        for (const [key, value] of Object.entries(editorConfig)) {
          editor[key] = value;
        }
      }
      
      // Register onContentReady to set up editor optimizations
      const originalOnContentReady = editor.onContentReady;
      
      // Create a function to handle the content ready event
      const self = this;
      const contentReadyHandler = function(e: any) {
        // Call original handler if provided
        try {
          if (originalOnContentReady) {
            // Try to handle different types safely
            if (typeof originalOnContentReady === 'function') {
              (originalOnContentReady as any)(e);
            } else {
              // For EventEmitter or other objects
              const emitter = originalOnContentReady as any;
              if (emitter && typeof emitter.emit === 'function') {
                emitter.emit(e);
              }
            }
          }
        } catch (err) {
          self.loggingService.error('Error calling original content ready handler', err, LogCategory.EDITOR);
          
          // Emit error event to notify components about the initialization failure
          self.editorEvents$.next({
            type: 'error',
            source: editor,
            data: {
              phase: 'initialization',
              error: err
            },
            timestamp: Date.now()
          });
        }
        
        // Call custom handler if provided in options
        if (options.onContentReady) {
          options.onContentReady(e);
        }
        
        // Emit editor event
        self.editorEvents$.next({
          type: 'initialized',
          source: editor,
          timestamp: Date.now()
        });
        
        // Set up debounced input with optimal performance settings
        if (e.component) {
          const quillInstance = e.component.getQuillInstance();
          if (quillInstance) {
            // Use the explicit debounce time if specified, otherwise use the optimal
            const debounceTime = options.debounceTime !== undefined 
              ? options.debounceTime 
              : (options as any)._optimalDebounceTime;
            
            // Determine if sanitization should be skipped during typing for better performance
            const skipSanitization = options.skipSanitizationDuringTyping === true;
            
            // Don't set up debounce for read-only editors or when debounce time is 0
            if (debounceTime !== undefined && debounceTime > 0 && !options.readOnly) {
              self.setupDebouncedInput(
                quillInstance, 
                debounceTime,
                options.onContentChanged,
                skipSanitization
              );
            } else if (options.onContentChanged) {
              // For read-only editors, just register the callback without debouncing
              // This allows the initial content to be processed once
              self.notifyContentChanged(quillInstance, options.onContentChanged, false);
            }
          }
        }
        
        // Update editor status to ready
        self.editorRegistry.set(editor, EditorInitializationStatus.READY);
      };
      
      // Assign the handler to the editor - using type assertion to handle special types
      (editor as any).onContentReady = contentReadyHandler;
      
      return true;
    } catch (error) {
      this.loggingService.error('Error configuring editor', error, LogCategory.EDITOR);
      return false;
    }
  }
  
  /**
   * Get a sanitized version of the HTML content
   * This helps prevent XSS vulnerabilities
   * 
   * @param htmlContent The HTML content to sanitize
   * @returns Sanitized HTML content
   */
  sanitizeContent(htmlContent: string): string {
    if (!htmlContent) {
      return '';
    }
    
    try {
      // Use Angular's DomSanitizer to sanitize the content
      return this.domSanitizer.sanitize(SecurityContext.HTML, htmlContent) || '';
    } catch (error) {
      this.loggingService.error('Error sanitizing content', error, LogCategory.EDITOR);
      // Return an empty string if sanitization fails
      return '';
    }
  }
  
  /**
   * Get template data for editor content
   * 
   * This is a convenience method that delegates to the EditorTemplateService.
   * For more advanced template operations, use EditorTemplateService directly.
   * 
   * @param templateId The ID of the template to load
   * @param skipCache Optional flag to bypass cache and fetch from API
   * @returns Observable that emits the template data
   */
  getTemplateData(templateId: string, skipCache: boolean = false): Observable<any> {
    return this.editorTemplateService.getTemplateData(templateId, skipCache);
  }
  
  /**
   * Safely initialize an editor when data is ready
   * 
   * This method manages the initialization of an editor within the context of the component's 
   * data loading lifecycle. This prevents race conditions where the editor might try to 
   * initialize before the necessary data is available, which can cause Angular ExpressionChangedAfterItHasBeenCheckedError
   * errors or incorrect editor initialization.
   * 
   * WHEN TO USE:
   * - When editors need to be initialized with data from an API or other asynchronous source
   * - When experiencing "ExpressionChangedAfterItHasBeenCheckedError" during editor initialization
   * - When editor content depends on data that may not be loaded when the editor is created
   * - In complex forms where data loading and view initialization may not be synchronized
   * 
   * HOW IT WORKS:
   * 1. If data is loaded, initializes the editor immediately
   * 2. If data is not loaded, sets the editor status to WAITING_FOR_DATA
   * 3. When data becomes available, call this method again to complete initialization
   * 
   * IMPLEMENTATION EXAMPLE:
   * ```typescript
   * // First attempt in ngAfterViewInit (may be deferred if data not ready)
   * this.richTextEditorService.initializeWhenDataReady({
   *   editor: this.commentEditor,
   *   options: {
   *     usagePattern: EditorUsagePattern.COMMENTS,
   *     onContentChanged: (content) => this.model.comment = content
   *   },
   *   isDataLoaded: this.isDataLoaded
   * });
   * 
   * // When data loads (in subscription callback)
   * this.dataService.getRecord().subscribe(record => {
   *   this.record = record;
   *   this.isDataLoaded = true;
   *   
   *   // Complete initialization with loaded data
   *   this.richTextEditorService.initializeWhenDataReady({
   *     editor: this.commentEditor,
   *     options: {
   *       usagePattern: EditorUsagePattern.COMMENTS,
   *       initialContent: record.comment,
   *       onContentChanged: (content) => this.model.comment = content
   *     },
   *     isDataLoaded: true
   *   });
   * });
   * ```
   * 
   * @param context The initialization context containing the editor and data state
   * @returns A boolean indicating whether initialization was successful or will be delayed
   */
  initializeWhenDataReady(context: EditorInitializationContext): boolean {
    try {
      const { editor, options, isDataLoaded } = context;
      
      if (!editor) {
        this.loggingService.error('Cannot initialize a null or undefined editor', {}, LogCategory.EDITOR);
        return false;
      }
      
      // If data isn't loaded yet, set the editor status to waiting
      if (!isDataLoaded) {
        this.editorRegistry.set(editor, EditorInitializationStatus.WAITING_FOR_DATA);
        this.loggingService.debug('Editor initialization waiting for data', 
          { editorType: options.usagePattern },
          LogCategory.EDITOR
        );
        return true;
      }
      
      // Data is loaded, proceed with editor configuration
      const success = this.configureEditor(editor, options);
      
      // Call initialization callback if provided and successful
      if (success && context.onInitialized) {
        context.onInitialized(editor);
      } else if (!success && context.onError) {
        context.onError(new Error('Editor initialization failed'));
      }
      
      return success;
    } catch (error) {
      this.loggingService.error('Error during editor initialization', error, LogCategory.EDITOR);
      
      // Call error callback if provided
      if (context.onError) {
        context.onError(error);
      }
      
      // Mark editor as failed
      if (context.editor) {
        this.editorRegistry.set(context.editor, EditorInitializationStatus.FAILED);
      }
      
      return false;
    }
  }
  
  /**
   * Creates an editor configuration based on usage pattern and options
   * 
   * @param options Configuration options
   * @returns The editor configuration object
   */
  private createEditorConfig(options: RichTextEditorOptions): any {
    const usagePattern = options.usagePattern || EditorUsagePattern.BASIC_EDITING;
    
    // Determine the optimal debounce time for this pattern if not explicitly set
    const optimalDebounceTime = this.getOptimizedDebounceTime(usagePattern);
    
    // Store the optimal debounce time for later use during content ready
    if (options.debounceTime === undefined) {
      (options as any)._optimalDebounceTime = optimalDebounceTime;
    }
    
    // Start with default configuration
    const config: any = {
      toolbar: this.getToolbarConfig(usagePattern),
      readOnly: usagePattern === EditorUsagePattern.READ_ONLY,
      width: options.width || this.config.defaultWidth || '100%',
      height: options.height || this.getDefaultHeightForPattern(usagePattern),
      visible: options.visible !== undefined ? options.visible : true
    };
    
    // Allow options to override pattern defaults
    if (options.toolbar !== undefined) {
      config.toolbar = options.toolbar;
    }
    
    if (options.readOnly !== undefined) {
      config.readOnly = options.readOnly;
    }
    
    if (options.height !== undefined) {
      config.height = options.height;
    }
    
    if (options.width !== undefined) {
      config.width = options.width;
    }
    
    // Handle custom properties not directly supported by DevExtreme
    if (options.placeholder) {
      config.placeholder = options.placeholder;
    }
    
    return config;
  }
  
  /**
   * Get the default toolbar configuration for a usage pattern
   * 
   * @param usagePattern The usage pattern
   * @returns Toolbar configuration
   */
  private getToolbarConfig(usagePattern: EditorUsagePattern): any {
    return this.config.toolbarConfig?.[usagePattern] || {
      items: []
    };
  }
  
  /**
   * Get the default height for a usage pattern
   * 
   * @param usagePattern The usage pattern
   * @returns Default height in pixels
   */
  private getDefaultHeightForPattern(usagePattern: EditorUsagePattern): number {
    switch (usagePattern) {
      case EditorUsagePattern.READ_ONLY:
        return 150;
      case EditorUsagePattern.BASIC_EDITING:
        return 200;
      case EditorUsagePattern.COMMENTS:
        return 150;
      case EditorUsagePattern.FULL_EDITING:
        return 300;
      case EditorUsagePattern.CUSTOM:
        return 200;
      default:
        return this.config.defaultHeight || 200;
    }
  }
  
  /**
   * Get optimized debounce time based on editor usage pattern
   * Different editor types need different debounce times for optimal performance
   * 
   * @param usagePattern The usage pattern
   * @returns Optimized debounce time in milliseconds
   */
  private getOptimizedDebounceTime(usagePattern: EditorUsagePattern): number {
    switch (usagePattern) {
      case EditorUsagePattern.READ_ONLY:
        // No debounce needed for read-only editors
        return 0;
      case EditorUsagePattern.COMMENTS:
        // Shorter debounce for comments (better responsiveness for short text)
        return 150;
      case EditorUsagePattern.BASIC_EDITING:
        // Medium debounce for basic editing
        return 200;
      case EditorUsagePattern.FULL_EDITING:
        // Longer debounce for full editing with formatting
        return 300;
      case EditorUsagePattern.CUSTOM:
        // Default time for custom patterns
        return this.config.defaultDebounceTime || 300;
      default:
        return this.config.defaultDebounceTime || 300;
    }
  }
  
  /**
   * Refreshes the content of an editor without reinitializing it completely
   * Used when the editor is already initialized but data changes need to be reflected
   * 
   * @param editor The HTML editor component to refresh
   * @param content The new content to set
   * @param options Optional configuration for the refresh operation
   * @returns True if the refresh operation was successful, false otherwise
   */
  /**
   * Refreshes the content of an editor without reinitializing it completely
   * Used when the editor is already initialized but data changes need to be reflected
   * 
   * @param editor The HTML editor component to refresh
   * @param content The new content to set
   * @param options Optional configuration for the refresh operation
   * @param componentDestroyed Optional flag to check if the parent component has been destroyed
   * @returns True if the refresh operation was successful, false otherwise
   */
  refreshContent(editor: DxHtmlEditorComponent, content: string, options?: {
    triggerChange?: boolean; // Whether to trigger change handlers (default: false)
    markDirty?: boolean;     // Whether to mark the form control as dirty (default: false)
    componentDestroyed?: boolean; // Whether the parent component has been destroyed
  }): boolean {
    try {
      // Check if the component has been destroyed
      if (options?.componentDestroyed) {
        this.loggingService.warn('Not refreshing content for editor with destroyed component', {}, LogCategory.EDITOR);
        return false;
      }
      
      if (!editor) {
        this.loggingService.error('Cannot refresh content for null or undefined editor instance', {}, LogCategory.EDITOR);
        return false;
      }
      
      // Skip if editor hasn't been properly initialized
      if (!editor.instance) {
        this.loggingService.warn('Editor instance not available for content refresh', {}, LogCategory.EDITOR);
        return false;
      }
      
      // Set the content in DevExtreme API
      this.ngZone.run(() => {
        try {
          // Check again if editor instance is still valid (could be destroyed during zone entry)
          if (!editor || !editor.instance) {
            this.loggingService.warn('Editor no longer available during content refresh', {}, LogCategory.EDITOR);
            return false;
          }
          
          // Editor will handle HTML sanitization internally
          editor.instance.option('value', content || '');
          
          // Trigger change handlers if requested
          if (options?.triggerChange && editor.onValueChanged) {
            const event = { 
              component: editor.instance, 
              value: content || '',
              previousValue: editor.instance.option('value') 
            };
            
            // Handle different types of event handlers
            if (typeof editor.onValueChanged === 'function') {
              (editor.onValueChanged as any)(event);
            } else if (typeof editor.onValueChanged === 'object' && 
                       editor.onValueChanged && 
                       typeof (editor.onValueChanged as any).emit === 'function') {
              (editor.onValueChanged as any).emit(event);
            }
          }
          
          // Log the operation at debug level
          this.loggingService.debug('Editor content refreshed', { 
            hasContent: !!content,
            contentLength: content?.length || 0,
            options
          }, LogCategory.EDITOR);
        } catch (error) {
          this.loggingService.error('Error setting editor content', error, LogCategory.EDITOR);
          return false;
        }
      });
      
      return true;
    } catch (error) {
      this.loggingService.error('Error refreshing editor content', error, LogCategory.EDITOR);
      return false;
    }
  }
  
  /**
   * Sets up debounced input handling for the editor to improve performance
   * 
   * This method creates a debounced event handler for the editor's text-change events.
   * Instead of processing every keystroke immediately, it waits until the user has stopped
   * typing for the specified debounce time before processing the changes. This significantly
   * improves performance for rapidly changing text inputs.
   * 
   * @param quillInstance The Quill editor instance to attach the handler to
   * @param debounceTime The time in milliseconds to debounce input events
   * @param contentChangedCallback Optional callback that receives the updated content
   * @param skipSanitization Whether to skip sanitization during typing for better performance
   */
  private setupDebouncedInput(
    quillInstance: any, 
    debounceTime: number, 
    contentChangedCallback?: (content: string) => void,
    skipSanitization: boolean = false
  ): void {
    try {
      // Run outside NgZone to avoid triggering change detection
      this.ngZone.runOutsideAngular(() => {
        // Create a debounced handler for text-change events
        const textChangeHandler = this.createTextChangeHandler(
          quillInstance,
          debounceTime,
          contentChangedCallback,
          skipSanitization
        );
        
        // Register with Quill's official API
        quillInstance.on('text-change', textChangeHandler);
        
        // Track this event listener for cleanup
        this.trackEventListener(quillInstance, 'text-change', textChangeHandler);
      });
    } catch (error) {
      this.loggingService.error('Failed to setup debounced input for editor', error, LogCategory.EDITOR);
    }
  }
  
  /**
   * Creates a handler for text-change events with debouncing
   * 
   * @param quillInstance The Quill editor instance
   * @param debounceTime The time in milliseconds to debounce input events
   * @param contentChangedCallback Optional callback for content changes
   * @param skipSanitization Whether to skip sanitization during typing for better performance
   * @returns A function that handles text-change events with debouncing
   */
  private createTextChangeHandler(
    quillInstance: any,
    debounceTime: number,
    contentChangedCallback?: (content: string) => void,
    skipSanitization: boolean = false
  ): (delta: any, oldDelta: any, source: string) => void {
    return (delta: any, oldDelta: any, source: string) => {
      // Skip non-user initiated changes
      if (source !== 'user') return;
      
      // Create event data now (before content might change further)
      const eventData = {
        delta,
        oldDelta,
        source,
        content: quillInstance.root.innerHTML
      };
      
      // Emit the event (without running change detection)
      this.editorEvents$.next({
        type: 'contentChanged',
        source: quillInstance,
        data: eventData,
        timestamp: Date.now()
      });
      
      // Clear any existing timer
      this.clearExistingTimer(quillInstance);
      
      // Set a new timer
      const newTimer = this.createDebouncedTimer(
        quillInstance,
        debounceTime,
        contentChangedCallback,
        skipSanitization
      );
      
      // Store the timer ID
      this.debouncedInputTimers.set(quillInstance, newTimer);
      this.registeredTimers.add(newTimer);
    };
  }
  
  /**
   * Clears any existing timer for a specific Quill instance
   * 
   * @param quillInstance The Quill editor instance
   */
  private clearExistingTimer(quillInstance: any): void {
    const existingTimer = this.debouncedInputTimers.get(quillInstance);
    if (existingTimer !== null && existingTimer !== undefined) {
      clearTimeout(existingTimer);
      this.registeredTimers.delete(existingTimer);
    }
  }
  
  /**
   * Creates a debounced timer for content changes
   * 
   * @param quillInstance The Quill editor instance
   * @param debounceTime The time in milliseconds to debounce input events
   * @param contentChangedCallback Optional callback for content changes
   * @param skipSanitization Whether to skip sanitization during typing
   * @returns The timer ID
   */
  private createDebouncedTimer(
    quillInstance: any,
    debounceTime: number,
    contentChangedCallback?: (content: string) => void,
    skipSanitization: boolean = false
  ): number {
    const timerId = window.setTimeout(() => {
      // Get the current content and call the callback if provided
      if (contentChangedCallback && quillInstance) {
        this.notifyContentChanged(quillInstance, contentChangedCallback, skipSanitization);
      }
      
      // Clear timer references
      this.debouncedInputTimers.set(quillInstance, null);
      this.registeredTimers.delete(timerId);
    }, debounceTime);
    
    return timerId;
  }
  
  /**
   * Notifies the callback with the current content
   * 
   * @param quillInstance The Quill editor instance
   * @param contentChangedCallback The callback to notify
   * @param skipSanitization Whether to skip sanitization (for better performance during typing)
   */
  private notifyContentChanged(
    quillInstance: any,
    contentChangedCallback: (content: string) => void,
    skipSanitization: boolean = false
  ): void {
    // Run inside NgZone so that change detection works properly
    this.ngZone.run(() => {
      try {
        // Get the raw content
        const rawContent = quillInstance.root.innerHTML;
        
        // Skip sanitization if requested (for better typing performance)
        const content = skipSanitization ? rawContent : this.sanitizeContent(rawContent);
        
        // Call the callback with the content (sanitized or raw)
        contentChangedCallback(content);
      } catch (error) {
        this.loggingService.error('Error calling content changed callback', error, LogCategory.EDITOR);
      }
    });
  }
  
  /**
   * Tracks an event listener for later cleanup
   * 
   * @param element The element the event is attached to
   * @param eventType The type of event
   * @param handler The event handler
   */
  private trackEventListener(
    element: any,
    eventType: string,
    handler: any
  ): void {
    const listeners = this.editorEventListeners.get(element) || [];
    listeners.push({
      element,
      eventType,
      handler: handler as unknown as EventListener
    });
    this.editorEventListeners.set(element, listeners);
  }
  
  /**
   * Removes all event listeners registered for a specific element
   * 
   * @param element The element to clean up
   */
  private removeEditorEventListeners(element: any): void {
    // Remove any registered event listeners
    const listeners = this.editorEventListeners.get(element);
    if (listeners) {
      listeners.forEach(listener => {
        try {
          // Handle specific Quill event listeners
          if (listener.eventType === 'text-change' && element?.off) {
            element.off(listener.eventType, listener.handler);
          }
          // Handle standard DOM event listeners
          else if (listener.element?.removeEventListener) {
            listener.element.removeEventListener(
              listener.eventType,
              listener.handler,
              listener.options
            );
          }
        } catch (error) {
          this.loggingService.error('Error removing event listener', error, LogCategory.EDITOR);
        }
      });
      this.editorEventListeners.delete(element);
    }
  }
  
  /**
   * Clean up resources when service is destroyed
   */
  ngOnDestroy(): void {
    try {
      // Signal completion to observers
      this.destroy$.next();
      this.destroy$.complete();
      
      // Clear all timeouts
      this.registeredTimers.forEach(timerId => {
        clearTimeout(timerId);
      });
      this.registeredTimers.clear();
      
      // Clear the debouncedInputTimers
      this.debouncedInputTimers.forEach((timer) => {
        if (timer !== null) {
          clearTimeout(timer);
        }
      });
      this.debouncedInputTimers.clear();
      
      // Clean up event listeners
      this.editorEventListeners.forEach((listeners, element) => {
        this.removeEditorEventListeners(element);
      });
      
      // Clear the editor registry
      this.editorRegistry.clear();
      
      this.loggingService.debug('RichTextEditorService destroyed', {}, LogCategory.EDITOR);
    } catch (error) {
      this.loggingService.error('Error during service cleanup', error, LogCategory.EDITOR);
    }
  }
}