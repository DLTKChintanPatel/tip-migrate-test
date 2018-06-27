'use strict';
var testId = 'AUTO-PMR-098';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall calculate final Receiving Delivery Rating using following equation: ((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-311'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                }
            }
        }
    },
    runTest: function() {
        this.setup();
        this.testFunction(this.piecesWeight,this.lotsWeight);
    },
    setup: function() {
        //The values for pieces and lot weight below should be taken dynamically from the supplier category instead of hard-coded...
        this.piecesWeight = 100;
        this.lotsWeight = 0;
    },
    //calculate final Receiving Delivery Rating using following equation: 
    //((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100
    testFunction: function(piecesWeight,lotsWeight) {
        receivingDelivery.percentOnTimePiecesField.getAttribute('value').then(function(text) {
            var percentOnTimePieces = parseFloat(text);
            receivingDelivery.percentOnTimeLotsField.getAttribute('value').then(function(text) {
                var percentOnTimeLots = parseFloat(text);
                //TODO Fix below: It seems to ignore decimals? Should come out to 78.17 for this test, but comes out as 78.
                    var result = (((percentOnTimePieces * piecesWeight) + (percentOnTimeLots * lotsWeight)) / 100).toFixed(2);
                    console.log('result: ', result);
                    var expectedResult = (+result).toString();
                    console.log('AUTO-PMR-098 expected result: ', expectedResult);
                    expect(receivingDelivery.riDeliveryRatingField.getAttribute('value')).toEqual(expectedResult);
            });
        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}