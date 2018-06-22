'use strict';
var testId = 'AUTO-PMR-098';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall calculate final Receiving Delivery Rating using following equation: ((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-311'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    //The values for pieces and lot weight below should be taken dynamically from the supplier category instead of hard-coded...
                    custom: "autopmr098(100,0);"
                }
            }
        }
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}