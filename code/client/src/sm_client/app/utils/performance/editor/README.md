# Optimized Editor Service

A simple service for optimizing DevExtreme HTML Editors in Angular applications.

## Features

- Pattern-based configuration for different editor use cases
- Debounced input handling for better performance
- Proper cleanup to prevent memory leaks
- Easy to use with minimal configuration

## Usage

```typescript
import { Component, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { OptimizedEditorService, EditorUsagePattern } from '../utils/performance/editor';

@Component({
  selector: 'app-my-component',
  template: `
    <dx-html-editor #commentsEditor></dx-html-editor>
  `
})
export class MyComponent {
  @ViewChild('commentsEditor') commentsEditor: DxHtmlEditorComponent;
  
  constructor(private editorService: OptimizedEditorService) {}
  
  ngAfterViewInit() {
    // Configure the editor with the optimized service
    this.editorService.configureEditor(this.commentsEditor, {
      usagePattern: EditorUsagePattern.COMMENTS,
      height: 250,
      debounceTime: 300
    });
  }
}
```

## Configuration Options

- `usagePattern`: Predefined configuration patterns
  - `READ_ONLY`: For display-only content with minimal features
  - `BASIC_EDITING`: For general editing with essential formatting
  - `COMMENTS`: Simplified toolbar for comment fields
  - `FULL_EDITING`: Complete editing capabilities
  - `CUSTOM`: For custom configuration
- `height`: Height of the editor in pixels
- `readOnly`: Whether the editor is read-only
- `toolbar`: Custom toolbar configuration
- `debounceTime`: Time in ms to debounce content changes (default: 300)
- `onContentReady`: Custom handler for content ready events

## Benefits

1. **Performance Improvement**: 
   - Reduces unnecessary rendering
   - Optimizes editor configuration for specific use cases
   - Debounces input to reduce processing during typing

2. **Memory Management**:
   - Proper cleanup of event listeners
   - Timer management to prevent memory leaks
   - Comprehensive resource cleanup

3. **Simplified Configuration**:
   - Pattern-based approach reduces boilerplate
   - Consistent editor behavior across components
   - Easy to maintain and update