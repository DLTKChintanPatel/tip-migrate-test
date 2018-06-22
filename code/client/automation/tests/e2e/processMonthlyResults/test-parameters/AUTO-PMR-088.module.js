'use strict';
var testId = 'AUTO-PMR-088';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall display percent of on time pieces and lots.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1146'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            percentOnTimePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimePiecesField,
                            percentOnTimeLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimeLotsField
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}