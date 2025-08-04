# Rich Text Editor Standardization Guide

This document outlines standardized patterns and best practices for using rich text editors (Quill.js) throughout the TIP application. Following these guidelines will ensure consistent behavior, optimal performance, and prevent common pitfalls.

## Table of Contents
- [Usage Patterns](#usage-patterns)
- [Performance Optimizations](#performance-optimizations)
- [Common Pitfalls and Solutions](#common-pitfalls-and-solutions)
- [Implementation Examples](#implementation-examples)
- [Migration Guide](#migration-guide)

## Usage Patterns

The application defines standard editor usage patterns to ensure consistent behavior:

| Pattern | Description | Typical Use Cases | Debounce Time |
|---------|-------------|-------------------|---------------|
| `READ_ONLY` | No editing, display only | Viewing comments, descriptions | 0ms |
| `COMMENTS` | Basic text editing | User comments, notes | 150ms |
| `BASIC_EDITING` | Essential formatting | Descriptions, simple content | 200ms |
| `FULL_EDITING` | Complete formatting | Documentation, rich content | 300ms |
| `CUSTOM` | Custom configuration | Special requirements | 300ms |

## Performance Optimizations

### 1. Optimized Debounce Times

Each editor pattern has an optimized debounce time to balance responsiveness and performance:

```typescript
// Automatically applied when using the standardized service
richTextEditorService.configureEditor(editor, {
  usagePattern: EditorUsagePattern.COMMENTS, // 150ms debounce applied automatically
  onContentChanged: content => this.model.comment = content
});

// Or explicitly override when needed
richTextEditorService.configureEditor(editor, {
  usagePattern: EditorUsagePattern.FULL_EDITING,
  debounceTime: 500, // Custom longer debounce for very complex editors
  onContentChanged: content => this.model.description = content
});
```

### 2. Skipping Sanitization During Typing

For better typing performance, sanitization can be skipped during active editing:

```typescript
richTextEditorService.configureEditor(editor, {
  usagePattern: EditorUsagePattern.FULL_EDITING,
  skipSanitizationDuringTyping: true, // Improves typing performance
  onContentChanged: content => this.model.description = content
});
```

This option defers HTML sanitization until editing stops, greatly improving typing responsiveness while still maintaining security.

### 3. Data-Aware Initialization

Prevents race conditions where editors initialize before data is loaded:

```typescript
// In ngAfterViewInit
this.richTextEditorService.initializeWhenDataReady({
  editor: this.editor,
  options: {
    usagePattern: EditorUsagePattern.COMMENTS,
    onContentChanged: content => this.model.comment = content
  },
  isDataLoaded: this.isDataLoaded
});

// When data loads
onDataLoaded() {
  this.isDataLoaded = true;
  
  // Initialize again once data is available
  this.richTextEditorService.initializeWhenDataReady({
    editor: this.editor,
    options: {
      usagePattern: EditorUsagePattern.COMMENTS,
      initialContent: this.record.comment,
      onContentChanged: content => this.model.comment = content
    },
    isDataLoaded: true
  });
}
```

This avoids the common "ExpressionChangedAfterItHasBeenCheckedError" error and ensures proper editor initialization.

## Common Pitfalls and Solutions

### Problem: Excessive Change Detection

**Symptoms:**
- UI freezes during typing
- High CPU usage
- Slow rendering

**Solution:**
```typescript
// Use the standardized service
richTextEditorService.configureEditor(editor, {
  // The service handles change detection zones automatically
  usagePattern: EditorUsagePattern.FULL_EDITING,
  onContentChanged: content => this.model.description = content
});
```

### Problem: Memory Leaks

**Symptoms:**
- Increasing memory usage over time
- Performance degradation after extended use

**Solution:**
```typescript
// The service manages cleanup automatically
// Just make sure components implement OnDestroy correctly
ngOnDestroy() {
  // The service tracks and cleans up resources
  // No manual cleanup needed for editor event listeners
  super.ngOnDestroy();
}
```

### Problem: Initialization Race Conditions

**Symptoms:**
- "ExpressionChangedAfterItHasBeenCheckedError" errors
- Editors not displaying initial content
- Unpredictable behavior

**Solution:**
```typescript
// Use data-aware initialization pattern
this.richTextEditorService.initializeWhenDataReady({
  editor: this.editor,
  options: {...},
  isDataLoaded: this.isDataLoaded
});
```

## Implementation Examples

### Basic Editor with Standard Pattern

```typescript
import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { RichTextEditorService } from 'app/utils/editor/rich-text-editor.service';
import { EditorUsagePattern } from 'app/utils/editor/rich-text-editor.types';

@Component({
  selector: 'app-example',
  template: `
    <dx-html-editor #commentEditor></dx-html-editor>
  `
})
export class ExampleComponent implements AfterViewInit {
  @ViewChild('commentEditor') commentEditor: DxHtmlEditorComponent;
  
  constructor(private richTextEditorService: RichTextEditorService) {}
  
  ngAfterViewInit() {
    this.richTextEditorService.configureEditor(this.commentEditor, {
      usagePattern: EditorUsagePattern.COMMENTS,
      onContentChanged: content => this.saveComment(content)
    });
  }
  
  saveComment(content: string) {
    // Handle content changes
    console.log('Comment updated:', content);
  }
}
```

### Editor with Data-Aware Initialization

```typescript
import { Component, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { RichTextEditorService } from 'app/utils/editor/rich-text-editor.service';
import { EditorUsagePattern } from 'app/utils/editor/rich-text-editor.types';
import { Subscription } from 'rxjs';
import { DataService } from 'app/services/data.service';

@Component({
  selector: 'app-example-with-data',
  template: `
    <dx-html-editor #descriptionEditor></dx-html-editor>
  `
})
export class ExampleWithDataComponent implements AfterViewInit, OnDestroy {
  @ViewChild('descriptionEditor') descriptionEditor: DxHtmlEditorComponent;
  
  private isDataLoaded = false;
  private record: any = null;
  private subscription: Subscription;
  
  constructor(
    private richTextEditorService: RichTextEditorService,
    private dataService: DataService
  ) {}
  
  ngAfterViewInit() {
    // First initialization attempt - may be deferred
    this.richTextEditorService.initializeWhenDataReady({
      editor: this.descriptionEditor,
      options: {
        usagePattern: EditorUsagePattern.FULL_EDITING,
        skipSanitizationDuringTyping: true,
        onContentChanged: content => this.record.description = content
      },
      isDataLoaded: this.isDataLoaded
    });
    
    // Load data
    this.subscription = this.dataService.getRecord(123).subscribe(data => {
      this.record = data;
      this.isDataLoaded = true;
      
      // Try initialization again now that data is available
      this.richTextEditorService.initializeWhenDataReady({
        editor: this.descriptionEditor,
        options: {
          usagePattern: EditorUsagePattern.FULL_EDITING,
          skipSanitizationDuringTyping: true,
          initialContent: this.record.description,
          onContentChanged: content => this.record.description = content
        },
        isDataLoaded: true
      });
    });
  }
  
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
```

### Read-Only Editor Example

```typescript
import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { RichTextEditorService } from 'app/utils/editor/rich-text-editor.service';
import { EditorUsagePattern } from 'app/utils/editor/rich-text-editor.types';

@Component({
  selector: 'app-readonly-example',
  template: `
    <dx-html-editor #readOnlyEditor></dx-html-editor>
  `
})
export class ReadOnlyExampleComponent implements AfterViewInit {
  @ViewChild('readOnlyEditor') readOnlyEditor: DxHtmlEditorComponent;
  
  constructor(private richTextEditorService: RichTextEditorService) {}
  
  ngAfterViewInit() {
    // For read-only content, no need to set onContentChanged
    this.richTextEditorService.configureEditor(this.readOnlyEditor, {
      usagePattern: EditorUsagePattern.READ_ONLY,
      initialContent: '<p>This is read-only content</p>'
    });
  }
}
```

## Migration Guide

### Migrating Existing Editors

To migrate existing editors to the standardized implementation:

1. Import the required services and types:
```typescript
import { RichTextEditorService } from 'app/utils/editor/rich-text-editor.service';
import { EditorUsagePattern } from 'app/utils/editor/rich-text-editor.types';
```

2. Inject the service:
```typescript
constructor(private richTextEditorService: RichTextEditorService) {}
```

3. Replace direct configuration with service calls:

**Before:**
```typescript
ngAfterViewInit() {
  this.commentEditor.toolbar = { items: ['bold', 'italic'] };
  this.commentEditor.onContentReady = this.onEditorReady.bind(this);
  this.commentEditor.onValueChanged = (e) => {
    this.model.comment = e.value;
  };
}
```

**After:**
```typescript
ngAfterViewInit() {
  this.richTextEditorService.configureEditor(this.commentEditor, {
    usagePattern: EditorUsagePattern.COMMENTS,
    onContentReady: this.onEditorReady.bind(this),
    onContentChanged: content => this.model.comment = content
  });
}
```

4. For async data loading, use the data-aware initialization pattern:
```typescript
ngAfterViewInit() {
  this.richTextEditorService.initializeWhenDataReady({
    editor: this.commentEditor,
    options: {
      usagePattern: EditorUsagePattern.COMMENTS,
      onContentChanged: content => this.model.comment = content
    },
    isDataLoaded: this.isDataLoaded
  });
}
```

### Performance Benefits of Migration

Migrating to the standardized implementation provides several performance benefits:

1. **Optimized Typing Responsiveness:** Using pattern-specific debounce times
2. **Reduced Change Detection Overhead:** Better Zone.js integration
3. **Memory Leak Prevention:** Automatic event listener cleanup
4. **Race Condition Prevention:** Data-aware initialization
5. **Improved Typing Performance:** Optional HTML sanitization deferral

---

## Contributing

When enhancing the editor standardization:

1. Add new features to the existing service rather than creating new ones
2. Document any new options or patterns in this guide
3. Maintain backward compatibility when possible
4. Add usage examples for new features
5. Keep performance as a primary consideration