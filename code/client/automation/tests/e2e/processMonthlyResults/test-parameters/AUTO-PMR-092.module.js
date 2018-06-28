'use strict';
var testId = 'AUTO-PMR-092';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        //This test reads the "Lot Quantity" column values from the Receiving Delivery grid and adds them up, then checks the "Received Pieces" field to ensure it got the same value.
        id: testId,
        title: 'The Application shall count received pieces/lots as QtyTotal.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-306'],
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
            var calculatedReceivedPieces = 0;
            // console.log("calculatedReceivedPieces set to " + calculatedReceivedPieces);
            // console.log("Started calculating received pieces");
            var tg = receivingDelivery.receivingDeliveryGrid;
            var headers = tg.$('tr.dx-header-row').$$('td');
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
            var actualHeaders = [];
            var lotQuantityIndex = 0;
    
            headers.each(function(header) {
                c.scrollTo(header);
                header.getText().then(function(text) {
                    actualHeaders.push(text);
                    // console.log('Added header: "'+ text + '"');
                });
            }).then(function() {
                lotQuantityIndex = actualHeaders.indexOf("Lot Quantity");
                // console.log('lotQuantityIndex: ', lotQuantityIndex);
                rows.each(function(row, x) {
                    var cells = row.$$('td');
                    cells.each(function(cell, y) {
                        // console.log("Checking cell at coord: " + x + ", " + y);
                        if(y == lotQuantityIndex) {
                            // console.log("Found Lot Quantity column in row " + x);
                            c.scrollTo(cell);
                            cell.getText().then(function(text) {
                                calculatedReceivedPieces += parseFloat(text);
                                // console.log('Expected total now equals: ',calculatedReceivedPieces);
                            })
                        }
                    });
                });
            }).then(function() {
                // console.log("AUTO-PMR-092 - Expecting receivedPiecesField to equal: " + calculatedReceivedPieces);
                since('ReceivingDelivery.receivedPiecesField: #{message}').expect(receivingDelivery.receivedPiecesField.getAttribute('value')).toEqual(calculatedReceivedPieces.toString());
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}