'use strict';
var testId = 'AUTO-PMR-080';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall set the "Receiving Activity" flag to \'R\' (Receiving Activity) if there has been one or more new receivers added (received) for the current month being rated',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-299'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            receivingActivityField: 'R'
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}