import { InjectionToken } from '@angular/core';
import { RichTextEditorConfig } from './rich-text-editor.types';

/**
 * Token for injecting rich text editor configuration
 */
export const RICH_TEXT_EDITOR_CONFIG = new InjectionToken<RichTextEditorConfig>('RICH_TEXT_EDITOR_CONFIG');