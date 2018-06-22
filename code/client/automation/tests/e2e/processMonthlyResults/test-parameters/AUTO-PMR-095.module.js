'use strict';
var testId = 'AUTO-PMR-095';
var dataSet = 'PMR006';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count number of pieces/lots delivered after allowable days late as QtyLate when rate method is Window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-309'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            latePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.latePiecesField,
                            lateLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.lateLotsField
                        },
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