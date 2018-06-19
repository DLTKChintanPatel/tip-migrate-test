'use strict';
var data = require('../pmrdata.module.js');
module.exports = {
    id: 'AUTO-PMR-002',
    title: 'Process Monthly Results by Supplier and Part Number',
    dataSet: data.PMR004.dataSet,
    input: data.PMR004.input,
    requirements: ['None'],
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