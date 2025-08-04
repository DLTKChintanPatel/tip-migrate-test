/**
 * Interfaces for editor configuration and components
 * Provides strict typing for editor implementations
 */

/**
 * Allowed value types for editors
 */
export type EditorValueType = 'html' | 'markdown' | 'text';

/**
 * Base editor configuration interface with required core settings
 */
export interface EditorConfig {
  // Required settings
  height: number;
  width: number | string;
  valueType: EditorValueType;
  
  // Optional but strongly typed settings
  readonly?: boolean;
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  enableResizing?: boolean;
  spellcheck?: boolean;
  useSanitizer?: boolean;
}

/**
 * Available toolbar item types
 */
export type ToolbarItemType = 
  | 'bold' | 'italic' | 'underline' | 'strike' 
  | 'alignLeft' | 'alignCenter' | 'alignRight' | 'alignJustify' 
  | 'color' | 'background' | 'orderedList' | 'bulletList'
  | 'header' | 'link' | 'image' | 'clear'
  | 'codeBlock' | 'blockquote' | 'indent' | 'outdent'
  | 'separator';

/**
 * Toolbar configuration interface with strict typing
 */
export interface ToolbarConfig {
  // Either specify visibility or provide items (not both optional)
  visible: boolean;
  
  // Other toolbar settings with proper types
  multiline?: boolean;
  items?: ToolbarItemType[];
  customButtons?: ToolbarCustomButton[];
}

/**
 * Custom toolbar button definition
 */
export interface ToolbarCustomButton {
  name: string;
  tooltip: string;
  icon: string;
  onClick: (e: EditorEvent) => void;
}

/**
 * Editor events interface
 * All event handlers are optional but have strict types
 */
export interface EditorEvents {
  onInitialized?: (e: EditorEvent) => void;
  onFocusIn?: (e: EditorEvent) => void;
  onFocusOut?: (e: EditorEvent) => void;
  onContentReady?: (e: EditorEvent) => void;
  onKeyDown?: (e: EditorKeyEvent) => void;
  onChange?: (e: EditorValueChangeEvent) => void;
}

/**
 * Full editor configuration interface
 * Allows for extension with additional editor-specific options
 */
export interface FullEditorConfig extends EditorConfig, EditorEvents {
  toolbar: ToolbarConfig; // Required - must configure toolbar explicitly
  
  // Additional configuration options with type safety
  additionalOptions?: Record<string, unknown>;
}

/**
 * Editor component interface with required core properties
 */
export interface EditorComponent {
  // Required core component properties
  instance: any; // Editor instance (always required & available after initialization)
  value: string; // Current editor value (empty string if no content)
  
  // Internal tracking properties (prefixed with underscore)
  _fullyInitialized: boolean; // Has the editor finished initialization
  _keystrokeStartTime: number | null; // Timestamp for performance tracking
  _lastUpdateTime: number | null; // When the editor was last updated
  _lastFocusTime: number | null; // When the editor was last focused
  
  // Editor specific methods
  setValue(value: string): void;
  getValue(): string;
  focus(): void;
  blur(): void;
  clear(): void;
  isValid(): boolean;
}

/**
 * Base editor event interface
 */
export interface EditorEvent {
  // Required properties
  component: EditorComponent;
  element: HTMLElement;
  
  // Optional properties
  model?: any;
  name?: string; // Event name
  originalEvent?: Event; // Original DOM event
}

/**
 * Editor key event interface with keyboard specifics
 */
export interface EditorKeyEvent extends EditorEvent {
  event: KeyboardEvent; // The actual keyboard event
  handled: boolean; // Has this event been handled (defaulted to false)
  key: string; // Key that was pressed
  altKey: boolean; // Whether alt was pressed
  ctrlKey: boolean; // Whether ctrl was pressed
  shiftKey: boolean; // Whether shift was pressed
  metaKey: boolean; // Whether meta/command was pressed
}

/**
 * Editor value change event
 */
export interface EditorValueChangeEvent extends EditorEvent {
  previousValue: string; // Previous editor value
  currentValue: string; // New editor value
  valueChanged: boolean; // Whether the value actually changed
}