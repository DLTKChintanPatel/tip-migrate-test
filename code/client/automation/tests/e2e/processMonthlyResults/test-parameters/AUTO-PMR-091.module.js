'use strict';
var testId = 'AUTO-PMR-091';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate % On Time Pieces and % On Time Lots using following formula: ((QtyTotal - (QtyEarly + QtyLate)) / QtyTotal) * 100',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-305'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                    }
                }
            }
        },
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            processMonthlyResults.receivingDeliveryTab.click();

            receivingDelivery.receivedPiecesField.getAttribute('value').then(function(text) {
                var piecesTotal = parseFloat(text);
                // console.log('piecesTotal: ', piecesTotal);
                receivingDelivery.earlyPiecesField.getAttribute('value').then(function(text) {
                    var piecesEarly = parseFloat(text);
                    // console.log('piecesEarly: ', piecesEarly);
                    receivingDelivery.latePiecesField.getAttribute('value').then(function(text) {
                        var piecesLate = parseFloat(text);
                        // console.log('piecesLate: ', piecesLate);
                        //Multiplying by 10 individually then dividing result by 10 to avoid issues with Floating Point math:
                        var result = ((((piecesTotal*10) - ((piecesEarly*10) + (piecesLate*10))) / (piecesTotal*10)) * 100)/10;
                        // console.log('result: ', result);
                        var expectedResult = (+result.toFixed(2)).toString();
                        // console.log('AUTO-PMR-091 expected result: ', expectedResult);
                        expect(receivingDelivery.percentOnTimePiecesField.getAttribute('value')).toEqual(expectedResult);
                    });
                });
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}