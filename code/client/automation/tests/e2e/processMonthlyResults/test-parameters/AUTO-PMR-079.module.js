'use strict';
var testId = 'AUTO-PMR-079';
var dataSet = 'PMR005';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall set the "Receiving Activity" flag to \'N\' (no activity) if there has been no receiver activity (new receivers) for the current month being rated',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-298'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            receivingActivityField: 'N',
                        },
                        grids: {
                            receivingDeliveryGrid: []
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}