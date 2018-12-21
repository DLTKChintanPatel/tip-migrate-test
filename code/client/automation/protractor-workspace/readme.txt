How to Run Automation Tests With Protractor
-------------------------------------------


----------------------------------------------------------------------------------------------
Quick Start
----------------------------------------------------------------------------------------------
- Install Protractor GLOBALLY:
	npm install protractor -g
- This automatically installs Selenium webdriver allowing you to start it from any directory (the directory you start selenium in does not matter)
- Run: 
	webdriver-manager update
	webdriver-manager start
- Ensure it says: "Selenium Server is up and running on port 4444"
- In separate terminal navigate to automation folder:
	cd C:\TipGit\iframe\automation
- Run following command including any test suites you want to run separated by commas:
	protractor conf.js --suite login,pmr
----------------------------------------------------------------------------------------------




----------------------------------------------------------------------------------------------
Detailed Instructions
----------------------------------------------------------------------------------------------

	Selenium Server
----------------------------------------------------------------------------------------------
First you must ensure you have Selenium webdriver installed!
Then in one terminal, run following commands (--ie only needed once I fix the IE bug mentioned below):
	webdriver-manager update
	webdriver-manager update --ie
	webdriver-manager start

Once it gets to the point where it says something like:
----------------------------------------------------------------------------------------------
15:18:21.245 INFO [SeleniumServer.boot] - Selenium Server is up and running on port 4444
----------------------------------------------------------------------------------------------

Then you are good to go. Make sure the Protractor conf.js file is pointed to the right port for the Selenium server (I left these at their default values, so this shouldn't be an issue):

---------------------------------------------------------------------------------
	seleniumAddress: 'http://localhost:4444/wd/hub',
---------------------------------------------------------------------------------



	Protractor
----------------------------------------------------------------------------------------------
From a command-line prompt/terminal, navigate to folder containing the protractor configuration file you would like to use.

If using our standard directory structure, the conf.js file is in the automation folder you loaded this readme from:
	cd C:\TipGit\iframe\automation

To actually run some tests, you use:
	protractor conf.js

WARNING: The above command will run ALL tests listed in the conf.js file. If you want to run only a specific set of tests, use:
	protractor conf.js --suite login,sec,pmr

To check the name of the suite and which tests (or "specs"/specifications) it includes, look in the conf.js file for this section:

---------------------------------------------------------------------------------
	suites: {
		login: 'tests/e2e/login.spec.js',
		topMenu: 'tests/e2e/topMenu.spec.js',
		api: 'tests/e2e/api.spec.js',
		sec: ['tests/sec/owaspA2-2017.js','tests/sec/owaspA6-2017.js'],
		pmr: 'tests/e2e/processMonthlyResults.spec.js',
		temp: 'tests/e2e/temp.spec.js'
	},
---------------------------------------------------------------------------------
	
The JSON key is the suite name you use in the above command. To use multiple, as in the above example, just separate suite names by commas.

To run just a single spec file (if you want to for some reason) you can either change the 'temp' suite to include only it like I do during testing of my tests, or just run:
	protractor conf.js tests/e2e/login.spec.js


Different Browsers:
--------------------

Right now, these tests can only run in FireFox and Chrome due to a bug I am unable to get around in Internet Explorer that is caused by going from the non-Angular login page, to the Angular application.

To change which browser (or browsers) you want to run tests in, either comment/uncomment the appropriate ones in this section of conf.js:

---------------------------------------------------------------------------------
	multiCapabilities: [
		/*{browserName: 'firefox'},*/
		{browserName: 'chrome'}/*,
		{browserName: 'internet explorer'}/*,
		{browserName: 'safari'}*/
	],
---------------------------------------------------------------------------------

Technically Protractor supports Safari, though Apple doesn't even support it anymore, so it will only be installed and tested if deemed necessary later on.



Parameters and Options:
------------------------
If you want to change any of the parameters in the conf.js file from this section for only one test run, rather than modifying the conf.js file permanently, you can run the below command:

---------------------------------------------------------------------------------
params: {
		//Local Dev Environment:
			//baseUrl: 'http://localhost:3000/',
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
		...
---------------------------------------------------------------------------------

To change the baseUrl for example, for only one test run temporarily:
	protractor conf.js --suite login --params.baseUrl 'http://new.url.here' --params.login.user 'other' --params.login.password 'other'

To run only a single spec file instead of a whole test suite use the following:
	protractor conf.js --specs path/to/spec/file.spec.js
	protractor conf.js --specs tests/e2e/processMonthlyResults/test-parameters/AUTO-PMR-022.spec.js



	Reports
----------------------------------------------------------------------------------------------
Reports will be automatically created and saved in the automation folder using the following structure:
	automation/reports/[browser name]/[date@time]/report.html
Like:
	automation/reports/chrome/20180608@1420/report.html