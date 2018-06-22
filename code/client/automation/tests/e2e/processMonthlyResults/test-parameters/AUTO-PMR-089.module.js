'use strict';
var testId = 'AUTO-PMR-089';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display percent of early pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1148'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                                percentEarlyPiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyPiecesField,
                                percentEarlyLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyLotsField
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}