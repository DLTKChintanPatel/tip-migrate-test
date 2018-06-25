'use strict';
var testId = 'AUTO-PMR-091';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate % On Time Pieces and % On Time Lots using following formula: ((QtyTotal - (QtyEarly + QtyLate)) / QtyTotal) * 100',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-305'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        custom: "autopmr091();"
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}