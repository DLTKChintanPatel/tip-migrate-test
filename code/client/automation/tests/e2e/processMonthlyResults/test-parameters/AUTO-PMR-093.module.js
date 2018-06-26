'use strict';
var testId = 'AUTO-PMR-093';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count number of pieces/lots delivered before allowable days early as QtyEarly when rate method is Window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-307'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        custom: "autopmr093();",
                        // fields: {
                        //     earlyPiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyPiecesField,
                        //     earlyLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyLotsField
                        // },
                        radios: {
                            dateRangeWindowRadio: 'true'
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}