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
    entry: {
        polyfills: './polyfills.ts',
        main: './bootstrap.ts'
    },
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
            // jitMode: true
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
                  'css-loader',
                  // Compiles Sass to CSS
                  'sass-loader',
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
            "angular-ui-bootstrap": path.resolve(__dirname, "src/sm_client/scripts/ui-bootstrap-tpls.min.js"),
			'@sm_client_app': path.resolve(__dirname, 'src/sm_client/app/'),
        },
        fallback: {
            net: false
        }
    }
};

module.exports = async () => {
    if (isProduction) {
        config.mode = 'production';
    } else {
        config.mode = 'development';
    }
    const LinkerPlugin = await import('@angular/compiler-cli/linker/babel', module)
    config.module.rules.push({
        test: /\.m?js/,
        exclude: /\.json/,
        loader: 'babel-loader',
        options: {
            compact: false,
            plugins: [LinkerPlugin.default]
        },
        resolve: {
            fullySpecified: false
        }
    })
    return config;
};
