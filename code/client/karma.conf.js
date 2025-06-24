// Karma configuration
// Generated on Mon Jun 23 2025 07:49:38 GMT-0400 (Eastern Daylight Time)

const path = require('path'); // Required for resolving paths, e.g., for webpack aliases and coverage dir

module.exports = function (config) {
	config.set({

		// base path that will be used to resolve all patterns (eg. files, exclude)
		basePath: '',


		// frameworks to use
		// available frameworks: https://www.npmjs.com/search?q=keywords:karma-adapter
		frameworks: ['jasmine'],

		plugins: [
			require('karma-jasmine'),
			require('karma-chrome-launcher'),
			require('karma-jasmine-html-reporter'),
			require('karma-webpack'),
			require('karma-sourcemap-loader'),
			// Add any other plugins like karma-coverage-istanbul-reporter if needed
		],


		// list of files / patterns to load in the browser
		files: [
			{ pattern: 'src/sm_client/test.ts', watched: false }
		],


		// list of files / patterns to exclude
		exclude: [
		],


		// preprocess matching files before serving them to the browser
		// available preprocessors: https://www.npmjs.com/search?q=keywords:karma-preprocessor
		preprocessors: {
			'src/sm_client/test.ts': ['webpack', 'sourcemap']
		},


		client: {
			jasmine: {
				// you can add configuration options for Jasmine here
				// the available options are listed at https://jasmine.github.io/api/edge/Configuration.html
				defaultTimeoutInterval: 50000 // Increase timeout if tests are slow
			},
			clearContext: false // leave Jasmine Spec Runner output visible in browser
		},


		jasmineHtmlReporter: {
			suppressAll: true // Removes the duplicated suites to show only the failures
		},


		// test results reporter to use
		// possible values: 'dots', 'progress'
		// available reporters: https://www.npmjs.com/search?q=keywords:karma-reporter
		reporters: ['progress', 'kjhtml'],


		// web server port
		port: 9876,


		// enable / disable colors in the output (reporters and logs)
		colors: true,


		// level of logging
		// possible values: config.LOG_DISABLE || config.LOG_ERROR || config.LOG_WARN || config.LOG_INFO || config.LOG_DEBUG
		logLevel: config.LOG_INFO,


		// enable / disable watching file and executing tests whenever any file changes
		autoWatch: true,


		// start these browsers
		// available browser launchers: https://www.npmjs.com/search?q=keywords:karma-launcher
		browsers: ['Chrome'],


		// Continuous Integration mode
		// if true, Karma captures browsers, runs the tests and exits
		singleRun: false,


		// WEBPACK CONFIGURATION: This section tells karma-webpack how to build your test bundle.
		// This is vital for transpiling TypeScript and resolving modules.
		webpack: {
			mode: 'development', // 'development' for faster builds, 'production' for optimized
			resolve: {
				extensions: ['.ts', '.js'], // Enable importing .ts and .js files without extensions
				// If you use path aliases in your tsconfig.json (e.g., @app, @core),
				// you MUST mirror them here so webpack can resolve them during tests.
				alias: {
					'@sm_client_app': path.resolve(__dirname, 'src/sm_client/app/'),
					"hlog": path.resolve(__dirname, "src/sm_client/scripts/hiram-logger.js"),
					"jquery/globalize": path.resolve(__dirname, "src/sm_client/scripts/globalize.js"),
					"angular-ui-bootstrap": path.resolve(__dirname, "src/sm_client/scripts/ui-bootstrap-tpls.min.js")
					// Add any other aliases you have from your tsconfig.json 'paths' here.
				}
			},
			module: {
				rules: [
					{
						test: /\.ts$/, // Apply this rule to .ts files
						loader: 'ts-loader', // Use ts-loader to transpile TypeScript
						options: {
							// Crucial: Tell ts-loader to use your test-specific TypeScript config
							configFile: 'tsconfig.spec.json'
						},
						exclude: /node_modules/ // Don't transpile node_modules
					},
					// Add other loaders if your tests depend on specific file types, e.g., for styles:
					// {
					//   test: /\.css$/,
					//   use: ['style-loader', 'css-loader'] // For global CSS
					// },
					// {
					//   test: /\.scss$/,
					//   use: ['raw-loader', 'sass-loader'], // For component styles (if not using Angular's direct handling)
					// },
					// For HTML templates in component tests (if not handled by Angular TestBed implicitly)
					// {
					//   test: /\.html$/,
					//   loader: 'html-loader'
					// }
				]
			},
			// Enable sourcemaps for debugging tests in the browser
			devtool: 'inline-source-map', // Or 'eval-source-map' for faster re-builds
			// Some polyfills might need the Node.js `global` object or `process` shims
			// node: {
			//   global: true, // If libraries expect global object
			//   process: true // If libraries expect process object, though often handled by polyfills.ts
			// }
		},


		// Concurrency level
		// how many browser instances should be started simultaneously
		concurrency: Infinity,

		customLaunchers: {
			ChromeHeadlessCI: {
				base: 'ChromeHeadless',
				flags: ['--no-sandbox', '--disable-gpu']
			}
		},

	})
}
