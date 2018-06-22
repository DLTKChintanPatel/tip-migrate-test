'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-086',
    title: 'The Application shall display number of pieces and lot early.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1145'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                            earlyPiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyPiecesField,
                            earlyLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.earlyLotsField
                    }
                }
            }
        }
    }
}