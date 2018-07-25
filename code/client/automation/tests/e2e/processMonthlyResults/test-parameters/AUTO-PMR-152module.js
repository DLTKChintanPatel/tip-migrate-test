'use strict';
var testId = 'AUTO-PMR-152';
var dataSet = 'PMR006';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate Purchase Order rating using following formula: TotalReceivedQty = (ReceivedQty - ReinspectQty), OnTimeReceivedQty = (TotalReceivedQty - (EarlyQty + LateQty)), OutstandingQty = PODueQty - TotalReceivedQty, Rating = ((PODueQty - OnTimeReceivedQty)/PODueQty) * 100',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-338'],
        runTest: function () {
            this.testFunction();
        },
        //Calculate Purchase Order Rating using following formula: 
        //  TotalReceivedQty = (ReceivedQty - ReinspectQty)
        //  OnTimeReceivedQty = (TotalReceivedQty - (EarlyQty + LateQty))
        //  OutstandingQty = PODueQty - TotalReceivedQty
        //  Rating = ((PODueQty - OnTimeReceivedQty)/PODueQty) * 100
        testFunction: function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            var totalReceivedQty = 0,
                receivedQty = 0,
                reinspectQty = 0,
                onTimeReceivedQty = 0,
                earlyQty = 0,
                lateQty = 0,
                outstandingQty = 0,
                poDueQty = 0,
                rating = 0;

            //Need to know where the reinspectQty comes from as I can't complete this test without it, but it is nowhere on the PO Delivery tab.


            //Formulas:
            totalReceivedQty = receivedQty - reinspectQty;
            onTimeReceivedQty = (totalReceivedQty - (earlyQty + lateQty));
            outstandingQty = poDueQty - totalReceivedQty;
            rating = ((poDueQty - onTimeReceivedQty) / poDueQty) * 100;
            // var tipGrid = new TipGrid(poDelivery.poDeliveryGrid);
            // tipGrid.mapColumns(["Quantity Received","Quantity Early","Quantity Late"]).then(function(result) {

            // });
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
