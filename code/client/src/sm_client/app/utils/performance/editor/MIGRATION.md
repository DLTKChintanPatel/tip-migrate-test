# HTML Editor Optimization Migration Guide

## Migration from Mock Template Service to Production Implementation

**Critical Warning**: The mock `getTemplateData()` method in `OptimizedEditorService` is deprecated and will be removed in version 2.0.0. This method is for demonstration purposes only and will throw an error if used in production.

### What You Need to Know

- The `getTemplateData()` method is a mock implementation that does not connect to any backend service
- It exists solely for demonstrating subscription handling patterns in example code
- The method is marked as deprecated and will be removed in a future release
- In production code, you must use a proper template service implementation

### Migration Steps

1. Create an `EditorTemplateService` (if it doesn't already exist):

```typescript
// src/sm_client/app/utils/editor/editor-template.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EditorTemplate } from './editor-template.model';

@Injectable({
  providedIn: 'root'
})
export class EditorTemplateService {
  constructor(private http: HttpClient) {}
  
  /**
   * Gets template data from the backend service
   * @param templateId The ID of the template to load
   * @returns Observable of EditorTemplate data
   */
  getTemplateData(templateId: string): Observable<EditorTemplate> {
    return this.http.get<EditorTemplate>(`/api/templates/${templateId}`);
  }
}
```

2. Replace all calls to `optimizedEditorService.getTemplateData()` with `editorTemplateService.getTemplateData()`:

```typescript
// Before (will throw error in production):
this.optimizedEditorService.getTemplateData(templateId)
  .subscribe(data => {
    // handle data
  });

// After:
this.editorTemplateService.getTemplateData(templateId)
  .subscribe({
    next: (data) => {
      // handle data
    },
    error: (error) => {
      // handle error
    }
  });
```

3. Ensure proper subscription management with SubSink or subscription arrays.

### Timeline

- **Deprecation**: The mock method is deprecated as of version 1.0.0
- **Removal**: The mock method will be removed completely in version 2.0.0 
- **Migration Deadline**: All code should be migrated by June 30, 2025

## Migration from Monkey Patching to Event-Based Approach

This document provides guidance for migrating components that use the legacy monkey patching approach in the `OptimizedEditorService` to the new event-based approach.

### What Has Changed?

The `OptimizedEditorService` has been refactored to remove the legacy "monkey patching" approach that modified the Quill editor's internal `emit` function. This approach was brittle and could break with future Quill updates.

The service now uses the standard Quill event listener API, which is more stable and future-proof.

### How to Identify if Your Component Uses the Legacy Approach

Your component might be using the legacy approach if:

1. You see deprecation warnings in the console like:
   ```
   [DEPRECATED] originalEmitFunctions: Use event-based approach instead of monkey patching - this will be removed in a future release
   ```

2. You directly interact with the Quill instance's emitter property to register custom event handling.

### Migration Steps

To migrate your components to the new event-based approach:

1. **Update your editor configuration to use the new approach**:

   The `OptimizedEditorService` now automatically configures editors to use the event-based approach. Ensure you're using the `configureEditor()` method to set up your editor:

   ```typescript
   // In your component
   @ViewChild(DxHtmlEditorComponent) editor: DxHtmlEditorComponent;

   constructor(private optimizedEditorService: OptimizedEditorService) {}

   ngAfterViewInit() {
     this.optimizedEditorService.configureEditor(this.editor, {
       usagePattern: EditorUsagePattern.BASIC_EDITING,
       debounceTime: 300 // Optional: set debounce time for text changes
     });
   }
   ```

2. **Register event handlers using Quill's event API**:

   Instead of intercepting the emitter, register your event handlers directly with Quill:

   ```typescript
   // Legacy approach (don't use this)
   const quillInstance = this.editor.instance.getQuillInstance();
   const originalEmit = quillInstance.emitter.emit;
   quillInstance.emitter.emit = function(eventName, ...args) {
     // Custom handling
     originalEmit.apply(this, [eventName, ...args]);
   }

   // New approach (use this instead)
   const quillInstance = this.editor.instance.getQuillInstance();
   quillInstance.on('text-change', (delta, oldDelta, source) => {
     // Your custom handling here
   });
   ```

3. **Use the debounce feature provided by OptimizedEditorService**:

   If you were using the monkey patching approach to implement debouncing, use the built-in debounce feature instead:

   ```typescript
   this.optimizedEditorService.configureEditor(this.editor, {
     debounceTime: 500 // Debounce input handling by 500ms
   });
   ```

4. **Clean up event listeners when component is destroyed**:

   Make sure to clean up any event listeners you've added in your component's `ngOnDestroy` method:

   ```typescript
   ngOnDestroy() {
     // If you have added custom listeners to the quill instance
     if (this.editor && this.editor.instance) {
       const quillInstance = this.editor.instance.getQuillInstance();
       if (quillInstance) {
         // Quill's off() method removes event listeners
         quillInstance.off('text-change');
       }
     }
   }
   ```

### Benefits of the New Approach

1. **More stable**: The event-based approach is part of Quill's public API and less likely to break with updates
2. **Better performance**: Reduced overhead compared to function interception
3. **Improved reliability**: Eliminates potential issues with event propagation in the monkey patching approach
4. **Better compatibility**: Works properly with all versions of Quill

### Timeline for Removal of Legacy Support

The legacy monkey patching support will be removed in a future release. Please update your components as soon as possible to prevent issues when the legacy approach is fully removed.

If you encounter any issues during migration, please contact the development team for assistance.