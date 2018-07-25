'use strict';
var testId = 'AUTO-PMR-088';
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
        title: 'The Application shall display percent of on time pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1146'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 fields: {
        //                     percentOnTimePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimePiecesField,
        //                     percentOnTimeLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimeLotsField
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function() {
            //This test ensures that the Percent On Time Pieces and Percent On Time Lots fields exist, and hold a numerical value after clicking calculate.
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            var calculatedOnTimePieces = 0;
            var calculatedOnTimeLots = 0;

            receivingDelivery.earlyPiecesField.getAttribute('value').then(function(earlyQty) {
                receivingDelivery.latePiecesField.getAttribute('value').then(function(lateQty) {
                    receivingDelivery.receivedPiecesField.getAttribute('value').then(function(totalQty) {
                        var total = parseFloat(totalQty);
                        var onTime = ((total*100) - ((parseFloat(earlyQty)*100) + (parseFloat(lateQty)*100)))/100
                        calculatedOnTimePieces = (((onTime*100)/(total*100))*100).toFixed(2);
                    });
                })
            });

            receivingDelivery.earlyLotsField.getAttribute('value').then(function(earlyQty) {
                receivingDelivery.lateLotsField.getAttribute('value').then(function(lateQty) {
                    receivingDelivery.receivedLotsField.getAttribute('value').then(function(totalQty) {
                        var total = parseFloat(totalQty);
                        var onTime = ((total*100) - ((parseFloat(earlyQty)*100) + (parseFloat(lateQty)*100)))/100
                        calculatedOnTimeLots = (((onTime*100)/(total*100))*100).toFixed(2);
                    });
                });
            });

            var fieldStr = 'receivingDelivery.percentOnTimePiecesField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentOnTimePiecesField.isPresent()).toBe(true);
            receivingDelivery.percentOnTimePiecesField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedOnTimePieces);
            });

            fieldStr = 'receivingDelivery.percentOnTimeLotsField';
            since(fieldStr + ' does not exist.').expect(receivingDelivery.percentOnTimeLotsField.isPresent()).toBe(true);
            receivingDelivery.percentOnTimeLotsField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                since(fieldStr + ': #{message}').expect(value).toBe(calculatedOnTimeLots);
            });            
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}