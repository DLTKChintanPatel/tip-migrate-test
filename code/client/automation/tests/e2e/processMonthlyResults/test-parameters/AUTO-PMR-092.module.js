'use strict';
var testId = 'AUTO-PMR-092';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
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
                        custom: "autopmr092();"
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}