// Custom webpack configuration for Angular 20 with @angular-builders/custom-webpack

const path = require('path');
const webpack = require('webpack');

module.exports = async (config, options) => {
    const isProduction = options.configuration === 'production';
    
    // Add custom resolve aliases
    config.resolve.alias = {
        ...config.resolve.alias,
        hlog: path.resolve(__dirname, "src/sm_client/scripts/hiram-logger.js"),
        "jquery/globalize": path.resolve(__dirname, "src/sm_client/scripts/globalize.js"),
        "angular-ui-bootstrap": path.resolve(__dirname, "src/sm_client/scripts/ui-bootstrap-tpls.min.js")
    };

    // Add fallback for Node.js modules
    config.resolve.fallback = {
        ...config.resolve.fallback,
        net: false
    };

    // Configure babel-loader for Angular linker plugin compatibility
    const LinkerPlugin = await import('@angular/compiler-cli/linker/babel');
    const babelRule = {
        test: /\.m?js$/,
        exclude: /\.json$/,
        use: {
            loader: 'babel-loader',
            options: {
                compact: false,
                plugins: [
                    LinkerPlugin.default
                ]
            }
        },
        resolve: {
            fullySpecified: false
        }
    };

    // Add babel rule to handle Angular linker
    config.module.rules.push(babelRule);

    // Configure dev server for development mode
    if (!isProduction) {
        config.devServer = {
            ...config.devServer,
            open: ["http://localhost:3000/login.html"],
            host: 'localhost',
            port: 3000,
            historyApiFallback: true
        };
    }

    return config;
};
