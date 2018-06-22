'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-095',
    title: 'The Application shall count number of pieces/lots delivered after allowable days late as QtyLate when rate method is Window.',
    dataSet: data.PMR006.dataSet,
    input: data.PMR006.input,
    requirements: ['SM-REQ-309'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                        latePiecesField: data.PMR006.expected.processMonthlyResults.tabs.receivingDelivery.fields.latePiecesField,
                        lateLotsField: data.PMR006.expected.processMonthlyResults.tabs.receivingDelivery.fields.lateLotsField
                    },
                    radios: {
                        dateRangeWindowRadio: 'true'
                    }
                }
            }
        }
    }
}