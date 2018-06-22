'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-085',
    title: 'The Application shall display number of pieces and lot received.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1144'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                            receivedPiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedPiecesField,
                            receivedLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedLotsField
                    }
                }
            }
        }
    }
}