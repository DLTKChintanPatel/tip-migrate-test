'use strict';
var testId = 'AUTO-PMR-208';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var qualitative = require(path.pos + 'ProcessMonthlyResults/Qualitative.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The application shall populate the process monthly results qualitative analysis tab with all the Supplier Master user defined QMI data for each supplier being rated for the period.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1158'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
			processMonthlyResults.qualitativeTab.click();
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}