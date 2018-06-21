'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-076',
    title: 'The Application shall count the total number of pieces and lots received for the reporting periods',
    dataSet: data.PMR004.dataSet,
    input: data.PMR004.input,
    requirements: ['SM-REQ-295'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        receivedPiecesField: data.PMR004.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedPiecesField,
                        receivedLotsField: data.PMR004.expected.processMonthlyResults.tabs.receivingDelivery.fields.receivedLotsField
                    }
                }
            }
        }
    }
}