# Editor Feature Modules

This directory contains feature modules for the optimized editor implementation. These modules are lazy-loaded at runtime based on the editor's usage patterns.

## Module Structure

Each module follows a standard structure:
- Default export: The main module that will be imported
- Self-contained: Modules should not have dependencies on each other
- Initialization: Each module handles its own initialization

## Available Modules

- `image-handling.ts`: Handles image insertion, resizing, and manipulation
- `table-editing.ts`: Supports table creation, editing, and formatting
- `formula-editing.ts`: Provides formula creation and calculation features
- `advanced-formatting.ts`: Contains advanced text formatting capabilities

## Dynamic Loading

These modules are loaded using a robust path resolution system implemented in `feature-loaders.ts`. The system:

1. Uses configuration-based path resolution
2. Adapts to different build environments (development, production)
3. Includes error handling and fallbacks
4. Handles webpack code splitting

## Adding New Feature Modules

To add a new feature module:

1. Create a new module file in this directory
2. Export a default object with the module implementation
3. Add the module to the `DEFAULT_FEATURE_CONFIG` in `feature-loaders.ts`
4. Create a loader function for the module in `feature-loaders.ts`

## Build Considerations

The dynamic imports are designed to work across different build configurations:
- Development builds: Uses relative paths with webpack's code-splitting
- Production builds: Handles path normalization and resolution differences
- Custom configurations: Can be set using `setFeatureModuleConfig()`

## Configuration

If you need to customize module paths (for example, in different build environments):

```typescript
import { setFeatureModuleConfig } from '../feature-loaders';

// Set custom paths for a specific environment
setFeatureModuleConfig({
  basePath: './custom-path/features',
  modules: {
    'image-handling': 'custom-image-handler',
    'table-editing': 'table-editor',
    'formula': 'formula-engine',
    'advanced-formatting': 'advanced-text-formatting'
  }
});
```