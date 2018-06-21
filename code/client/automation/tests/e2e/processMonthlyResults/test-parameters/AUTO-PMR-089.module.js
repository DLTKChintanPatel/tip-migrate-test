'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-089',
    title: 'The Application shall display percent of early pieces and lots.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1148'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                            percentEarlyPiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyPiecesField,
                            percentEarlyLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentEarlyLotsField
                    }
                }
            }
        }
    }
}