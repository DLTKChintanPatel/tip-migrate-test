'use strict';
var testId = 'AUTO-PMR-093';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count number of pieces/lots delivered before allowable days early as QtyEarly when rate method is Window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-307'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        radios: {
                            dateRangeWindowRadio: 'true'
                        }
                    }
                }
            }
        },
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            processMonthlyResults.receivingDeliveryTab.click();
            var tg = receivingDelivery.receivingDeliveryGrid;
            var headers = tg.$('tr.dx-header-row').$$('td');
            var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
            var actualHeaders = [];
            var calculatedEarlyPieces = 0;
            var calculatedEarlyLots = 0;
            var allowableDaysEarly = 0;
            var lotQuantityIndex = 0;
            var lotsEarlyIndex = 0;
            var daysEarlyIndex = 0;
            //TODO Technically I shouldn't read this value from this screen, I should read it from the Supplier Category
            receivingDelivery.allowableDaysEarlyField.getAttribute('value').then(function(text) {
                allowableDaysEarly = parseInt(text);
                // console.log('allowableDaysEarly: ', allowableDaysEarly);
            });
    
            headers.each(function(header) {
                header.getAttribute('innerText').then(function(text) {
                    actualHeaders.push(text);
                    // console.log('Added header: "'+ text + '"');
                });
            })
            .then(function() {
                daysEarlyIndex = actualHeaders.indexOf("Days Early");
                console.log('daysEarlyIndex: ', daysEarlyIndex);
                lotQuantityIndex = actualHeaders.indexOf("Lot Quantity");
                console.log('lotQuantityIndex: ', lotQuantityIndex);
                lotsEarlyIndex = actualHeaders.indexOf("Lots Early");
                console.log('lotsEarlyIndex: ', lotsEarlyIndex);
            })
            .then(function(){
                rows.each(function(row) {
                    var daysEarlyCell = 0;
                    row.element(by.xpath('td[' + (daysEarlyIndex+1) + ']')).getAttribute('innerText').then(function(text) {
                        daysEarlyCell = parseInt(text);
                        // console.log('daysEarlyCell: ', daysEarlyCell);
                    }).then(function() {
                        if(daysEarlyCell > allowableDaysEarly) {
                            row.element(by.xpath('td[' + (lotsEarlyIndex+1) + ']')).getAttribute('innerText').then(function(text) {
                                calculatedEarlyLots += parseInt(text);
                                // console.log('Expected early lots now equals: ',calculatedEarlyLots);
                            });
                            row.element(by.xpath('td[' + (lotQuantityIndex+1) + ']')).getAttribute('innerText').then(function(text) {
                                calculatedEarlyPieces += parseInt(text);
                                // console.log('Expected early pieces now equals: ',calculatedEarlyPieces);
                            });
                        }
                    });
                });
            }).then(function() {
                // console.log("AUTO-PMR-093 - Expecting earlyPiecesField to equal: " + calculatedEarlyPieces);
                // console.log("AUTO-PMR-093 - Expecting earlyLotsField to equal: " + calculatedEarlyLots);
                expect(receivingDelivery.earlyPiecesField.getAttribute('value')).toEqual(calculatedEarlyPieces.toString());
                expect(receivingDelivery.earlyLotsField.getAttribute('value')).toEqual(calculatedEarlyLots.toString());
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}