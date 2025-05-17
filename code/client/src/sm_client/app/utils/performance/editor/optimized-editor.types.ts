import { Properties } from "devextreme/ui/html_editor";

/**
 * Editor usage patterns for configuration optimization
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
 * Configuration options for the optimized editor service
 */
export interface OptimizedEditorOptions {
    /** Height of the editor in pixels (default: based on usage pattern) */
    height?: number;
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
}

/**
 * Status of editor initialization
 */
export enum EditorInitializationStatus {
    /** Editor is being initialized with basic features */
    INITIALIZING = 'initializing',
    /** Editor has loaded basic features and is ready for use */
    READY = 'ready'
}