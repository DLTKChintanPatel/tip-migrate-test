// LINT_TAG 5BAADD47B0608ECC5A986231700442A488AB548FBE7F46A14CE10399B9F42DF
// conf.js
let SpecReporter = require('jasmine-spec-reporter').SpecReporter;
var HtmlReporter = require('protractor-beautiful-reporter');
var path = require('path');
// __dirname is a NodeJS keyword(?) that retuns a path of this particular config file
// assuming that protractor.conf.js is in the root of the project
var basePath = __dirname + '/';

exports.config = {
	framework: 'jasmine',
	seleniumAddress: 'http://localhost:4444/wd/hub',
	params: {
		//Local Dev Environment:
			//host: 'http://localhost:3000/',
			//baseUrl: 'http://localhost:3000/',
		//Local User Environment:
			host: 'http://localhost:8080/',
			baseUrl: 'http://localhost:8080/TipQAWeb/views/',
		//Test Server(s):
			//Oracle Business Unit:
				// host: 'http://10.0.1.113:8080/',
				// baseUrl: 'http://10.0.1.113:8080/TipQAWeb/sqm/',
			//MS-SQL Business Unit:
				//host: 'http://webimpl:8080/',
				//baseUrl: 'http://webimpl:8080/TipQAWeb/sqm/',
		appUrl: 'index.spa.html#!/app/',
		appTitle: 'TIPWEB',
		login: {
			user: 'admin',
			password: 'admin'
		},
		businessUnit: 'ORA',
		database: {
			type: 'oracle',
			user: 'test_710',
			password: 'test_710',
			server: 'ora12cr2-dt',
			connectString: "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=ora12cr2-dt)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SID=ORA12CR2)))",
			poolConnectString: "ora12cR2-dt.TIPTECH.COM",
			//TODO pull data from TNSNAMES.ORA instead of using this parameter:
			oracleConfig: {
				user: "test_710",
				password: "test_710",
				connectString : "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=ora12cr2-dt)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SID=ORA12CR2)))"
			}
		}
	},
	//For individual specs run 'protractor conf.js login.spec.js'
	//For suites run 'protractor conf.js --suite login,api'
	suites: {
		autobuild: 'tests/e2e/*/*.spec.js',
		login: 'tests/e2e/login/*.spec.js',
		topMenu: 'tests/e2e/topMenu.spec.js',
		api: 'tests/e2e/login/api.spec.js',
		sec: 'tests/sec/*.spec.js',
		pmr: 'tests/e2e/processMonthlyResults/*.spec.js',
		temp: 'tests/temp.spec.js',
		sperf: 'tests/SQM_WEB_RELEASES/WEB_RELEASE_I/SQM_SupplierPerformance/*/*.spec.js'
	},
	multiCapabilities: [
		/*{browserName: 'firefox'},*/
		{browserName: 'chrome'}/*,
		{browserName: 'internet explorer'}/*,
		{browserName: 'safari'}*/
	],
	//I set the timeout below to 15 minutes because running these specs on VMs or through VPN can take a *really* long time.
	allScriptsTimeout: (15*60*1000),
	jasmineNodeOpts: {
		stopSpecOnExpectationFailure: true,
		defaultTimeoutInterval: (15*60*1000),
		print: function() {}
	},
	onPrepare: function() {
		global.until = protractor.ExpectedConditions;
		global.since = require('jasmine2-custom-message');
		global.using = require('jasmine-data-provider');

		//Found below solution to relative paths and require statements in Specs from:
		//https://stackoverflow.com/questions/31491952/using-require-with-relative-paths
		global.requirePO = function(relativePath) {
			return require(basePath + 'page-objects/' + relativePath + '.js');
		};

		global.requireHelper = function(relativePath) {
			return require(basePath + 'tools/' + relativePath + '.js');
		};

		global.loginPage = requirePO('LoginPage');
		global.sideMenu = requirePO('SideMenu');
		global.topMenu = requirePO('TopMenu');
		global.go = requireHelper('Navigation');


		browser.manage().window().maximize();
		var currentDate = new Date(),
		//The '0' + and .slice(-2) is to add leading zeroes to everything and then cut it down to only the final two characters.
		minute = ('0' + currentDate.getMinutes()).slice(-2),
		hour = ('0' + currentDate.getHours()).slice(-2),
		day = ('0' + currentDate.getDate()).slice(-2),
		month = ('0' + (currentDate.getMonth() + 1)).slice(-2),
		year = currentDate.getFullYear();
		var timestamp = (year + month + day + '@' + hour + minute);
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
				return path.join(timestamp, capabilities.get('browserName'));
			}
			//Uncomment below line if you want it to overwrite the base directory with every run, deleting any old logs
			// , preserveBaseDirectory: false
		}).getJasmine2Reporter());
	}
}
