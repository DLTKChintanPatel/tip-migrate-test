'use strict';
var testId = 'AUTO-PMR-086';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display number of pieces and lot early.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1145'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 fields: {
        //                         earlyPiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyPiecesField,
        //                         earlyLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyLotsField
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function() {
            //This test ensures that the Early Pieces and Early Lots fields exist, and hold a numerical value after clicking calculate.
            //See AUTO-PMR-093 and 094 to verify accuracy of the values displayed.
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            var fieldStr = 'receivingDelivery.earlyPiecesField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.earlyPiecesField.isPresent()).toBe(true);
            receivingDelivery.earlyPiecesField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
            });

            fieldStr = 'receivingDelivery.earlyLotsField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.earlyLotsField.isPresent()).toBe(true);
            receivingDelivery.earlyLotsField.getAttribute('value').then(function(value) {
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