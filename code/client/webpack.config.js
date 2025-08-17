// Custom webpack configuration for Angular CLI
// This extends the default Angular configuration with fixes for:
// 1. html-loader treating image src as webpack modules
// 2. SCSS loader chain returning empty strings
// 3. Asset handling for static files

const path = require('path');

module.exports = (config, options) => {
    // Ensure we're working with the Angular config
    if (!config.module) {
        config.module = { rules: [] };
    }

    // Fix html-loader configuration to prevent treating image src attributes as webpack modules
    const htmlRule = config.module.rules.find(rule => 
        rule.test && rule.test.toString().includes('html')
    );
    
    if (htmlRule) {
        // Update html-loader options
        if (typeof htmlRule.use === 'string') {
            htmlRule.use = {
                loader: htmlRule.use,
                options: {
                    sources: {
                        list: [
                            {
                                tag: "img",
                                attribute: "src",
                                type: "src",
                                filter: (tag, attribute, attributes, resourcePath) => {
                                    const src = attributes.src;
                                    // Don't process relative paths as webpack modules
                                    return !src || !(src.startsWith('../images/') || 
                                                   src.startsWith('images/') || 
                                                   src.startsWith('./images/') || 
                                                   src.startsWith('assets/'));
                                }
                            }
                        ]
                    },
                    minimize: false,
                    esModule: false
                }
            };
        }
    }

    // Fix SCSS loader configuration to prevent empty strings
    const scssRules = config.module.rules.filter(rule => 
        rule.test && rule.test.toString().includes('scss')
    );
    
    scssRules.forEach(rule => {
        if (rule.use && Array.isArray(rule.use)) {
            rule.use.forEach(loader => {
                if (loader.loader === 'css-loader' || (typeof loader === 'object' && loader.loader === 'css-loader')) {
                    if (!loader.options) loader.options = {};
                    loader.options.esModule = false;
                    loader.options.url = {
                        filter: (url) => {
                            // Don't process relative font/image URLs as webpack modules
                            return !url.startsWith('../fonts/') && 
                                   !url.startsWith('../images/') && 
                                   !url.startsWith('./fonts/') && 
                                   !url.startsWith('./images/');
                        }
                    };
                }
                
                if (loader.loader === 'style-loader' || (typeof loader === 'object' && loader.loader === 'style-loader')) {
                    if (!loader.options) loader.options = {};
                    loader.options.esModule = false;
                }
                
                if (loader.loader === 'sass-loader' || (typeof loader === 'object' && loader.loader === 'sass-loader')) {
                    if (!loader.options) loader.options = {};
                    if (!loader.options.sassOptions) loader.options.sassOptions = {};
                    loader.options.sassOptions.includePaths = ['src/sm_client'];
                    loader.options.sassOptions.quietDeps = true;
                }
            });
        }
    });

    // Optimize for large codebase performance
    if (config.cache) {
        config.cache = {
            type: 'filesystem',
            buildDependencies: {
                config: [__filename]
            }
        };
    }

    // Add memory and performance optimizations
    if (options.configuration === 'production') {
        config.stats = {
            assets: false,
            modules: false,
            children: false,
            chunks: false,
            chunkModules: false,
            entrypoints: false,
            warnings: false,
        };
        
        // Production optimizations
        if (!config.optimization) config.optimization = {};
        config.optimization.usedExports = true;
        config.optimization.sideEffects = false;
    }

    return config;
};