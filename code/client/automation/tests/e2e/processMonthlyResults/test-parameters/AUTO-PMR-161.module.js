'use strict';
var testId = 'AUTO-PMR-161';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display total number of quantity early.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1156'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
			processMonthlyResults.poDeliveryTab.click();
            since('The poDelivery.earlyPiecesField is not present.').expect(poDelivery.earlyPiecesField.isPresent()).toBe(true);
            since('The value of the poDelivery.earlyPiecesField field is falsy.').expect(poDelivery.earlyPiecesField.getAttribute('value')).toBeTruthy();
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}