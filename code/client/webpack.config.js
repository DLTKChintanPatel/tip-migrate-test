// Generated using webpack-cli https://github.com/webpack/webpack-cli

const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const ngtools = require('@ngtools/webpack');

const isProduction = process.env.NODE_ENV == 'production';
const stylesHandler = 'style-loader';

const config = {
    context: __dirname + "/src/sm_client",
    entry: './main.ts',
    output: {
        path: path.resolve(__dirname, 'src/sm_client'),
        filename: '[name].js',
    },
    devtool: "source-map",
    devServer: {
        open: ["http://localhost:3000/login.html"],
        host: 'localhost',
        port: 3000,
        historyApiFallback: true
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "index.spa.html",
            filename: "index.spa.html",
        }),
        new CopyPlugin({
            patterns: [
                {from: "login.html", to: "login.html"},
                {from: "assets", to: "assets"},
                {from: "fonts", to: "fonts"},
                {from: "images", to: "images"},
                {from: "scripts", to: "scripts"},
                {from: "styles", to: "styles"},
                {from: "clock_assets", to: "clock_assets"},
            ]
        }),
        new ngtools.AngularWebpackPlugin({
            tsConfigPath: './tsconfig.json',
            // Optimize for large codebases with 12k+ TypeScript files
            directTemplateLoading: false,
            compilerOptions: {
                preserveSymlinks: false,
                disableTypeScriptVersionCheck: true,
            },
            // Fix LinkerPlugin hanging issue - disable problematic linker options
            inlineStyleFileExtension: 'scss',
            substitutions: {},
            fileReplacements: {},
            // Disable experimental features that cause hanging
            jitMode: false,
            emitClassMetadata: false,
            emitNgModuleScope: false
        })
        // Add your plugins here
        // Learn more about plugins from https://webpack.js.org/configuration/plugins/
    ],
    module: {
        rules: [
            {
                test: /\.html$/i,
                loader: "html-loader",
            },
            // {
            //     test: /\.(ts|tsx)$/i,
            //     exclude: /(node_modules)|(\.json)/,
            //     use: [{
            //         loader: 'ts-loader',
            //         options: {
            //             configFile: "tsconfig.json"
            //         }
            //     }]
            // },
            {
                test: /\.ts$/,
                loader: '@ngtools/webpack'
            },
            {
                test: /\.css$/i,
                use: [
                    stylesHandler,
                    { 
                        loader: 'css-loader'
                    }
                ],
            },
            {
                test: /\.js$/,
                exclude: /(node_modules)|(\.json)/,
                use: [{
                    loader: 'babel-loader',
                    // options: {
                    //     plugins: [
                    //         // "babel-plugin-transform-typescript-metadata",
                    //         [
                    //             "@babel/plugin-proposal-decorators",
                    //             {
                    //               "legacy": true
                    //             }
                    //         ],
                    //         "@babel/plugin-proposal-class-properties"
                    //     ],
                    //     presets: [  
                    //         ['@babel/preset-typescript', { allowNamespaces: true}]
                    //     ]
                    // }
                }]
            },
            {
                test: /\.s[ac]ss$/i,
                use: [
                  // Creates `style` nodes from JS strings
                  'style-loader',
                  // Translates CSS into CommonJS
                  {
                    loader: 'css-loader',
                    options: {
                      sourceMap: false
                    }
                  },
                  // Compiles Sass to CSS
                  {
                    loader: 'sass-loader',
                    options: {
                      sourceMap: false,
                      sassOptions: {
                        quietDeps: true
                      }
                    }
                  }
                ],
            },
            // {
            //     test: /\.s[ac]ss$/i,
            //     use: [stylesHandler, 'css-loader', 'sass-loader'],
            // },
            // {
            //     test: /\.(eot|svg|ttf|woff|woff2|png|jpg|gif)$/i,
            //     type: 'asset',
            // },

            // Add your rules for custom modules here
            // Learn more about loaders from https://webpack.js.org/loaders/
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js', '.json', '.scss', '.mjs'],
        alias: {
            hlog: path.resolve(__dirname, "src/sm_client/scripts/hiram-logger.js"),
            "jquery/globalize": path.resolve(__dirname, "src/sm_client/scripts/globalize.js"),
        },
        fallback: {
            net: false
        },
        // Performance optimization for large codebases
        symlinks: false,
        cacheWithContext: false
    },
    // Disable caching to fix hanging issues
    cache: {
        type: 'memory'
    },
    // Improve build performance
    snapshot: {
        managedPaths: [path.resolve(__dirname, 'node_modules')],
        immutablePaths: [],
        buildDependencies: {
            hash: true,
            timestamp: true
        }
    }
};

module.exports = () => {
    if (isProduction) {
        config.mode = 'production';
        
        // Add production-specific optimizations
        config.optimization = {
            splitChunks: {
                chunks: 'all',
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendors',
                        chunks: 'all',
                        maxSize: 1024 * 1024 * 2, // 2MB chunks
                    },
                    common: {
                        minChunks: 2,
                        chunks: 'all',
                        name: 'common',
                        enforce: true,
                        maxSize: 1024 * 1024 * 1, // 1MB chunks
                    }
                }
            },
            usedExports: true,
            sideEffects: false,
        };
        
        // Memory optimization for large codebases
        config.stats = {
            assets: false,
            modules: false,
            children: false,
        };
    } else {
        config.mode = 'development';
    }
    
    // Simplified LinkerPlugin configuration - remove problematic async import
    // Angular 20 with @ngtools/webpack should handle linker automatically
    // No need for manual LinkerPlugin configuration which was causing hangs
    
    return config;
};
