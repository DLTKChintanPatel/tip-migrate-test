// Generated using webpack-cli https://github.com/webpack/webpack-cli

const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

const isProduction = process.env.NODE_ENV == 'production';
const stylesHandler = 'style-loader';


const config = {
    context: __dirname + "/src/sm_client",
    entry: './bootstrap.ts',
    output: {
        path: path.resolve(__dirname, 'src/sm_client'),
        filename: 'bundle.js',
    },
    devServer: {
        open: ["http://localhost:3000/login.html"],
        host: 'localhost',
        port: 3000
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
            //     loader: 'ts-loader',
            //     exclude: ['/node_modules/'],
            // },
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
                test: /\.js|ts$/,
                exclude: /(node_modules)|(\.json)/,
                use: [{
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            ['@babel/preset-typescript', { allowNamespaces: true }]
                        ]
                    }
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
        extensions: ['.tsx', '.ts', '.js', '.json', '.scss'],
        alias: {
            hlog: path.resolve(__dirname, "src/sm_client/scripts/hiram-logger.js"),
            "jquery/globalize": path.resolve(__dirname, "src/sm_client/scripts/globalize.js"),
            "angular-ui-bootstrap": path.resolve(__dirname, "src/sm_client/scripts/ui-bootstrap-tpls.min.js"),
        },
        fallback: {
            net: false
        }
    }
};

module.exports = () => {
    if (isProduction) {
        config.mode = 'production';
    } else {
        config.mode = 'development';
    }
    return config;
};
