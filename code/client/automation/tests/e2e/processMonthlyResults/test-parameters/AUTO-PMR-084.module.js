'use strict';
var testId = 'AUTO-PMR-084';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display receiving records in grid that are used in rating.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-304'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        grids: {
                            receivingDeliveryGrid: data.expected.processMonthlyResults.tabs.receivingDelivery.grids.receivingDeliveryGrid
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}