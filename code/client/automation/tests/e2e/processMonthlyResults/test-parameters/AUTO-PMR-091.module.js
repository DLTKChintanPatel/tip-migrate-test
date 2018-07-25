'use strict';
var testId = 'AUTO-PMR-091';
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
        title: 'The Application shall calculate % On Time Pieces and % On Time Lots using following formula: ((QtyTotal - (QtyEarly + QtyLate)) / QtyTotal) * 100',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-305'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            receivingDelivery.receivedPiecesField.getAttribute('value').then(function(text) {
                var piecesTotal = parseFloat(text);
                // console.log('piecesTotal: ', piecesTotal);
                receivingDelivery.earlyPiecesField.getAttribute('value').then(function(text) {
                    var piecesEarly = parseFloat(text);
                    // console.log('piecesEarly: ', piecesEarly);
                    receivingDelivery.latePiecesField.getAttribute('value').then(function(text) {
                        var piecesLate = parseFloat(text);
                        // console.log('piecesLate: ', piecesLate);
                        //Multiplying by 100 individually then dividing result by 100 to avoid issues with Floating Point math:
                        var result = ((((piecesTotal*100) - ((piecesEarly*100) + (piecesLate*100))) / (piecesTotal*100)) * 100)/100;
                        // console.log('result: ', result);
                        var expectedResult = (+result.toFixed(2)).toString();
                        // console.log('AUTO-PMR-091 expected result: ', expectedResult);
                        since('Expected percent on time pieces to be #{expected} but it shows as #{actual}').expect(receivingDelivery.percentOnTimePiecesField.getAttribute('value')).toEqual(expectedResult);
                    });
                });
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}