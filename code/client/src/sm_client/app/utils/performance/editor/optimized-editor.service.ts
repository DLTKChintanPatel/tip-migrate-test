import { Injectable, OnDestroy } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
    EditorInitializationStatus, 
    EditorUsagePattern, 
    OptimizedEditorOptions 
} from './optimized-editor.types';

// Define environment for this file, since we can't import it directly
const environment = {
    production: false
};

// Basic logger that works in both production and development environments
const $log = {
    // Debug logs are shown in dev mode and as console.debug in production (which can be filtered)
    debug: (message: string, ...args: any[]) => {
        if (!environment.production) {
            console.log(`[DEBUG] ${message}`, ...args);
        } else {
            // In production, use console.debug which can be filtered in browser dev tools
            console.debug(`[DEBUG] ${message}`, ...args);
        }
    },
    // Errors are always logged, regardless of environment
    error: (message: string, ...args: any[]) => {
        console.error(`[ERROR] ${message}`, ...args);
        
        // In a real application, this could send errors to a monitoring service
        // TODO: Consider integrating with application's error tracking service
    },
    // Warning level added for better granularity
    warn: (message: string, ...args: any[]) => {
        console.warn(`[WARN] ${message}`, ...args);
    }
};

/**
 * Service for optimizing HTML editor performance
 * 
 * This service provides pattern-based configuration for DevExtreme HTML editors
 * to improve performance based on editor usage.
 */
@Injectable({
    providedIn: 'root'
})
export class OptimizedEditorService implements OnDestroy {
    /**
     * @deprecated since version 1.0.0
     * @removed in version 2.0.0
     * 
     * !!! MOCK IMPLEMENTATION - NOT FOR PRODUCTION USE !!!
     * 
     * ⚠️ WARNING: This method will throw an error if used in a production environment.
     * It exists SOLELY for demonstrating subscription handling patterns in EXAMPLE code.
     * 
     * Implementations should use EditorTemplateService instead, which properly
     * integrates with backend services. See MIGRATION.md for instructions.
     * 
     * @example
     * // DON'T use this method in production:
     * // optimizedEditorService.getTemplateData("123") // WILL THROW ERROR!
     * 
     * // DO use the proper service instead:
     * // editorTemplateService.getTemplateData("123")
     * 
     * @throws Error when used in production environment
     * @param templateId The ID of the template to load (not actually used)
     * @returns A mock Observable that returns dummy data in development only
     */
    getTemplateData(templateId: string): Observable<any> {
        // Throw an error in production to prevent accidental usage
        if (environment.production) {
            throw new Error(
                'CRITICAL ERROR: getTemplateData is a mock method and cannot be used in production.\n' +
                'Use EditorTemplateService.getTemplateData() instead.\n' +
                'See MIGRATION.md for migration instructions.'
            );
        }
        
        // Log a very visible warning even in development
        $log.warn(
            '⚠️⚠️⚠️ DEVELOPMENT WARNING ⚠️⚠️⚠️\n' +
            'getTemplateData is a mock method for EXAMPLES ONLY.\n' + 
            'In production, use EditorTemplateService.getTemplateData() instead.\n' +
            'This method will be removed in version 2.0.0'
        );
        
        // Return mock data with delay in development environment only
        return of({ 
            id: templateId, 
            name: 'EXAMPLE TEMPLATE (NOT FOR PRODUCTION)', 
            content: '<p>This is mock content from a non-production method</p>'
        }).pipe(
            delay(100) // Simulate network delay
        );
    }
    
    /**
     * NOTE FOR IMPLEMENTERS:
     * 
     * A real implementation of template loading should be created in a dedicated service:
     * 
     * @example
     * // In editor-template.service.ts:
     * 
     * @Injectable({
     *   providedIn: 'root'
     * })
     * export class EditorTemplateService {
     *   constructor(private http: HttpClient) {}
     *   
     *   getTemplateData(templateId: string): Observable<EditorTemplate> {
     *     return this.http.get<EditorTemplate>(`/api/templates/${templateId}`);
     *   }
     * }
     */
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

    // Note: NgZone is not currently used in the simplified implementation
    // It's kept for future zoneless implementation of event handling if needed
    constructor() {}

