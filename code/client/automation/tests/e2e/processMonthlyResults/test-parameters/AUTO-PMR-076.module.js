'use strict';
var testId = 'AUTO-PMR-076';
var dataSet = 'PMR004';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count the total number of pieces and lots received for the reporting periods',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-295'],
        expected: {
            processMonthlyResults: {
                tabs: {
                    receivingDelivery: {
                        fields: {
                            receivedPiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedPiecesField,
                            receivedLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedLotsField
                        }
                    }
                }
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}