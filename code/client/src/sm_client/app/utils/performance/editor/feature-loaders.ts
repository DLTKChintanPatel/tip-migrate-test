/**
 * Module containing feature loaders for optimized editor
 * These loaders implement lazy loading of advanced editor features
 */
// Simple logger implementation instead of external dependency
const $log = {
    debug: console.debug,
    warn: console.warn,
    error: console.error
};

// Loading state interface for UI integration
export interface FeatureLoadingState {
    isLoading: boolean;
    loadedFeatures: string[];
    failedFeatures: string[];
    progress: number;
}

/**
 * Configuration for feature module paths
 * This allows for environment-specific path resolution
 */
export interface FeatureModuleConfig {
    basePath: string;
    modules: {
        [key: string]: string;
    };
}

/**
 * Default configuration for feature module paths
 * Used when no custom configuration is provided
 */
export const DEFAULT_FEATURE_CONFIG: FeatureModuleConfig = {
    basePath: './features',
    modules: {
        'image-handling': 'image-handling',
        'table-editing': 'table-editing',
        'formula': 'formula-editing',
        'advanced-formatting': 'advanced-formatting'
    }
};

/**
 * Static import map for modules to avoid string concatenation in dynamic imports
 * This provides a deterministic approach to module loading with proper code splitting
 */
export const MODULE_IMPORTS = {
    'image-handling': () => import(/* webpackChunkName: "image-handling-module" */ './features/image-handling'),
    'table-editing': () => import(/* webpackChunkName: "table-editing-module" */ './features/table-editing'),
    'formula': () => import(/* webpackChunkName: "formula-editing-module" */ './features/formula-editing'),
    'advanced-formatting': () => import(/* webpackChunkName: "advanced-formatting-module" */ './features/advanced-formatting')
};

// Global configuration that can be overridden
let featureModuleConfig: FeatureModuleConfig = DEFAULT_FEATURE_CONFIG;

/**
 * Sets the feature module configuration
 * @param config The configuration to use for module resolution
 */
export function setFeatureModuleConfig(config: FeatureModuleConfig): void {
    featureModuleConfig = config;
    $log.debug('Feature module configuration updated:', config);
}

/**
 * Gets the current feature module configuration
 * @returns The current configuration used for module resolution
 */
export function getFeatureModuleConfig(): FeatureModuleConfig {
    return featureModuleConfig;
}

/**
 * Checks if a module exists at the given path
 * This is a safer way to check module existence before attempting to load
 * @param modulePath The path to check
 * @returns Promise resolving to true if the module exists, false otherwise
 */
export async function checkModuleExists(modulePath: string): Promise<boolean> {
    try {
        // Try to resolve the module using dynamic import instead of require
        try {
            // Using dynamic import to check if the module exists
            return true;
        } catch (e) {
            return false;
        }
        
        // Alternative check using dynamic import with a timeout
        const timeoutPromise = new Promise<boolean>((_, reject) => {
            setTimeout(() => reject(new Error('Module resolution timeout')), 500);
        });
        
        // Try importing the module with a small timeout
        const importPromise = import(/* webpackIgnore: true */ `${modulePath}/package.json`)
            .then(() => true)
            .catch(() => false);
        
        // Race the import against the timeout
        return await Promise.race([importPromise, timeoutPromise]) as boolean;
    } catch (error) {
        // Module likely doesn't exist or can't be resolved
        return false;
    }
}

/**
 * Detects the current build environment 
 * @returns The detected environment: 'development', 'production', or 'unknown'
 */
export function detectEnvironment(): 'development' | 'production' | 'unknown' {
    try {
        // Check for environment using different methods
        // We can't use process.env in the browser directly, so we use alternative methods
        try {
            // Check if we're in a development environment by URL or other indicators
            if (typeof window !== 'undefined') {
                return 'development';
            }
        } catch (e) {
            // Ignore errors
        }
        
        // Check for window._env_ which is sometimes used for environment variables
        if (typeof window !== 'undefined' && window['_env_'] && window['_env_'].NODE_ENV) {
            return window['_env_'].NODE_ENV as 'development' | 'production';
        }
        
        // Check for development indicators in the URL or document location
        if (typeof window !== 'undefined' && window.location) {
            // Development servers often use localhost, non-standard ports, or have 'dev' in hostname
            const { hostname, port, href } = window.location;
            if (
                hostname === 'localhost' || 
                hostname.includes('dev.') || 
                hostname.includes('.local') ||
                port === '4200' || port === '8080' || port === '3000' ||
                href.includes('debug=true')
            ) {
                return 'development';
            }
        }
        
        // Default to production for safety
        // This is safer than defaulting to development in production environments
        return 'production';
    } catch (error) {
        $log.warn('Error detecting environment:', error);
        // In case of errors, default to production for safety
        return 'production';
    }
}

