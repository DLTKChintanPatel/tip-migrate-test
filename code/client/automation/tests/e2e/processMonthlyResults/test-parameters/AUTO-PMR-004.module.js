'use strict';
var testId = 'AUTO-PMR-004'
var dataSet = 'PMR002';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'Process Monthly Results by Supplier and Commodity Code',
        dataSet: dataSet,
        input: data.input,
        requirements: ['None'],
        expected: {
            processMonthlyResults: {
                tabs: data.expected.processMonthlyResults.tabs
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}