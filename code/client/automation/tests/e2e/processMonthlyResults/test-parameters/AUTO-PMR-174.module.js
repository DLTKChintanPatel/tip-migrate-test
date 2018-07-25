'use strict';
var testId = 'AUTO-PMR-174';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display number of pieces rated.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1159'],
        runTest: function() {
            //This test ensures that the Received Pieces and Received Lots fields exist, and hold a numerical value after clicking calculate.
            //See ??? to verify accuracy of the values displayed.
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.nonconformanceTab.click();
            var fieldStr = 'nonconformance.piecesRatedField';
            since(fieldStr + ' does not exist.').expect(nonconformance.piecesRatedField.isPresent()).toBe(true);
            nonconformance.piecesRatedField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}