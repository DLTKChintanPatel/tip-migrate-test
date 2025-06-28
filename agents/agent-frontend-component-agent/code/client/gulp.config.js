// LINT_TAG 50703F25E5ECAE1EB4A62A0F460FFA4DBC2D5C0D19BC5A514F2F7DB538E081EE
/* eslint-disable */
    'use strict';

    var path        = require('path');
    var gutil       = require('gulp-util');

    module.exports = function() {

    var client = './src/client/';
    var server = './src/server/';
    var clientApp = client + 'app/';
    var report = './report/';
    var root = './src/client';
    var specRunnerFile = 'specs.html';
    var temp = './.tmp/';

   // var wiredep = require('wiredep');
   // var bowerFiles = wiredep({devDependencies: true})['js'];
   /* var bower = {
        json: require('./bower.json'),
        directory: './bower_components/',
        ignorePath: '../..'
    };*/
    var nodeModules = 'node_modules';

    var config = {
        /**
         * File paths
         */
        // all javascript that we want to vet
        alljs: [
            './src/**/*.js',
            './*.js'
        ],
        build: './build/',
        client: client,
        //css: temp + 'styles.css',
        //fonts: bower.directory + 'font-awesome/fonts/**/*.*',

        html: client + '**/*.html',
        htmltemplates: clientApp + '**/*.html',
        images: client + 'images/**/*.*',
        index: client + 'iframe.html',
        // app js, with no specs
        js: [
            clientApp + '**/*.module.js',
            clientApp + '**/*.js',
            '!' + clientApp + '**/*.spec.js'
        ],
        jsOrder: [
            '**/app.module.js',
            '**/*.module.js',
            '**/*.js'
        ],
        less: client + 'styles/styles.less',
        report: report,
        root: root,
        server: server,
        source: 'src/',

        temp: temp,

        /**
         * optimized files
         */
        optimized: {
            app: 'app.js',
            lib: 'lib.js'
        },


        /**
         * browser sync
         */
        browserReloadDelay: 1000,

        /**
         * template cache
         */
        templateCache: {
            file: 'templates.js',
            options: {
                module: 'app.core',
                root: 'app/',
                standalone: false
            }
        },

        /**
         * Bower and NPM files
         */
     //   bower: bower,
        packages: [
            './package.json'
        //    './bower.json'
        ],

        /**
         * specs.html, our HTML spec runner
         */
        specRunner: client + specRunnerFile,
        specRunnerFile: specRunnerFile,


        specs: [clientApp + '**/*.spec.js'],
	
	devSsl: {
	    key: 'server.key',
	    crt: 'server.crt'
	},

        /**
         * Node settings
         */
        nodeServer: server + 'app.js',
        defaultPort: '8001'
    };



    
    return config;

    ////////////////

    
};



