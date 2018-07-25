'use strict';
var testId = 'AUTO-PMR-003';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var em = require(path.pos + 'Modals/ErrorModal.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');


try{
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'No error messages display when calculating monthly results for supplier 1013, month 4, year 2018.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['None'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            since('The Error Modal is displayed when it should not be on screen.').expect(em.scope.isPresent()).toBe(false);
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}