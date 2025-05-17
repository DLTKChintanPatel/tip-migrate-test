# HTML Editor Optimization Migration Guide

## Migration from Mock Template Service to Production Implementation

**COMPLETED**: The mock `getTemplateData()` method in `OptimizedEditorService` has been replaced with a production-ready implementation. The method now delegates to the new `EditorTemplateService`.

### What Has Changed

- A new `EditorTemplateService` has been implemented with full backend integration
- The `OptimizedEditorService.getTemplateData()` method now delegates to `EditorTemplateService`
- The mock implementation with warnings has been removed
- A proper `EditorTemplate` interface has been defined
- Added caching support for better performance
- Added comprehensive error handling

### How This Affects You

1. **If you were using `optimizedEditorService.getTemplateData()`**:
   - Your code will continue to work without changes
   - The method now uses the proper implementation internally

2. **For new code and best practices**:
   - Use `EditorTemplateService` directly for template operations
   - Use the `EditorTemplate` interface for type safety
   - Take advantage of the additional template operations

### Using the New Service Directly

```typescript
// Import the service and types
import { 
  EditorTemplateService, 
  EditorTemplate 
} from 'src/sm_client/app/utils/performance/editor';

// Inject the service
constructor(private editorTemplateService: EditorTemplateService) {}

// Use the service
loadTemplate(templateId: string): void {
  const subscription = this.editorTemplateService.getTemplateData(templateId)
    .subscribe({
      next: (template: EditorTemplate) => {
        // handle template data
        this.content = template.content;
      },
      error: (error) => {
        // handle error
        console.error('Error loading template:', error);
      }
    });
  
  // Add to subscription tracking (using SubSink or array)
  this.subSink.add(subscription);
}
```

### Additional Features

The new service provides additional functionality:

```typescript
// Get all templates
editorTemplateService.getAllTemplates();

// Save a template
editorTemplateService.saveTemplate(template);

// Delete a template
editorTemplateService.deleteTemplate(templateId);

// Search templates
editorTemplateService.searchTemplates(searchTerm, category);

// Get templates by category
editorTemplateService.getTemplatesByCategory(category);

// Control cache behavior
editorTemplateService.getTemplateData(templateId, true); // skipCache
editorTemplateService.clearCache();
```

### Module Integration

For proper module integration:

```typescript
// In your app module
import { OptimizedEditorModule } from 'src/sm_client/app/utils/performance/editor/optimized-editor.module';

@NgModule({
  imports: [
    // other imports
    OptimizedEditorModule.forRoot()
  ]
})
export class AppModule {}

// In feature modules
@NgModule({
  imports: [
    // other imports
    OptimizedEditorModule.forFeature()
  ]
})
export class MyFeatureModule {}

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