'use strict';
var testId = 'AUTO-PMR-092';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var TipGrid = require(path.pos + 'TipGrid.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        //This test reads the "Lot Quantity" column values from the Receiving Delivery grid and adds them up, then checks the "Received Pieces" field to ensure it got the same value.
        id: testId,
        title: 'The Application shall count received pieces/lots as QtyTotal.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-306'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            var sum = 0;
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            // processMonthlyResults.receivingDeliveryTab.click();
            receivingDelivery.receivedPiecesField.getAttribute('value').then(function(value) {
                var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
                tipGrid.mapColumns(["Lot Quantity"]).then(function(rows) {
                    rows.forEach(function(row) {
                        sum += parseFloat(row["Lot Quantity"]);
                    });
                }).then(function() {
                    since('The sum of the Lot Quantity column is #{expected}, but the Received Pieces field shows #{actual}.').expect(parseFloat(value)).toEqual(sum);
                });
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}