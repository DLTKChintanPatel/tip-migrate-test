// Simplified webpack config to resolve hanging build issues
const path = require('path');

module.exports = (config) => {
    // Minimal modifications to avoid hanging
    config.resolve = config.resolve || {};
    config.resolve.alias = config.resolve.alias || {};
    
    // Add necessary aliases
    config.resolve.alias.hlog = path.resolve(__dirname, "src/sm_client/scripts/hiram-logger.js");
    config.resolve.alias["jquery/globalize"] = path.resolve(__dirname, "src/sm_client/scripts/globalize.js");
    
    // Fallbacks for node modules not available in browser
    config.resolve.fallback = config.resolve.fallback || {};
    config.resolve.fallback.net = false;
    
    // Performance optimizations for large codebases
    config.resolve.symlinks = false;
    config.resolve.cacheWithContext = false;
    
    // Enable filesystem caching for faster rebuilds
    config.cache = {
        type: 'filesystem',
        buildDependencies: {
            config: [__filename]
        }
    };
    
    return config;
};