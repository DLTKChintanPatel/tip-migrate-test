'use strict';
var testId = 'AUTO-PMR-###';
var dataSet = 'PMR###';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'title goes here',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-###'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    custom: "autopmr098(100,0);"
                }
            }
        }
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}