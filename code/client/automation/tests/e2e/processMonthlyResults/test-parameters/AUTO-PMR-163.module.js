'use strict';
var testId = 'AUTO-PMR-163';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var poDelivery = require('../../../../page-objects/ProcessMonthlyResults/PODelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display final purchase order rating.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1158'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
			processMonthlyResults.poDeliveryTab.click();
            expect(poDelivery.poLineRatingField.isPresent()).toBe(true);
            expect(poDelivery.poLineRatingField.getAttribute('value')).toBeTruthy();
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}