'use strict';
var testId = 'AUTO-PMR-060';
var dataSet = 'PMR004';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate a receiving delivery rating using the rate method of window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-291'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: data.expected.processMonthlyResults.tabs.receivingDelivery
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}