'use strict';
var testId = 'AUTO-PMR-090';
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
        title: 'The Application shall display percent of late pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1149'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 fields: {
        //                         percentLatePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLatePiecesField,
        //                         percentLateLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLateLotsField
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function() {
            //This test ensures that the Percent Late Time Pieces and Percent Late Time Lots fields exist, and hold a numerical value after clicking calculate.
            //Since no other accompanying requirement exists to ensure the accuracy of the number displayed, this test will cover that as well.
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            var calculatedLatePieces = 0;
            var calculatedLateLots = 0;

            receivingDelivery.latePiecesField.getAttribute('value').then(function(lateQty) {
                receivingDelivery.receivedPiecesField.getAttribute('value').then(function(totalQty) {
                    calculatedLatePieces = (((parseFloat(lateQty)*100)/(parseFloat(totalQty)*100))*100).toFixed(2);
                });
            });

            receivingDelivery.lateLotsField.getAttribute('value').then(function(lateQty) {
                receivingDelivery.receivedLotsField.getAttribute('value').then(function(totalQty) {
                    calculatedLateLots = (((parseFloat(lateQty)*100)/(parseFloat(totalQty)*100))*100).toFixed(2);
                });
            });

            var fieldStr = 'receivingDelivery.percentLatePiecesField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentLatePiecesField.isPresent()).toBe(true);
            receivingDelivery.percentLatePiecesField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                //Ensure accuracy of value:
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedLatePieces);
            });

            fieldStr = 'receivingDelivery.percentLateLotsField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentLateLotsField.isPresent()).toBe(true);
            receivingDelivery.percentLateLotsField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedLateLots);
            });            
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}