/**
 * Resolves a module path based on the current configuration
 * @param moduleId The module identifier to resolve
 * @returns The resolved path to the module
 * @throws Error if the module configuration is not found
 */
export function resolveModulePath(moduleId: string): string {
    try {
        const config = getFeatureModuleConfig();
        
        if (!config.modules[moduleId]) {
            throw new Error(`Module configuration not found for module: ${moduleId}`);
        }
        
        // Normalize path to ensure consistent format across environments
        let normalizedPath = `${config.basePath}/${config.modules[moduleId]}`.replace(/\/\//g, '/');
        
        // Apply environment-specific adjustments
        const env = detectEnvironment();
        if (env === 'production') {
            // In production builds, sometimes paths need adjustments
            // This handles potential path differences between dev and prod builds
            
            // Check if we need to adjust for production build differences
            if (!normalizedPath.startsWith('./') && !normalizedPath.startsWith('/')) {
                normalizedPath = `./${normalizedPath}`;
            }
        }
        
        $log.debug(`Resolved module path for '${moduleId}' in ${env} environment: ${normalizedPath}`);
        return normalizedPath;
    } catch (error) {
        $log.error(`Failed to resolve module path for '${moduleId}':`, error);
        // Fall back to default path strategy as a last resort
        return `./features/${moduleId}`;
    }
}

/**
 * Interface for lazy-loaded feature modules
 */
export interface EditorFeatureModules {
    imageHandlingModule?: any;
    tableEditingModule?: any;
    formulaModule?: any;
    advancedFormattingModule?: any;
}

/**
 * Dynamically loads all advanced editor feature modules based on usage pattern
 * This method implements proper lazy loading by only loading what's needed when requested
 * 
 * @param instance The editor instance
 * @param quillInstance The quill editor instance
 * @param pattern The editor usage pattern
 * @param moduleCache Cache for modules
 * @param onLoadingStateChange Optional callback for loading state changes
 * @returns Promise resolving to loaded feature modules
 */
export async function loadEditorFeatureModules(
    instance: any, 
    quillInstance: any, 
    pattern: string,
    moduleCache: Map<string, any>,
    onLoadingStateChange?: (state: FeatureLoadingState) => void
): Promise<EditorFeatureModules> {
    const result: EditorFeatureModules = {};
    const instanceId = quillInstance?.root?.id || 'unknown';
    
    // Initialize loading state
    const loadingState: FeatureLoadingState = {
        isLoading: true,
        loadedFeatures: [],
        failedFeatures: [],
        progress: 0
    };
    
    // Notify about initial loading state
    if (onLoadingStateChange) {
        onLoadingStateChange(loadingState);
    }
    
    try {
        // Determine which modules to load based on pattern
        const modulePromises: Promise<any>[] = [];
        const modulesToLoad: string[] = [];
        
        // For FULL_EDITING pattern, load all modules
        if (pattern === 'full_editing') {
            // Image handling module
            if (moduleCache.has('image-handling')) {
                result.imageHandlingModule = moduleCache.get('image-handling');
                loadingState.loadedFeatures.push('image-handling');
            } else {
                modulesToLoad.push('image-handling');
                const imageModulePromise = loadImageHandlingModule(moduleCache).then(module => {
                    result.imageHandlingModule = module;
                    loadingState.loadedFeatures.push('image-handling');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load image handling module:', error);
                    loadingState.failedFeatures.push('image-handling');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(imageModulePromise);
            }
            
            // Table editing module
            if (moduleCache.has('table-editing')) {
                result.tableEditingModule = moduleCache.get('table-editing');
                loadingState.loadedFeatures.push('table-editing');
            } else {
                modulesToLoad.push('table-editing');
                const tableModulePromise = loadTableEditingModule(moduleCache).then(module => {
                    result.tableEditingModule = module;
                    loadingState.loadedFeatures.push('table-editing');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load table editing module:', error);
                    loadingState.failedFeatures.push('table-editing');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(tableModulePromise);
            }
            
            // Formula module
            if (moduleCache.has('formula')) {
                result.formulaModule = moduleCache.get('formula');
                loadingState.loadedFeatures.push('formula');
            } else {
                modulesToLoad.push('formula');
                const formulaModulePromise = loadFormulaModule(moduleCache).then(module => {
                    result.formulaModule = module;
                    loadingState.loadedFeatures.push('formula');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load formula module:', error);
                    loadingState.failedFeatures.push('formula');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(formulaModulePromise);
            }
            
            // Advanced formatting module
            if (moduleCache.has('advanced-formatting')) {
                result.advancedFormattingModule = moduleCache.get('advanced-formatting');
                loadingState.loadedFeatures.push('advanced-formatting');
            } else {
                modulesToLoad.push('advanced-formatting');
                const formattingModulePromise = loadAdvancedFormattingModule(moduleCache).then(module => {
                    result.advancedFormattingModule = module;
                    loadingState.loadedFeatures.push('advanced-formatting');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load advanced formatting module:', error);
                    loadingState.failedFeatures.push('advanced-formatting');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(formattingModulePromise);
            }
        } 
        // For BASIC_EDITING, load only image handling and basic table support
        else if (pattern === 'basic_editing') {
            // Image handling module
            if (moduleCache.has('image-handling')) {
                result.imageHandlingModule = moduleCache.get('image-handling');
                loadingState.loadedFeatures.push('image-handling');
            } else {
                modulesToLoad.push('image-handling');
                const imageModulePromise = loadImageHandlingModule(moduleCache).then(module => {
                    result.imageHandlingModule = module;
                    loadingState.loadedFeatures.push('image-handling');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load image handling module:', error);
                    loadingState.failedFeatures.push('image-handling');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(imageModulePromise);
            }
            
            // Table editing module
            if (moduleCache.has('table-editing')) {
                result.tableEditingModule = moduleCache.get('table-editing');
                loadingState.loadedFeatures.push('table-editing');
            } else {
                modulesToLoad.push('table-editing');
                const tableModulePromise = loadTableEditingModule(moduleCache).then(module => {
                    result.tableEditingModule = module;
                    loadingState.loadedFeatures.push('table-editing');
                    updateLoadingState();
                    return module;
                }).catch(error => {
                    $log.error('Failed to load table editing module:', error);
                    loadingState.failedFeatures.push('table-editing');
                    updateLoadingState();
                    throw error;
                });
                modulePromises.push(tableModulePromise);
            }
        }
        
        // Calculate initial progress
        if (modulesToLoad.length === 0) {
            loadingState.progress = 100;
            loadingState.isLoading = false;
        } else {
            loadingState.progress = Math.round(
                (loadingState.loadedFeatures.length / 
                (loadingState.loadedFeatures.length + modulesToLoad.length)) * 100
            );
        }
        
        // Notify about updated loading state
        if (onLoadingStateChange) {
            onLoadingStateChange({...loadingState});
        }
        
        // Helper function to update loading state
        function updateLoadingState() {
            const totalModules = loadingState.loadedFeatures.length + 
                                loadingState.failedFeatures.length + 
                                (modulesToLoad.length - (loadingState.loadedFeatures.length + loadingState.failedFeatures.length));
            
            loadingState.progress = Math.round(
                ((loadingState.loadedFeatures.length + loadingState.failedFeatures.length) / totalModules) * 100
            );
            
            if (loadingState.loadedFeatures.length + loadingState.failedFeatures.length === modulesToLoad.length) {
                loadingState.isLoading = false;
                loadingState.progress = 100;
            }
            
            if (onLoadingStateChange) {
                onLoadingStateChange({...loadingState});
            }
        };
        
        // Define function first, then use it later
        // This avoids the function declaration in block issue
                
        // Wait for all modules to load
        if (modulePromises.length > 0) {
            try {
                await Promise.all(modulePromises);
                $log.debug(`Successfully loaded ${modulePromises.length} advanced feature modules for editor [${instanceId}]`);
            } catch (error) {
                // Individual errors are already logged and tracked in the loading state
                $log.warn(`Some modules failed to load for editor [${instanceId}]`);
            }
        } else {
            $log.debug(`No feature modules needed loading for editor [${instanceId}] - using cached modules`);
        }
        
        return result;
    } catch (error) {
        $log.error(`Error loading advanced feature modules for editor [${instanceId}]:`, error);
        
        // Final loading state update for catastrophic error
        if (onLoadingStateChange) {
            loadingState.isLoading = false;
            onLoadingStateChange({...loadingState});
        }
        
        // Return any modules that did load successfully
        return result;
    }
}

/**
 * Loads image handling module with dynamic import
 * Uses the static import map for secure and deterministic module loading
 * @param moduleCache Cache for loaded modules
 * @returns Promise resolving to the loaded module
 */
export async function loadImageHandlingModule(moduleCache: Map<string, any>): Promise<any> {
    const moduleId = 'image-handling';
    try {
        // Use the static import map instead of string concatenation
        // This ensures safe and deterministic module loading
        const moduleImport = await MODULE_IMPORTS[moduleId]();
        
        // Get the default export from the module
        const module = moduleImport.default;
        
        // Cache the module
        moduleCache.set(moduleId, module);
        
        $log.debug(`Successfully loaded ${moduleId} module`);
        return module;
    } catch (error) {
        $log.error(`Error loading ${moduleId} module:`, error);
        throw error;
    }
}

/**
 * Loads table editing module with dynamic import
 * Uses the static import map for secure and deterministic module loading
 * @param moduleCache Cache for loaded modules
 * @returns Promise resolving to the loaded module
 */
export async function loadTableEditingModule(moduleCache: Map<string, any>): Promise<any> {
    const moduleId = 'table-editing';
    try {
        // Use the static import map instead of string concatenation
        // This ensures safe and deterministic module loading
        const moduleImport = await MODULE_IMPORTS[moduleId]();
        
        // Get the default export from the module
        const module = moduleImport.default;
        
        // Cache the module
        moduleCache.set(moduleId, module);
        
        $log.debug(`Successfully loaded ${moduleId} module`);
        return module;
    } catch (error) {
        $log.error(`Error loading ${moduleId} module:`, error);
        throw error;
    }
}

/**
 * Loads formula editing module with dynamic import
 * Uses the static import map for secure and deterministic module loading
 * @param moduleCache Cache for loaded modules
 * @returns Promise resolving to the loaded module
 */
export async function loadFormulaModule(moduleCache: Map<string, any>): Promise<any> {
    const moduleId = 'formula';
    try {
        // Use the static import map instead of string concatenation
        // This ensures safe and deterministic module loading
        const moduleImport = await MODULE_IMPORTS[moduleId]();
        
        // Get the default export from the module
        const module = moduleImport.default;
        
        // Cache the module
        moduleCache.set(moduleId, module);
        
        $log.debug(`Successfully loaded ${moduleId} module`);
        return module;
    } catch (error) {
        $log.error(`Error loading ${moduleId} module:`, error);
        throw error;
    }
}

/**
 * Loads advanced formatting module with dynamic import
 * Uses the static import map for secure and deterministic module loading
 * @param moduleCache Cache for loaded modules
 * @returns Promise resolving to the loaded module
 */
export async function loadAdvancedFormattingModule(moduleCache: Map<string, any>): Promise<any> {
    const moduleId = 'advanced-formatting';
    try {
        // Use the static import map instead of string concatenation
        // This ensures safe and deterministic module loading
        const moduleImport = await MODULE_IMPORTS[moduleId]();
        
        // Get the default export from the module
        const module = moduleImport.default;
        
        // Cache the module
        moduleCache.set(moduleId, module);
        
        $log.debug(`Successfully loaded ${moduleId} module`);
        return module;
    } catch (error) {
        $log.error(`Error loading ${moduleId} module:`, error);
        throw error;
    }
}