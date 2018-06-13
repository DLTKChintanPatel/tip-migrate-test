// conf.js
let SpecReporter = require('jasmine-spec-reporter').SpecReporter;
var HtmlReporter = require('protractor-beautiful-reporter');
var path = require('path');

exports.config = {
	framework: 'jasmine',
	seleniumAddress: 'http://localhost:4444/wd/hub',
	params: {
		//Local Dev Environment:
			//baseUrl: 'http://localhost:3000/',
		//Local User Environment:
			//baseUrl: ???
		//Test Server(s):
			//Oracle Business Unit:
			baseUrl: 'http://10.0.1.113:8080/TipQAWeb/sqm/',
			//MS-SQL Business Unit:
			//baseUrl: http://webimpl:8080/TipQAWeb/sqm/
		appUrl: 'index.spa.html#!/app/',
		appTitle: 'TIPSQM',
		login: {
			user: 'admin',
			password: 'admin'
		},
		//TODO pull data from TNSNAMES.ORA instead of using this parameter:
		oracleConfig: {
			user: "test_710",
			password: "test_710",
			connectString : "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=ora12cr2-dt)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SID=ORA12CR2)))"
		}
	},
	//For individual specs run 'protractor conf.js login.spec.js'
	//For suites run 'protractor conf.js --suite login,api'
	suites: {
		login: 'tests/e2e/login.spec.js',
		topMenu: 'tests/e2e/topMenu.spec.js',
		api: 'tests/e2e/api.spec.js',
		sec: [/*'tests/sec/owaspA2-2017.js',*/'tests/sec/owaspA6-2017.js'],
		pmr: 'tests/e2e/processMonthlyResults.spec.js',
		temp: 'tests/e2e/temp.spec.js'
	},
	multiCapabilities: [
		/*{browserName: 'firefox'},*/
		{browserName: 'chrome'}/*,
		{browserName: 'internet explorer'}/*,
		{browserName: 'safari'}*/
	],
	//I set the timeout below to 2 minutes because sometimes loading the main app for the first time can take a *very* long time. Adjust accordingly!
	allScriptsTimeout: 120000,
	jasmineNodeOpts: {
		defaultTimeoutInterval: 120000,
		print: function() {}
	},
	onPrepare: function() {
		browser.manage().window().maximize();
		// console.log("Browser name: " + browser.browserName);
		//Below line causes much better output in the console while running a test:
		jasmine.getEnv().addReporter(new SpecReporter({
			displayFailuresSummary: true,
			displayFailuredSpec: true,
			displaySuiteNumber: true,
			displaySpecDuration: true
		}));
		// Below adds a screenshot reporter and store screenshots (and HTML report) to `/tmp/screenshots`:
		jasmine.getEnv().addReporter(new HtmlReporter({
			baseDirectory: 'reports'
			, screenshotsSubfolder: 'images'
			, jsonsSubfolder: 'jsons'
			, pathBuilder: function pathBuilder(spec, descriptions, results, capabilities) {
				// Return '<browser>/<specname>' as path for screenshots:
				// Example: 'firefox/list-should work'.
				var currentDate = new Date(),
					minute = currentDate.getMinutes(),
					hour = currentDate.getHours(),
					day = ('0' + currentDate.getDate()).slice(-2),
					month = ('0' + (currentDate.getMonth() + 1)).slice(-2),
					year = currentDate.getFullYear();
				return path.join(capabilities.get('browserName'), year + month + day + '@' + hour + minute, descriptions.join('-'));
			}
			//Uncomment below line if you want it to overwrite the base directory with every run, deleting any old logs
			// , preserveBaseDirectory: false
		}).getJasmine2Reporter());
	}
}
