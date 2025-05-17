# Advanced Editor Lazy Loading Implementation Guide

This guide explains how to use the enhanced optimized editor service with proper lazy loading of advanced features.

## Overview of the Enhancement

The optimized editor service now implements true lazy loading of advanced editor features including:

1. Image editing capabilities
2. Table editing functionality
3. Formula editing support
4. Advanced formatting tools

These features are loaded on-demand when the user interacts with the editor, rather than all at once during initialization. This results in:

- Faster initial loading times
- Reduced memory usage
- Better performance for users who don't need advanced features
- Improved resource management for inactive editors

## Architecture

The implementation is split into three key modules:

1. **OptimizedEditorService**: The main service that configures editors and manages their lifecycle
2. **Feature Loaders**: Handles dynamic loading of advanced features when needed
3. **Editor Features**: Contains the functionality to apply and unload features from editors

This modular approach ensures separation of concerns and makes the codebase more maintainable.

## How to Use

### Basic Usage

```typescript
import { Component, ViewChild, OnInit } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { OptimizedEditorService, EditorUsagePattern } from 'src/sm_client/app/utils/performance/editor';

@Component({
  selector: 'app-my-component',
  template: `
    <dx-html-editor #editor [height]="300"></dx-html-editor>
  `
})
export class MyComponent implements OnInit {
  @ViewChild('editor') editor: DxHtmlEditorComponent;
  
  constructor(private editorService: OptimizedEditorService) {}
  
  ngOnInit() {
    // Configure editor after view initialization
    setTimeout(() => {
      this.editorService.configureEditor(this.editor, {
        usagePattern: EditorUsagePattern.BASIC_EDITING,
        enableLazyLoading: true,
        height: 300
      });
    });
  }
}
```

### Advanced Configuration

For more advanced scenarios, you can specify additional options:

```typescript
this.editorService.configureEditor(this.editor, {
  usagePattern: EditorUsagePattern.FULL_EDITING,
  enableLazyLoading: true,
  enablePerformanceMonitoring: true,
  debounceTime: 300, // Debounce input events
  inactivityThreshold: 600000, // Unload resources after 10 minutes of inactivity
  height: 400,
  customInitialization: (instance) => {
    // Custom initialization code
    console.log('Editor initialized with instance:', instance);
  },
  onConfigured: (success, error) => {
    if (success) {
      console.log('Editor configured successfully');
    } else {
      console.error('Error configuring editor:', error);
    }
  }
});
```

## Usage Patterns

The service supports different editor usage patterns, each with optimized configurations:

| Pattern | Description | Use Case |
|---------|-------------|----------|
| READ_ONLY | Read-only display with minimal features | Displaying content without editing |
| BASIC_EDITING | Essential formatting features | Simple text editing, comments |
| COMMENTS | Minimal features for comment entry | User comments, feedback |
| FULL_EDITING | All features with advanced capabilities | Content creation, complex documents |
| CUSTOM | Custom configuration | Special requirements |

## Lazy Loading Process

1. When the editor is initialized, only essential features are loaded
2. When the user focuses or clicks on the editor, advanced feature modules are loaded
3. These modules are applied to the editor only when needed
4. When the editor has been inactive for the specified threshold, resources are unloaded
5. The next time the user interacts with the editor, features are reloaded on demand

## Resource Management

To manage memory usage, the service includes an advanced resource management system:

1. Inactive editors have their advanced features unloaded after a configurable period
2. A periodic cleanup process removes references to destroyed editors
3. Module caching prevents redundant loading of the same modules
4. Feature references are tracked for proper cleanup

## Performance Monitoring

You can enable performance monitoring to track:

- Editor initialization time
- Feature loading time
- Input latency
- Resource usage

This data can help identify optimization opportunities in your application.

## Best Practices

1. Use the appropriate usage pattern for your specific needs
2. Enable lazy loading for all editors
3. Set reasonable inactivity thresholds based on your application usage
4. Use READ_ONLY pattern for non-editable content
5. For complex forms with many editors, stagger initialization to avoid UI freezes

## Troubleshooting

If you encounter issues:

1. Check browser console for errors
2. Verify the editor is properly initialized before configuring
3. Ensure you're using a compatible version of DevExtreme
4. Try disabling lazy loading to isolate the issue
5. Check if the editor DOM element is still valid when lazy loading occurs