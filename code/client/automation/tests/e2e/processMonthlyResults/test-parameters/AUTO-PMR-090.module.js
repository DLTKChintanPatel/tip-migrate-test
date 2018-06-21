'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-090',
    title: 'The Application shall display percent of late pieces and lots.',
    dataSet: data.PMR001.dataSet,
    input: data.PMR001.input,
    requirements: ['SM-REQ-1149'],
    expected: {
        processMonthlyResults: {
            tabs: {
                receivingDelivery: {
                    fields: {
                            percentLatePiecesField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLatePiecesField,
                            percentLateLotsField: data.PMR001.expected.processMonthlyResults.tabs.receivingDelivery.fields.percentLateLotsField
                    }
                }
            }
        }
    }
}