    /**
     * Configure an editor instance with optimized settings based on usage pattern
     * 
     * @param editor The editor component to configure
     * @param options Configuration options for the editor
     * @returns True if the configuration was successful, false otherwise
     */
    configureEditor(editor: DxHtmlEditorComponent, options: OptimizedEditorOptions = {}): boolean {
        try {
            if (!editor) {
                $log.error('Cannot configure null or undefined editor instance');
                return false;
            }

            // Set initialization status as initializing
            this.editorRegistry.set(editor, EditorInitializationStatus.INITIALIZING);
            
            // Create optimized configuration based on usage pattern
            const optimizedConfig = this.createOptimizedEditorConfig(options);
            
            // Apply the configuration
            for (const [key, value] of Object.entries(optimizedConfig)) {
                editor[key] = value;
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
                    $log.error('Error calling original content ready handler:', err);
                }
                
                // Call custom handler if provided in options
                if (options.onContentReady) {
                    options.onContentReady(e);
                }
                
                // Set up debounced input if enabled
                if (options.debounceTime && e.component) {
                    const quillInstance = e.component.getQuillInstance();
                    if (quillInstance) {
                        self.setupDebouncedInput(
                            quillInstance, 
                            options.debounceTime,
                            options.onContentChanged
                        );
                    }
                }
                
                // Update editor status to ready
                self.editorRegistry.set(editor, EditorInitializationStatus.READY);
            };
            
            // Assign the handler to the editor - using type assertion to handle special types
            (editor as any).onContentReady = contentReadyHandler;
            
            return true;
        } catch (error) {
            $log.error('Error configuring editor:', error);
            return false;
        }
    }
    
    /**
     * Creates an optimized editor configuration based on usage pattern
     */
    private createOptimizedEditorConfig(options: OptimizedEditorOptions): any {
        const usagePattern = options.usagePattern || EditorUsagePattern.BASIC_EDITING;
        
        // Default configuration values
        const config: any = {
            toolbar: {
                items: []
            },
            readOnly: false,
            width: '100%',
            height: '100%',
            visible: true,
        };
        
        // Apply usage pattern-specific configuration
        switch (usagePattern) {
            case EditorUsagePattern.READ_ONLY:
                config.readOnly = true;
                config.toolbar.visible = false;
                config.height = options.height || 150;
                break;
                
            case EditorUsagePattern.BASIC_EDITING:
                config.toolbar.items = [
                    'bold', 'italic', 'underline', 'separator',
                    'alignLeft', 'alignCenter', 'alignRight', 'separator',
                    'orderedList', 'bulletList'
                ];
                config.height = options.height || 200;
                break;
                
            case EditorUsagePattern.COMMENTS:
                config.toolbar.items = [
                    'bold', 'italic', 'underline'
                ];
                config.height = options.height || 150;
                break;
                
            case EditorUsagePattern.FULL_EDITING:
                config.toolbar.items = [
                    'undo', 'redo', 'separator',
                    'bold', 'italic', 'underline', 'strike', 'separator',
                    'alignLeft', 'alignCenter', 'alignRight', 'separator',
                    'orderedList', 'bulletList', 'separator',
                    'color', 'background', 'separator',
                    'link', 'image'
                ];
                config.height = options.height || 300;
                break;
                
            case EditorUsagePattern.CUSTOM:
                // CUSTOM pattern uses the provided options or default configuration
                // No specific defaults are applied, allowing complete customization
                config.height = options.height || 200;
                break;
        }
        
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
        
        return config;
    }
    
    /**
     * Sets up debounced input handling for the editor to improve performance
     * 
     * This method creates a debounced event handler for the editor's text-change events.
     * Instead of processing every keystroke immediately, it waits until the user has stopped
     * typing for the specified debounce time before processing the changes. This significantly
     * improves performance for rapidly changing text inputs.
     * 
     * The implementation properly:
     * 1. Tracks and cleans up timers to prevent memory leaks
     * 2. Only processes user-initiated changes (ignores programmatic changes)
     * 3. Provides content back through the callback when changes settle
     * 4. Registers event handlers for proper cleanup on destruction
     * 
     * @param quillInstance The Quill editor instance to attach the handler to
     * @param debounceTime The time in milliseconds to debounce input events (default: 300ms)
     * @param contentChangedCallback Optional callback that receives the updated content
     *        when typing has paused for the specified debounce time. This enables consuming
     *        components to perform validation, saving, or other operations only when the
     *        user has finished typing rather than on every keystroke.
     */
    private setupDebouncedInput(
        quillInstance: any, 
        debounceTime: number, 
        contentChangedCallback?: (content: string) => void
    ): void {
        try {
            // Create a debounced handler for text-change events
            const textChangeHandler = this.createTextChangeHandler(
                quillInstance,
                debounceTime,
                contentChangedCallback
            );
            
            // Register with Quill's official API
            quillInstance.on('text-change', textChangeHandler);
            
            // Track this event listener for cleanup
            this.trackEventListener(quillInstance, 'text-change', textChangeHandler);
        } catch (error) {
            $log.error('Failed to setup debounced input for editor:', error);
        }
    }
    
    /**
     * Creates a handler for text-change events with debouncing
     * @param quillInstance The Quill editor instance to attach the handler to
     * @param debounceTime The time in milliseconds to debounce input events
     * @param contentChangedCallback Optional callback that receives the updated content
     * @returns A function that handles text-change events with debouncing
     */
    private createTextChangeHandler(
        quillInstance: any,
        debounceTime: number,
        contentChangedCallback?: (content: string) => void
    ): (delta: any, oldDelta: any, source: string) => void {
        return (delta: any, oldDelta: any, source: string) => {
            // Skip non-user initiated changes
            if (source !== 'user') return;
            
            // Clear any existing timer
            this.clearExistingTimer(quillInstance);
            
            // Set a new timer
            const newTimer = this.createDebouncedTimer(
                quillInstance,
                debounceTime,
                contentChangedCallback
            );
            
            // Store the timer ID
            this.debouncedInputTimers.set(quillInstance, newTimer);
            this.registeredTimers.add(newTimer);
        };
    }
    
    /**
     * Clears any existing timer for a specific Quill instance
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
     * @param quillInstance The Quill editor instance
     * @param debounceTime The time in milliseconds to debounce input events
     * @param contentChangedCallback Optional callback that receives the updated content
     * @returns The timer ID
     */
    private createDebouncedTimer(
        quillInstance: any,
        debounceTime: number,
        contentChangedCallback?: (content: string) => void
    ): number {
        const timerId = window.setTimeout(() => {
            // Get the current content and call the callback if provided
            if (contentChangedCallback && quillInstance) {
                this.notifyContentChanged(quillInstance, contentChangedCallback);
            }
            
            // Clear timer references
            this.debouncedInputTimers.set(quillInstance, null);
            this.registeredTimers.delete(timerId);
        }, debounceTime);
        
        return timerId;
    }
    
    /**
     * Notifies the callback with the current content
     * @param quillInstance The Quill editor instance
     * @param contentChangedCallback The callback to notify
     */
    private notifyContentChanged(
        quillInstance: any,
        contentChangedCallback: (content: string) => void
    ): void {
        try {
            const content = quillInstance.root.innerHTML;
            contentChangedCallback(content);
        } catch (error) {
            $log.error('Error calling content changed callback:', error);
        }
    }
    
    /**
     * Tracks an event listener for later cleanup
     * @param quillInstance The Quill editor instance
     * @param eventType The type of event
     * @param handler The event handler
     */
    private trackEventListener(
        quillInstance: any,
        eventType: string,
        handler: any
    ): void {
        const listeners = this.editorEventListeners.get(quillInstance) || [];
        listeners.push({
            element: quillInstance,
            eventType: eventType,
            handler: handler as unknown as EventListener
        });
        this.editorEventListeners.set(quillInstance, listeners);
    }
    
    /**
     * Removes all event listeners registered for a specific editor instance
     */
    private removeEditorEventListeners(quillInstance: any): void {
        // Remove any registered event listeners
        const listeners = this.editorEventListeners.get(quillInstance);
        if (listeners) {
            listeners.forEach(listener => {
                try {
                    // Handle specific Quill event listeners
                    if (listener.eventType === 'text-change' && quillInstance?.off) {
                        quillInstance.off(listener.eventType, listener.handler);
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
                    $log.error('Error removing event listener:', error);
                }
            });
            this.editorEventListeners.delete(quillInstance);
        }
    }
    
    /**
     * Get performance metrics for an editor instance
     * Note: This is a stub implementation that can be expanded later
     * 
     * @param editor The editor component to get metrics for
     * @returns Performance metrics for the editor (or null if not available)
     */
    getEditorPerformanceMetrics(editor: DxHtmlEditorComponent): any {
        if (!editor) {
            return null;
        }
        
        // Return a basic metrics object
        // In a real implementation, this would collect actual metrics
        return {
            // Average time for a keystroke to be processed (in ms)
            avgKeystrokeTime: 0,
            
            // Average time for the editor to render after a content change (in ms)
            avgRenderTime: 0,
            
            // Time for the editor to fully initialize (in ms)
            initializationTime: 0,
            
            // Time for all features to load and be ready (in ms)
            fullLoadTime: 0,
            
            // Average latency for user input to be reflected (in ms)
            averageInputLatency: 0
        };
    }

    /**
     * Clean up resources when service is destroyed
     */
    ngOnDestroy(): void {
        try {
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
            this.editorEventListeners.forEach((listeners, quillInstance) => {
                this.removeEditorEventListeners(quillInstance);
            });
            
            // Clear the editor registry
            this.editorRegistry.clear();
        } catch (error) {
            $log.error('Error during service cleanup:', error);
        }
    }
}