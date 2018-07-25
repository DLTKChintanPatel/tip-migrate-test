'use strict';
var testId = 'AUTO-PMR-155';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall set the "Purchasing Activity" flag to \'A\' (PO Line Item Due Activity) if there are one or more purchase orders due for completion for the current month being rated',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-341'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    poDelivery: {
                        fields: {
                            purchasingActivityField: 'A',
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}