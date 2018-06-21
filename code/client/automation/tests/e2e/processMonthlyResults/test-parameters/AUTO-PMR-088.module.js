'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-088',
    title: 'The Application shall display percent of on time pieces and lots.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1146'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        percentOnTimePiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimePiecesField,
                        percentOnTimeLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentOnTimeLotsField
                    }
                }
            }
        }
    }
}