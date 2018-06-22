'use strict';
var testId = 'AUTO-PMR-090';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display percent of late pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1149'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                                percentLatePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLatePiecesField,
                                percentLateLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLateLotsField
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}