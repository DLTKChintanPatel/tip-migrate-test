'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-087',
    title: 'The Application shall display number of pieces and lot late.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1146'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                            latePiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.latePiecesField,
                            lateLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.lateLotsField
                    }
                }
            }
        }
    }
}