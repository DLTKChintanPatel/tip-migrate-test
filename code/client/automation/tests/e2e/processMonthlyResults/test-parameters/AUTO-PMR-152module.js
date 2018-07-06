'use strict';
var testId = 'AUTO-PMR-152';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall calculate Purchase Order rating using following formula: TotalReceivedQty = (ReceivedQty - ReinspectQty), OnTimeReceivedOty = (TotalReceivedQty - (EarlyQty + LateQty)), OutstandingQty = PODueQty - TotalReceivedQty, Rating = ((PODueQty - OnTimeReceivedOty)/PODueQty) * 100',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-338'],
    runTest: function() {
        this.testFunction();
    },
    //calculate final Receiving Delivery Rating using following equation: 
    //((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100
    testFunction: function() {
        tipGrid.mapColumns(poDelivery.poDeliveryGrid,["Quantity Received","Quantity Early","Quantity Late"]).then(function(result) {

        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}