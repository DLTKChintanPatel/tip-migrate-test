'use strict';
var testId = 'AUTO-PMR-089';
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
        title: 'The Application shall display percent of early pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1148'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 fields: {
        //                         percentEarlyPiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyPiecesField,
        //                         percentEarlyLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyLotsField
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function() {
            //This test ensures that the Percent Early Time Pieces and Percent Early Time Lots fields exist, and hold a numerical value after clicking calculate.
            //Since no other accompanying requirement exists to ensure the accuracy of the number displayed, this test will cover that as well.
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            var calculatedEarlyPieces = 0;
            var calculatedEarlyLots = 0;

            receivingDelivery.earlyPiecesField.getAttribute('value').then(function(earlyQty) {
                receivingDelivery.receivedPiecesField.getAttribute('value').then(function(totalQty) {
                    calculatedEarlyPieces = (((parseFloat(earlyQty)*100)/(parseFloat(totalQty)*100))*100).toFixed(2);
                });
            });

            receivingDelivery.earlyLotsField.getAttribute('value').then(function(earlyQty) {
                receivingDelivery.receivedLotsField.getAttribute('value').then(function(totalQty) {
                    calculatedEarlyLots = (((parseFloat(earlyQty)*100)/(parseFloat(totalQty)*100))*100).toFixed(2);
                });
            });

            var fieldStr = 'receivingDelivery.percentEarlyPiecesField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentEarlyPiecesField.isPresent()).toBe(true);
            receivingDelivery.percentEarlyPiecesField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                //Ensure accuracy of value:
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedEarlyPieces);
            });

            fieldStr = 'receivingDelivery.percentEarlyLotsField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentEarlyLotsField.isPresent()).toBe(true);
            receivingDelivery.percentEarlyLotsField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedEarlyLots);
            });            
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}