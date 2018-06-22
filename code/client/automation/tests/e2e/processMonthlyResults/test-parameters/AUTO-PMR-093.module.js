'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-093',
    title: 'The Application shall count number of pieces/lots delivered before allowable days early as QtyEarly when rate method is Window.',
    dataSet: data.PMR006.dataSet,
    input: data.PMR006.input,
    requirements: ['SM-REQ-307'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    custom: "autopmr093();",
                    fields: {
                        earlyPiecesField: data.PMR006.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyPiecesField,
                        earlyLotsField: data.PMR006.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyLotsField
                    },
                    radios: {
                        dateRangeWindowRadio: 'true'
                    }
                }
            }
        }
    }
}